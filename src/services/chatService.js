import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  deleteField,
  runTransaction,
  arrayUnion,
  arrayRemove,
  writeBatch,
  query, 
  where, 
  orderBy, 
  limit, 
  limitToLast,
  endBefore,
  onSnapshot, 
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db, isFirestoreQuotaExhausted, handleFirestoreQuotaError } from '../firebase.js';
import { StorageService } from './storageService.js';
import { 
  getFolioTombstones, 
  addFolioTombstone,
  isFolioPersonaDeleted, 
  isPersonaEmptyTemplate, 
  getEffectiveUserHandle 
} from '../utils/personaValidationUtils.js';

export const DEFAULT_PUBLIC_CHANNELS = [
  {
    id: 'public_general',
    name: 'general-holonet',
    displayName: '#general-holonet',
    topic: 'Main holonet frequency for open chatter, mission chatter, and operational comms.',
    type: 'public',
    isPublic: true,
    createdById: 'system',
    createdAt: new Date().toISOString()
  },
  {
    id: 'public_lfg',
    name: 'lfg-recruitment',
    displayName: '#lfg-recruitment',
    topic: 'Looking for Group, operator recruitment, and squad assembly dispatch.',
    type: 'public',
    isPublic: true,
    createdById: 'system',
    createdAt: new Date().toISOString()
  },
  {
    id: 'public_codex',
    name: 'codex-lore',
    displayName: '#codex-lore',
    topic: 'Lore discussions, matrix queries, and system mechanics inquiry.',
    type: 'public',
    isPublic: true,
    createdById: 'system',
    createdAt: new Date().toISOString()
  },
  {
    id: 'public_cantina',
    name: 'orbital-cantina',
    displayName: '#orbital-cantina',
    topic: 'In-Character (IC) open tavern roleplay & station transmissions.',
    type: 'public',
    isPublic: true,
    createdById: 'system',
    createdAt: new Date().toISOString()
  }
];

export const ChatService = {
  // Ensure default public channels exist in Firestore (runs at most once per session)
  _channelsInitialized: false,
  async initDefaultChannels() {
    if (!db || !auth?.currentUser || this._channelsInitialized || isFirestoreQuotaExhausted()) return;
    this._channelsInitialized = true;
    try {
      for (const ch of DEFAULT_PUBLIC_CHANNELS) {
        if (isFirestoreQuotaExhausted()) break;
        const docRef = doc(db, 'channels', ch.id);
        const snap = await getDoc(docRef);
        if (!snap.exists()) {
          await setDoc(docRef, {
            ...ch,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            lastMessage: {
              text: `Frequency opened: ${ch.displayName}`,
              senderHandle: 'HOLONET RELAY',
              timestamp: new Date().toISOString()
            }
          });
        }
      }
    } catch (err) {
      handleFirestoreQuotaError(err);
    }
  },

  // Resolve per-viewer DM display name so recipients never see their own handle
  resolveDmDisplayName(channel, currentUserUid) {
    if (!channel) return 'Channel';
    const idStr = String(channel.id || '');
    const isCharDm =
      channel.recipientType === 'character' ||
      Boolean(channel.targetPersona) ||
      idStr.startsWith('dm_char_');
    const isDirect = channel.type === 'direct' || idStr.startsWith('dm_');

    if (isDirect && !isCharDm && currentUserUid && channel.memberDetails && typeof channel.memberDetails === 'object') {
      const otherEntry = Object.entries(channel.memberDetails).find(
        ([uid, detail]) => uid !== currentUserUid && detail?.handle
      );
      if (otherEntry) {
        return `@${otherEntry[1].handle}`;
      }
    }
    return channel.displayName || (channel.name ? `#${channel.name}` : 'Channel');
  },

  // Subscribe to all channels visible to current user (with instant cache hydration)
  subscribeToUserChannels(currentUser, callback) {
    let active = true;
    let liveReceived = false;

    // 1. Instantly emit cached channels from IndexedDB if live data hasn't arrived yet
    StorageService.getItem('tangent_channels_cache', null).then(cached => {
      if (!active || liveReceived) return;
      if (Array.isArray(cached) && cached.length > 0) {
        callback(cached);
      } else {
        callback(DEFAULT_PUBLIC_CHANNELS);
      }
    }).catch(() => {
      if (active && !liveReceived) {
        callback(DEFAULT_PUBLIC_CHANNELS);
      }
    });

    if (!currentUser || !auth?.currentUser || isFirestoreQuotaExhausted()) {
      return () => {
        active = false;
      };
    }

    // Two safe queries combined in memory: public channels + channels user is a member of
    let publicList = [];
    let memberList = [];

    const emitCombined = () => {
      if (!active) return;
      const map = new Map();
      [...publicList, ...memberList].forEach(ch => {
        map.set(ch.id, ch);
      });
      const combined = Array.from(map.values());
      callback(combined);
      StorageService.setItem('tangent_channels_cache', combined).catch(() => {});
    };

    const qPublic = query(
      collection(db, 'channels'),
      where('isPublic', '==', true)
    );
    const unsubPublic = onSnapshot(qPublic, (snap) => {
      liveReceived = true;
      publicList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      emitCombined();
    }, (err) => {
      handleFirestoreQuotaError(err);
    });

    const qMember = query(
      collection(db, 'channels'),
      where('members', 'array-contains', currentUser.uid)
    );
    const unsubMember = onSnapshot(qMember, (snap) => {
      liveReceived = true;
      memberList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      emitCombined();
    }, (err) => {
      handleFirestoreQuotaError(err);
    });

    return () => {
      active = false;
      if (unsubPublic) unsubPublic();
      if (unsubMember) unsubMember();
    };
  },

  // Subscribe to live messages in a specific channel (with instant cache hydration)
  subscribeToMessages(channelId, callback, maxLimit = 100) {
    if (!channelId) return () => {};
    let active = true;
    let liveReceived = false;

    // 1. Immediately hydrate cached messages for this channel if live snapshot hasn't fired
    StorageService.getItem(`tangent_messages_cache_${channelId}`, null).then(cached => {
      if (!active || liveReceived) return;
      if (Array.isArray(cached) && cached.length > 0) {
        callback(cached);
      }
    }).catch(() => {});

    if (!auth?.currentUser || isFirestoreQuotaExhausted()) {
      return () => {
        active = false;
      };
    }

    const messagesRef = collection(db, 'channels', channelId, 'messages');
    const q = query(messagesRef, orderBy('createdAt', 'asc'), limitToLast(maxLimit));

    const unsub = onSnapshot(q, (snapshot) => {
      if (!active) return;
      liveReceived = true;
      const messages = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(messages);
      StorageService.setItem(`tangent_messages_cache_${channelId}`, messages).catch(() => {});
    }, (err) => {
      handleFirestoreQuotaError(err);
    });

    return () => {
      active = false;
      if (unsub) unsub();
    };
  },

  // Fetch older paginated messages preceding the earliest loaded message
  async fetchOlderMessages(channelId, oldestMessage, pageSize = 50) {
    if (!channelId || !oldestMessage?.createdAt || !db || !auth?.currentUser || isFirestoreQuotaExhausted()) {
      return [];
    }
    try {
      const messagesRef = collection(db, 'channels', channelId, 'messages');
      const q = query(
        messagesRef,
        orderBy('createdAt', 'asc'),
        endBefore(oldestMessage.createdAt),
        limitToLast(pageSize)
      );
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (err) {
      handleFirestoreQuotaError(err);
      console.warn(`[ChatService] Error fetching older messages for ${channelId}:`, err);
      return [];
    }
  },

  // Fetch all channel messages snapshot (e.g. for printing or export)
  async fetchChannelMessages(channelId, maxLimit = 300) {
    if (!channelId) return [];
    try {
      const messagesRef = collection(db, 'channels', channelId, 'messages');
      const q = query(messagesRef, orderBy('createdAt', 'asc'), limitToLast(maxLimit));
      const snap = await getDocs(q);
      return snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (err) {
      console.warn(`[ChatService] Error fetching channel ${channelId} messages:`, err);
      return [];
    }
  },

  // Sliding-window client send rate limiter (6/5s, 25/60s)
  _messageSendTimestamps: [],
  _checkSendRateLimit() {
    const now = Date.now();
    this._messageSendTimestamps = this._messageSendTimestamps.filter(ts => now - ts < 60000);
    const recent5s = this._messageSendTimestamps.filter(ts => now - ts < 5000);
    if (recent5s.length >= 6 || this._messageSendTimestamps.length >= 25) {
      throw new Error('Rate limit reached. Please wait a moment before transmitting again.');
    }
    this._messageSendTimestamps.push(now);
  },

  // Send a message
  async sendMessage(channelId, messagePayload, options = {}) {
    if (!channelId) throw new Error('Channel ID is required');

    if (options.isReadOnly && !messagePayload.isReadOnlyLog) {
      throw new Error('This frequency is a read-only audit stream. Messages cannot be transmitted here.');
    }

    if (!messagePayload.isReadOnlyLog) {
      this._checkSendRateLimit();
    }

    const messagesRef = collection(db, 'channels', channelId, 'messages');
    const now = new Date();
    const docData = {
      ...messagePayload,
      createdAt: serverTimestamp(),
      createdLocalAt: now.toISOString()
    };

    const docRef = await addDoc(messagesRef, docData);

    // Update parent channel's lastMessage and updatedAt (strict key subset for public channel rules)
    try {
      const channelDocRef = doc(db, 'channels', channelId);
      await updateDoc(channelDocRef, {
        updatedAt: serverTimestamp(),
        lastMessage: {
          text: messagePayload.type === 'dice_roll' 
            ? `🎲 ${messagePayload.senderHandle} rolled ${messagePayload.metadata?.result || 'dice'}` 
            : messagePayload.type === 'persona_log_entry'
            ? `📋 ${messagePayload.summary || 'Telemetry recorded'}`
            : messagePayload.type === 'docket_directive' || messagePayload.type === 'docket_pulse'
            ? `📌 [DOCKET DIRECTIVE] ${(messagePayload.docketBlock || messagePayload.metadata?.docketBlock)?.title || 'Briefing'}`
            : messagePayload.type === 'squad_invite'
            ? `🛡️ [SQUAD INVITE] ${messagePayload.groupName || 'Fireteam'}`
            : (messagePayload.text?.substring(0, 80) || 'Transmission'),
          senderHandle: messagePayload.senderHandle || 'Unknown',
          senderId: messagePayload.senderId || '',
          timestamp: now.toISOString()
        }
      });
    } catch (err) {
      console.warn('[ChatService] Failed to update channel lastMessage:', err);
    }

    return docRef.id;
  },

  // Create or retrieve a 1-on-1 Direct Message Channel (supports separate Player vs Character commlines)
  async getOrCreateDirectMessageChannel(currentUser, targetUser, targetPersonaOrOptions = null) {
    if (!currentUser || !targetUser) throw new Error('Both users are required for DM');

    const sortedUids = [currentUser.uid, targetUser.uid].sort();
    const currentHandle = getEffectiveUserHandle(currentUser);
    const targetHandle = getEffectiveUserHandle(targetUser);

    const targetPersona = (
      targetPersonaOrOptions &&
      typeof targetPersonaOrOptions === 'object' &&
      !targetPersonaOrOptions.addressingMode &&
      (targetPersonaOrOptions.name || targetPersonaOrOptions['char-name'] || targetPersonaOrOptions['character-doc-id'] || targetPersonaOrOptions.id)
    )
      ? targetPersonaOrOptions
      : (targetPersonaOrOptions?.persona || null);

    let channelId = '';
    const isCharacterDM = Boolean(targetPersona) && targetPersonaOrOptions?.addressingMode !== 'operator';

    if (isCharacterDM) {
      const pRawId = targetPersona['character-doc-id'] || targetPersona.id || targetPersona.name || 'char';
      const cleanPId = String(pRawId).toLowerCase().replace(/[^a-z0-9_-]/g, '-').substring(0, 32);
      channelId = `dm_char_${sortedUids[0]}_${sortedUids[1]}_${cleanPId}`;
    } else {
      channelId = `dm_player_${sortedUids[0]}_${sortedUids[1]}`;
    }

    let channelRef = doc(db, 'channels', channelId);
    let snap = await getDoc(channelRef);

    // Fallback: Check for legacy dm_{uid1}_{uid2} format if player channel doc does not exist yet
    if (!snap.exists() && !isCharacterDM) {
      const legacyId = `dm_${sortedUids[0]}_${sortedUids[1]}`;
      const legacyRef = doc(db, 'channels', legacyId);
      const legacySnap = await getDoc(legacyRef);
      if (legacySnap.exists() && !legacySnap.data().targetPersona) {
        channelId = legacyId;
        channelRef = legacyRef;
        snap = legacySnap;
      }
    }

    const personaName = targetPersona?.name || targetPersona?.['char-name'] || 'Persona';
    const personaSpecies = targetPersona?.species || targetPersona?.['char-species'] || 'Human';
    const personaRole = targetPersona?.role || targetPersona?.['char-concept'] || targetPersona?.['char-occu'] || 'Specialist';

    if (snap.exists()) {
      const existing = { id: snap.id, ...snap.data() };
      return existing;
    }

    const newChannel = {
      id: channelId,
      name: isCharacterDM ? `dm-${personaName.toLowerCase().replace(/[^a-z0-9_-]/g, '-')}` : `dm-${targetHandle}`,
      displayName: isCharacterDM ? `🎭 ${personaName}` : `@${targetHandle}`,
      topic: isCharacterDM 
        ? `In-Character Direct Comms with ${personaName} (${personaSpecies} ${personaRole} • Played by @${targetHandle})`
        : `Direct Operator Comms with @${targetHandle} (Player / OOC Comms)`,
      type: 'direct',
      addressingMode: isCharacterDM ? 'persona' : 'operator',
      recipientType: isCharacterDM ? 'character' : 'player', // 'player' | 'character'
      isPublic: false,
      targetPersona: isCharacterDM ? {
        id: targetPersona['character-doc-id'] || targetPersona.id || personaName,
        name: personaName,
        species: personaSpecies,
        role: personaRole,
        avatar: targetPersona.avatar || null,
        ownerUid: targetUser.uid,
        ownerHandle: targetHandle
      } : null,
      targetPlayer: {
        uid: targetUser.uid,
        handle: targetHandle
      },
      createdById: currentUser.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      members: [currentUser.uid, targetUser.uid],
      memberDetails: {
        [currentUser.uid]: {
          handle: currentHandle,
          photoURL: currentUser.photoURL || null
        },
        [targetUser.uid]: {
          handle: targetHandle,
          photoURL: targetUser.photoURL || null,
          persona: targetPersona || null
        }
      },
      lastMessage: {
        text: isCharacterDM 
          ? `Direct CommLink established with persona ${personaName}.`
          : `Direct CommLink established with operator @${targetHandle}.`,
        senderHandle: 'SYSTEM',
        timestamp: new Date().toISOString()
      }
    };

    await setDoc(channelRef, newChannel);
    return newChannel;
  },

  // Create a Custom Channel or Group Chat
  async createCustomChannel({ name, topic, isPublic = true, type = 'custom', addressingMode = 'operator', members = [], characterMembers = [], currentUser }) {
    if (!name || !name.trim()) throw new Error('Channel name is required');

    const effectiveUser = currentUser || {
      uid: `local_${localStorage.getItem('userHandle') || 'operator'}`,
      displayName: localStorage.getItem('userHandle') || 'Local Operator'
    };

    const rawClean = name.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    const cleanName = rawClean || `freq-${Math.random().toString(36).substring(2, 6)}`;
    const channelId = `${type === 'group' ? 'group_chat' : 'custom'}_${Date.now()}_${cleanName.substring(0, 20)}`;

    const memberList = Array.from(new Set([effectiveUser.uid, ...members]));

    const displayName = type === 'group' 
      ? (name.startsWith('🛡️') || name.startsWith('👥') ? name : `🛡️ ${name}`)
      : `#${cleanName}`;

    const nowIso = new Date().toISOString();
    const channelData = {
      id: channelId,
      name: cleanName,
      displayName: displayName,
      topic: topic || (type === 'group' ? 'Tactical Operator Group Frequency' : 'Custom operations channel'),
      type: type, // 'custom' | 'group'
      addressingMode: type === 'group' ? 'persona' : (addressingMode || 'operator'),
      isPublic: Boolean(isPublic),
      createdById: effectiveUser.uid,
      createdAt: nowIso,
      updatedAt: nowIso,
      members: memberList,
      characterMembers: Array.isArray(characterMembers) ? characterMembers : [],
      lastMessage: {
        text: `Frequency opened: ${displayName}`,
        senderHandle: effectiveUser.displayName || 'Architect',
        timestamp: nowIso
      }
    };

    // Save to Firestore if available and user is authenticated
    if (db && auth?.currentUser && !effectiveUser.uid.startsWith('local_')) {
      try {
        const channelRef = doc(db, 'channels', channelId);
        await setDoc(channelRef, {
          ...channelData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } catch (err) {
        console.warn('[ChatService] Firestore channel write fallback to local cache:', err);
      }
    }

    // Always update local IndexedDB cache so channels persist immediately and offline
    try {
      const cached = (await StorageService.getItem('tangent_channels_cache', [])) || [];
      const updated = [channelData, ...cached.filter(c => c.id !== channelId)];
      await StorageService.setItem('tangent_channels_cache', updated);
    } catch (e) {
      console.warn('[ChatService] Local cache save failed:', e);
    }

    return channelData;
  },

  // Evaluate 4-state Operator presence ('online' | 'idle' | 'dnd' | 'offline')
  getUserPresenceState(uData) {
    if (!uData) return 'offline';
    const rawStatus = uData.presenceState || uData.status || 'offline';
    if (rawStatus === 'offline' || rawStatus === 'invisible') return 'offline';

    const lastSeenMs = uData.lastSeen?.toDate
      ? uData.lastSeen.toDate().getTime()
      : uData.lastSeenLocal
      ? new Date(uData.lastSeenLocal).getTime()
      : 0;

    // Stale heartbeat beyond 6 minutes (360,000 ms) -> offline (aligned with 120s heartbeat)
    if (lastSeenMs && Date.now() - lastSeenMs > 360000) {
      return 'offline';
    }

    if (rawStatus === 'dnd') return 'dnd';
    if (rawStatus === 'idle') return 'idle';
    if (rawStatus === 'online') {
      // If no heartbeat update in 4 minutes, show as idle
      if (lastSeenMs && Date.now() - lastSeenMs > 240000) {
        return 'idle';
      }
      return 'online';
    }
    return 'offline';
  },

  // Check if a user document represents an active online state (includes 'online', 'idle', and 'dnd')
  isUserOnline(uData) {
    const state = ChatService.getUserPresenceState(uData);
    return state === 'online' || state === 'idle' || state === 'dnd';
  },

  // Format relative last-seen time for offline/idle telemetry
  formatLastSeen(uData) {
    if (!uData) return 'Offline';
    const lastSeenMs = uData.lastSeen?.toDate
      ? uData.lastSeen.toDate().getTime()
      : uData.lastSeenLocal
      ? new Date(uData.lastSeenLocal).getTime()
      : 0;
    if (!lastSeenMs) return 'Offline';
    const diffSec = Math.max(0, Math.floor((Date.now() - lastSeenMs) / 1000));
    if (diffSec < 60) return 'Just now';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDays = Math.floor(diffHr / 24);
    return `${diffDays}d ago`;
  },

  // Update online presence status & live activity telemetry in Firestore
  _lastPresenceWriteTime: 0,
  _lastPresenceSignature: '',
  async updateUserPresence(currentUser, status = 'online', extra = {}) {
    if (!currentUser?.uid || !db || isFirestoreQuotaExhausted()) return;
    try {
      const userDocRef = doc(db, 'users', currentUser.uid);
      const now = new Date();
      const effectiveHandle = getEffectiveUserHandle({
        userHandle: extra.userHandle || localStorage.getItem('userHandle'),
        displayName: currentUser.displayName,
        email: currentUser.email
      });

      const effectiveStatus = status === 'invisible' ? 'offline' : status;

      const safeDisplayName = (currentUser.displayName && !currentUser.displayName.includes('@'))
        ? currentUser.displayName
        : effectiveHandle;

      const payload = {
        status: effectiveStatus, // 'online' | 'idle' | 'dnd' | 'offline'
        presenceState: effectiveStatus,
        lastSeen: serverTimestamp(),
        lastSeenLocal: now.toISOString(),
        displayName: safeDisplayName,
        userHandle: effectiveHandle,
        photoURL: currentUser.photoURL || null
      };

      if (extra.statusMessage !== undefined) {
        payload.statusMessage = String(extra.statusMessage || '').slice(0, 100);
      }

      if (extra.activity !== undefined) {
        payload.activity = extra.activity;
      }

      if (extra.activeSquadId !== undefined) {
        payload.activeSquadId = extra.activeSquadId;
      }

      const tombstones = getFolioTombstones();
      if (extra.activePersona && !isPersonaEmptyTemplate(extra.activePersona) && !isFolioPersonaDeleted(extra.activePersona, tombstones)) {
        payload.currentPersona = {
          id: extra.activePersona['character-doc-id'] || extra.activePersona.id,
          name: extra.activePersona['char-name'] || extra.activePersona.name || 'Persona',
          species: extra.activePersona['char-species'] || extra.activePersona.species || 'Human',
          role: extra.activePersona['char-concept'] || extra.activePersona.role || extra.activePersona['char-occu'] || 'Specialist',
          avatar: extra.activePersona.avatar || null
        };
      } else if (extra.activePersona === null || extra.clearActivePersona) {
        payload.currentPersona = null;
      }

      if (Array.isArray(extra.personasSummary)) {
        const validPersonas = extra.personasSummary.filter(p => !isFolioPersonaDeleted(p, tombstones) && !isPersonaEmptyTemplate(p));
        if (validPersonas.length > 0 || extra.forceEmptyPersonas) {
          payload.personas = validPersonas;
        }
      }

      // Deduplicate rapid identical presence writes within 30s to conserve Firestore write quota
      const sig = JSON.stringify({
        uid: currentUser.uid,
        status: effectiveStatus,
        statusMessage: payload.statusMessage,
        activity: payload.activity,
        activeSquadId: payload.activeSquadId,
        currentPersona: payload.currentPersona,
        personasCount: payload.personas?.length
      });
      if (sig === this._lastPresenceSignature && (Date.now() - this._lastPresenceWriteTime) < 30000) {
        return;
      }
      this._lastPresenceSignature = sig;
      this._lastPresenceWriteTime = Date.now();

      await setDoc(userDocRef, payload, { merge: true });
    } catch (err) {
      handleFirestoreQuotaError(err);
    }
  },

  // Real-time listener for user directory and presence (Zero Read-Amplification)
  subscribeToUsersPresence(currentUserId, callback) {
    let active = true;
    let liveReceived = false;

    // 1. Immediately emit cached directory if live data hasn't arrived yet
    StorageService.getItem('tangent_users_presence_cache', null).then(cached => {
      if (!active || liveReceived) return;
      if (Array.isArray(cached) && cached.length > 0) {
        callback(cached);
      }
    }).catch(() => {});

    if (!currentUserId || !auth?.currentUser || isFirestoreQuotaExhausted()) {
      return () => {
        active = false;
      };
    }

    const usersRef = collection(db, 'users');
    const unsub = onSnapshot(usersRef, (snapshot) => {
      if (!active) return;
      liveReceived = true;
      const userList = [];
      const tombstones = getFolioTombstones();

      snapshot.forEach(d => {
        const uData = d.data();
        if (Array.isArray(uData.deletedPersonaIds) && uData.deletedPersonaIds.length > 0) {
          addFolioTombstone(uData.deletedPersonaIds);
        }
        const presenceState = ChatService.getUserPresenceState(uData);
        const online = presenceState === 'online' || presenceState === 'idle' || presenceState === 'dnd';
        const effectiveHandle = getEffectiveUserHandle({ ...uData, uid: d.id });
        const activePersonaId = uData.currentPersona?.id || uData.currentPersona?.['character-doc-id'] || null;
        const activePersonaName = uData.currentPersona?.name || null;

        const userChars = [];
        if (Array.isArray(uData.personas) && uData.personas.length > 0) {
          uData.personas.forEach(p => {
            const pId = p.id || p['character-doc-id'] || p.name;
            if (p.name && !isFolioPersonaDeleted(pId, tombstones) && !isPersonaEmptyTemplate(p) && !p.isDeleted) {
              const isActivelyPiloted = Boolean(
                online && (
                  (activePersonaId && pId === activePersonaId) ||
                  (activePersonaName && p.name === activePersonaName)
                )
              );
              userChars.push({
                id: pId,
                name: p.name || p['char-name'] || 'Persona',
                species: p.species || p['char-species'] || 'Human',
                role: p.role || p['char-concept'] || p['char-occu'] || 'Specialist',
                avatar: p.avatar || null,
                ownerUid: d.id,
                ownerHandle: effectiveHandle,
                isOnline: online,
                ownerPresenceState: presenceState,
                isActivelyPiloted,
                characterPresence: !online ? 'offline' : isActivelyPiloted ? 'deployed' : 'on_call'
              });
            }
          });
        }

        userList.push({
          uid: d.id,
          ...uData,
          userHandle: effectiveHandle,
          presenceState,
          isOnline: online,
          lastSeenFormatted: ChatService.formatLastSeen(uData),
          statusMessage: uData.statusMessage || '',
          activity: uData.activity || null,
          characters: userChars
        });
      });

      callback(userList);
      StorageService.setItem('tangent_users_presence_cache', userList).catch(() => {});
    }, (err) => {
      handleFirestoreQuotaError(err);
      console.warn('[ChatService] Error listening to user presence:', err);
    });

    return () => {
      active = false;
      if (unsub) unsub();
    };
  },

  // Fetch registered users directory and discover associated separate characters across squads and profiles
  async fetchUsersDirectory(currentUserId) {
    try {
      const usersRef = collection(db, 'users');
      const snap = await getDocs(usersRef);
      const userMap = new Map();
      const tombstones = getFolioTombstones();

      snap.forEach(d => {
        const uData = d.data();
        const online = ChatService.isUserOnline(uData);
        const effectiveHandle = getEffectiveUserHandle({ ...uData, uid: d.id });

        const userChars = [];
        if (Array.isArray(uData.personas) && uData.personas.length > 0) {
          uData.personas.forEach(p => {
            const pId = p.id || p['character-doc-id'] || p.name;
            if (p.name && !isFolioPersonaDeleted(pId, tombstones) && !isPersonaEmptyTemplate(p) && !p.isDeleted) {
              userChars.push({
                id: pId,
                name: p.name || p['char-name'] || 'Persona',
                species: p.species || p['char-species'] || 'Human',
                role: p.role || p['char-concept'] || p['char-occu'] || 'Specialist',
                avatar: p.avatar || null,
                ownerUid: d.id,
                ownerHandle: effectiveHandle,
                isOnline: online
              });
            }
          });
        }

        userMap.set(d.id, {
          uid: d.id,
          ...uData,
          userHandle: effectiveHandle,
          isOnline: online,
          characters: userChars
        });
      });

      // Discover any missing users from game groups
      try {
        const groupsRef = collection(db, 'game_groups');
        const groupsSnap = await getDocs(groupsRef);
        groupsSnap.forEach(gDoc => {
          const gData = gDoc.data();
          const allGroupUids = [
            ...(Array.isArray(gData.members) ? gData.members : []),
            gData.creatorId,
            ...(gData.memberDetails ? Object.keys(gData.memberDetails) : [])
          ].filter(Boolean);

          allGroupUids.forEach(uid => {
            if (!userMap.has(uid)) {
              const mDetail = gData.memberDetails?.[uid];
              const effectiveHandle = getEffectiveUserHandle({
                userHandle: mDetail?.userHandle,
                displayName: mDetail?.displayName,
                uid
              });
              userMap.set(uid, {
                uid: uid,
                displayName: mDetail?.displayName || 'Operator',
                userHandle: effectiveHandle,
                isOnline: false,
                status: 'offline',
                characters: []
              });
            }
          });
        });
      } catch (e) {}

      return Array.from(userMap.values());
    } catch (err) {
      console.warn('[ChatService] Error fetching user directory:', err);
      return [];
    }
  },

  // Update Channel details (rename, topic, privacy, etc.)
  async updateChannel(channelId, updates) {
    if (!channelId) throw new Error('Channel ID is required');
    const nowIso = new Date().toISOString();
    const payload = {
      ...updates,
      updatedAt: nowIso
    };

    if (db && auth?.currentUser && !channelId.startsWith('local_')) {
      try {
        const channelRef = doc(db, 'channels', channelId);
        await updateDoc(channelRef, {
          ...payload,
          updatedAt: serverTimestamp()
        });
      } catch (err) {
        console.warn('[ChatService] Firestore updateChannel fallback to local cache:', err);
      }
    }

    try {
      const cached = (await StorageService.getItem('tangent_channels_cache', [])) || [];
      const updatedCache = cached.map(c => c.id === channelId ? { ...c, ...payload } : c);
      await StorageService.setItem('tangent_channels_cache', updatedCache);
    } catch (e) {
      console.warn('[ChatService] Error updating channels cache on updateChannel:', e);
    }

    return payload;
  },

  // Specific helper to rename channel & topic
  async renameChannel(channelId, newDisplayName, newTopic) {
    if (!channelId) throw new Error('Channel ID is required');
    const trimmed = (newDisplayName || '').trim();
    if (!trimmed) throw new Error('Channel name cannot be empty');

    const rawSlug = trimmed.replace(/^[#🛡️👥\s]+/, '').toLowerCase().replace(/[^a-z0-9_-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    const cleanSlug = rawSlug || `freq-${Math.random().toString(36).substring(2, 6)}`;
    const isGroup = trimmed.startsWith('🛡️') || trimmed.startsWith('👥');
    const displayName = isGroup 
      ? trimmed 
      : (trimmed.startsWith('#') || trimmed.startsWith('@') ? trimmed : `#${cleanSlug}`);

    const nowIso = new Date().toISOString();
    const updates = {
      displayName: displayName,
      name: cleanSlug,
      updatedAt: nowIso
    };
    if (newTopic !== undefined) {
      updates.topic = newTopic.trim();
    }

    if (db && auth?.currentUser && !channelId.startsWith('local_')) {
      try {
        const channelRef = doc(db, 'channels', channelId);
        await updateDoc(channelRef, {
          ...updates,
          updatedAt: serverTimestamp()
        });
      } catch (err) {
        console.warn('[ChatService] Firestore renameChannel fallback to local cache:', err);
      }
    }

    try {
      const cached = (await StorageService.getItem('tangent_channels_cache', [])) || [];
      const updatedCache = cached.map(c => c.id === channelId ? { ...c, ...updates } : c);
      await StorageService.setItem('tangent_channels_cache', updatedCache);
    } catch (e) {
      console.warn('[ChatService] Error updating channels cache on rename:', e);
    }

    return updates;
  },

  // Add member to channel (atomic arrayUnion)
  async addChannelMember(channelId, memberUid) {
    if (!channelId || !memberUid || !db) return;
    const channelRef = doc(db, 'channels', channelId);
    await updateDoc(channelRef, {
      members: arrayUnion(memberUid),
      updatedAt: serverTimestamp()
    });
  },

  // Remove member from channel (atomic arrayRemove)
  async removeChannelMember(channelId, memberUid) {
    if (!channelId || !memberUid || !db) return;
    const channelRef = doc(db, 'channels', channelId);
    await updateDoc(channelRef, {
      members: arrayRemove(memberUid),
      updatedAt: serverTimestamp()
    });
  },

  // Batch-delete helper for channel message subcollections (chunks of 400)
  async _batchDeleteChannelMessages(channelId) {
    if (!db || !channelId) return;
    const messagesRef = collection(db, 'channels', channelId, 'messages');
    const snap = await getDocs(messagesRef);
    const docs = snap.docs || [];
    for (let i = 0; i < docs.length; i += 400) {
      const batch = writeBatch(db);
      docs.slice(i, i + 400).forEach(d => batch.delete(d.ref));
      await batch.commit();
    }
  },

  // Delete channel (creator or admin only)
  async deleteChannel(channelId) {
    if (channelId.startsWith('public_')) {
      throw new Error('Default public channels cannot be deleted');
    }
    if (db && auth?.currentUser && !channelId.startsWith('local_')) {
      try {
        await this._batchDeleteChannelMessages(channelId).catch(() => {});
        const channelRef = doc(db, 'channels', channelId);
        await deleteDoc(channelRef);
      } catch (e) {
        console.warn('[ChatService] Firestore deleteDoc warning:', e);
      }
    }
    await StorageService.removeItem(`tangent_messages_cache_${channelId}`).catch(() => {});
    try {
      const cached = (await StorageService.getItem('tangent_channels_cache', [])) || [];
      const updated = cached.filter(c => c.id !== channelId);
      await StorageService.setItem('tangent_channels_cache', updated);
    } catch (e) {
      console.warn('[ChatService] Error updating channels cache on delete:', e);
    }
  },

  // Clear all messages in a channel
  async clearChannelMessages(channelId, operatorHandle = 'Operator') {
    if (!channelId) throw new Error('Channel ID is required');

    await StorageService.removeItem(`tangent_messages_cache_${channelId}`).catch(() => {});

    if (!db) return;

    await this._batchDeleteChannelMessages(channelId);

    // Update parent channel's lastMessage notice
    try {
      const channelDocRef = doc(db, 'channels', channelId);
      await updateDoc(channelDocRef, {
        updatedAt: serverTimestamp(),
        lastMessage: {
          text: `[Logs purged by ${operatorHandle}]`,
          senderHandle: 'SYSTEM RELAY',
          timestamp: new Date().toISOString()
        }
      });
    } catch (err) {
      console.warn('[ChatService] Failed to update lastMessage after clearing:', err);
    }
  },

  // Broadcast or clear real-time typing status on a channel
  async setChannelTypingStatus(channelId, currentUser, speakingPersona = null, isTyping = true) {
    const uid = typeof currentUser === 'string' ? currentUser : currentUser?.uid;
    if (!channelId || !uid || !db || !auth?.currentUser || isFirestoreQuotaExhausted()) return;
    try {
      const channelRef = doc(db, 'channels', channelId);
      const handle = typeof currentUser === 'object' && currentUser
        ? getEffectiveUserHandle(currentUser)
        : 'Operator';
      const personaName = typeof speakingPersona === 'string'
        ? speakingPersona
        : (speakingPersona?.['char-name'] || speakingPersona?.name || null);
      const nowMs = Date.now();

      await updateDoc(channelRef, {
        [`typingUsers.${uid}`]: isTyping
          ? {
              uid,
              handle: personaName || handle,
              operatorHandle: handle,
              personaName,
              isTyping: true,
              updatedAt: nowMs,
              timestamp: nowMs
            }
          : deleteField()
      }).catch(() => {});
    } catch (e) {
      // Non-critical ephemeral state
    }
  },

  // Toggle an emoji reaction on a channel message atomically (unified { uids, handles } schema)
  async toggleMessageReaction(channelId, messageId, emoji, currentUser, operatorHandle = null) {
    const uid = typeof currentUser === 'string' ? currentUser : currentUser?.uid;
    if (!channelId || !messageId || !emoji || !uid || !db) return;
    const handle = operatorHandle || (typeof currentUser === 'object' && currentUser ? getEffectiveUserHandle(currentUser) : 'Operator');

    try {
      const msgRef = doc(db, 'channels', channelId, 'messages', messageId);
      await runTransaction(db, async (tx) => {
        const snap = await tx.get(msgRef);
        if (!snap.exists()) return;
        const data = snap.data();
        const reactions = { ...(data.reactions || {}) };
        const rawEntry = reactions[emoji];

        let existingUids = [];
        let existingHandles = [];
        if (Array.isArray(rawEntry)) {
          existingUids = [...rawEntry];
        } else if (rawEntry && typeof rawEntry === 'object') {
          existingUids = Array.isArray(rawEntry.uids) ? [...rawEntry.uids] : [];
          existingHandles = Array.isArray(rawEntry.handles) ? [...rawEntry.handles] : [];
        }

        const idx = existingUids.indexOf(uid);
        if (idx >= 0) {
          existingUids.splice(idx, 1);
          if (idx < existingHandles.length) {
            existingHandles.splice(idx, 1);
          }
          if (existingUids.length === 0) {
            delete reactions[emoji];
          } else {
            reactions[emoji] = { uids: existingUids, handles: existingHandles };
          }
        } else {
          existingUids.push(uid);
          existingHandles.push(handle);
          reactions[emoji] = { uids: existingUids, handles: existingHandles };
        }

        tx.update(msgRef, {
          reactions,
          updatedAt: new Date().toISOString()
        });
      });
    } catch (err) {
      console.warn('[ChatService] Failed to toggle reaction:', err);
    }
  },

  // Update status on an interactive squad_invite message card in a DM channel
  async updateInviteMessageStatus(channelId, messageId, inviteStatus) {
    if (!channelId || !messageId || !inviteStatus || !db) return;
    try {
      const msgRef = doc(db, 'channels', channelId, 'messages', messageId);
      await updateDoc(msgRef, {
        inviteStatus,
        updatedAt: new Date().toISOString()
      }).catch(() => {});
    } catch (e) {}
  }
};

export default ChatService;
