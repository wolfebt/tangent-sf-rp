import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { generateLiveKitToken, getLiveKitServerUrl, isLiveKitConfigured } from '../services/livekitTokenService';
import { AudioService } from '../services/audioService';
import { useAuth } from './AuthContext';
import { useFolioIdentity } from './folio/FolioIdentityContext';
import { showToast } from './ToastContext';
import { getEffectiveUserHandle } from '../utils/personaValidationUtils';

let livekitModulePromise = null;
const loadLiveKitClient = () => {
  if (!livekitModulePromise) {
    livekitModulePromise = import('livekit-client');
  }
  return livekitModulePromise;
};

const VoiceChatContext = globalThis.__TANGENT_VOICE_CONTEXT__ || (globalThis.__TANGENT_VOICE_CONTEXT__ = createContext(null));

export const useVoiceChat = () => {
  const context = useContext(VoiceChatContext);
  return context || {};
};

export const VoiceChatProvider = ({ children }) => {
  const { currentUser, userHandle } = useAuth() || {};
  const { activePersona } = useFolioIdentity() || {};

  const roomRef = useRef(null);
  const audioElementsRef = useRef(new Map()); // trackSid -> HTMLAudioElement
  const isConnectingRef = useRef(false);
  const isPttPressedRef = useRef(false);
  const wasMutedBeforeDeafenRef = useRef(false);
  const participantVolumesRef = useRef({});

  const [activeRoom, setActiveRoom] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [currentRoomName, setCurrentRoomName] = useState(null);
  const [roomDisplayName, setRoomDisplayName] = useState('');
  const [connectionError, setConnectionError] = useState(null);
  const [canPlaybackAudio, setCanPlaybackAudio] = useState(true);
  const [connectionQuality, setConnectionQuality] = useState('unknown');
  const [micUnavailable, setMicUnavailable] = useState(false);

  // Audio States
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);
  const isDeafenedRef = useRef(isDeafened);
  useEffect(() => {
    isDeafenedRef.current = isDeafened;
  }, [isDeafened]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeSpeakers, setActiveSpeakers] = useState([]); // string identities
  const [participants, setParticipants] = useState([]); // array of remote participant info
  const [participantVolumes, setParticipantVolumes] = useState({}); // trackSid -> 0..1

  // Audio Device Selection State
  const [audioInputDevices, setAudioInputDevices] = useState([]);
  const [audioOutputDevices, setAudioOutputDevices] = useState([]);
  const [selectedMicId, setSelectedMicId] = useState('');
  const [selectedSpeakerId, setSelectedSpeakerId] = useState('');

  // Push-To-Talk Configuration
  const [isPushToTalk, setIsPushToTalk] = useState(false);
  const [pttKey, setPttKey] = useState('KeyV'); // Default 'V'
  const [isPttPressed, setIsPttPressed] = useState(false);

  const clearConnectionError = useCallback(() => {
    setConnectionError(null);
  }, []);

  const refreshAudioDevices = useCallback(async () => {
    try {
      const { Room } = await loadLiveKitClient();
      if (typeof Room?.getLocalDevices !== 'function') return { inputs: [], outputs: [] };
      const [inputs, outputs] = await Promise.all([
        Room.getLocalDevices('audioinput').catch(() => []),
        Room.getLocalDevices('audiooutput').catch(() => [])
      ]);
      setAudioInputDevices(Array.isArray(inputs) ? inputs : []);
      setAudioOutputDevices(Array.isArray(outputs) ? outputs : []);
      return { inputs: inputs || [], outputs: outputs || [] };
    } catch {
      return { inputs: [], outputs: [] };
    }
  }, []);

  const switchAudioInput = useCallback(async (deviceId) => {
    setSelectedMicId(deviceId || '');
    if (roomRef.current?.switchActiveDevice && deviceId) {
      try {
        await roomRef.current.switchActiveDevice('audioinput', deviceId);
      } catch (err) {
        console.warn('[VoiceChat] Failed to switch audio input:', err);
        showToast({ type: 'warning', title: 'Microphone Switch Failed', text: err?.message || 'Unable to switch audio input device.' });
      }
    }
  }, []);

  const switchAudioOutput = useCallback(async (deviceId) => {
    setSelectedSpeakerId(deviceId || '');
    if (roomRef.current?.switchActiveDevice && deviceId) {
      try {
        await roomRef.current.switchActiveDevice('audiooutput', deviceId);
      } catch (err) {
        console.warn('[VoiceChat] Failed to switch audio output:', err);
        showToast({ type: 'warning', title: 'Speaker Switch Failed', text: err?.message || 'Unable to switch audio output device.' });
      }
    }
  }, []);

  const startAudioPlayback = useCallback(async () => {
    if (!roomRef.current?.startAudio) return true;
    try {
      await roomRef.current.startAudio();
      setCanPlaybackAudio(roomRef.current.canPlaybackAudio ?? true);
      return true;
    } catch (err) {
      console.warn('[VoiceChat] Audio playback unlock failed:', err);
      return false;
    }
  }, []);

  // Fast track-level mute/unmute when a microphone track is already published
  const setLocalMicTransmit = useCallback(async (enabled) => {
    const lp = roomRef.current?.localParticipant;
    if (!lp) return false;
    try {
      const micPub =
        (typeof lp.getTrackPublication === 'function' && lp.getTrackPublication('microphone')) ||
        (lp.audioTrackPublications && Array.from(lp.audioTrackPublications.values())[0]);

      if (micPub) {
        if (enabled && typeof micPub.unmute === 'function') {
          await micPub.unmute();
          return true;
        }
        if (!enabled && typeof micPub.mute === 'function') {
          await micPub.mute();
          return true;
        }
      }
      await lp.setMicrophoneEnabled(enabled);
      return true;
    } catch (err) {
      throw err;
    }
  }, []);

  // Refresh participant list from room state
  const syncParticipants = useCallback((room) => {
    if (!room) {
      setParticipants([]);
      return;
    }
    const list = [];
    room.remoteParticipants.forEach((p) => {
      let meta = {};
      try {
        if (p.metadata) meta = JSON.parse(p.metadata);
      } catch (e) {}

      let primaryAudioTrackSid = null;
      if (p.audioTrackPublications && typeof p.audioTrackPublications.forEach === 'function') {
        p.audioTrackPublications.forEach((pub) => {
          if (!primaryAudioTrackSid && pub?.trackSid) {
            primaryAudioTrackSid = pub.trackSid;
          }
        });
      }

      list.push({
        identity: p.identity,
        name: p.name || p.identity,
        isSpeaking: p.isSpeaking,
        isAudioEnabled: p.isMicrophoneEnabled(),
        trackSid: primaryAudioTrackSid,
        metadata: meta,
        joinedAt: p.joinedAt
      });
    });
    setParticipants(list);
  }, []);

  // Cleanup all audio elements
  const cleanupAudioElements = useCallback(() => {
    audioElementsRef.current.forEach((el) => {
      try {
        el.pause();
        el.srcObject = null;
        el.remove();
      } catch (e) {}
    });
    audioElementsRef.current.clear();
  }, []);

  // Disconnect from voice room
  const disconnectVoiceRoom = useCallback(() => {
    if (roomRef.current) {
      try {
        AudioService.playTerminalBeep(650, 0.06); // Comms offline chirp
        roomRef.current.disconnect();
      } catch (e) {
        console.warn('[VoiceChat] Error disconnecting:', e);
      }
      roomRef.current = null;
    }
    isConnectingRef.current = false;
    isPttPressedRef.current = false;
    cleanupAudioElements();
    setActiveRoom(null);
    setIsConnected(false);
    setIsConnecting(false);
    setIsReconnecting(false);
    setCanPlaybackAudio(true);
    setConnectionQuality('unknown');
    setMicUnavailable(false);
    setCurrentRoomName(null);
    setRoomDisplayName('');
    setActiveSpeakers([]);
    setParticipants([]);
    setIsSpeaking(false);
    setIsPttPressed(false);
  }, [cleanupAudioElements]);

  // Connect to a voice room
  const connectToVoiceRoom = useCallback(async (roomName, displayName = '') => {
    if (!roomName) return false;
    if (isConnectingRef.current) return false;

    if (!isLiveKitConfigured()) {
      const err = 'LiveKit is not configured. Check VITE_LIVEKIT_URL and token endpoint in .env.';
      setConnectionError(err);
      showToast({ type: 'error', title: 'Voice Comms Unavailable', text: err });
      console.warn('[VoiceChat]', err);
      return false;
    }

    // If already in this room, return true
    if (roomRef.current && isConnected && currentRoomName === roomName) {
      return true;
    }

    // Disconnect from previous room if switching
    if (roomRef.current) {
      disconnectVoiceRoom();
    }

    if (!currentUser) {
      const err = 'Authentication required: You must be logged into an authenticated Terran Net account to access voice channels.';
      setConnectionError(err);
      setIsConnecting(false);
      showToast({ type: 'warning', title: 'Authentication Required', text: err });
      console.warn('[VoiceChat]', err);
      return false;
    }

    isConnectingRef.current = true;
    setIsConnecting(true);
    setConnectionError(null);
    setMicUnavailable(false);

    const identity = currentUser.uid;
    const effectiveHandle = userHandle || getEffectiveUserHandle(currentUser) || 'Operator';
    const personaName = activePersona?.['char-name'] || activePersona?.name || effectiveHandle;
    const metadata = {
      handle: effectiveHandle,
      personaName: personaName,
      species: activePersona?.['char-species'] || activePersona?.species || 'Human',
      personaRole: activePersona?.['char-concept'] || activePersona?.role || 'Specialist',
      avatar: activePersona?.avatar || null
    };

    let room = null;
    try {
      const token = await generateLiveKitToken({
        roomName,
        identity,
        name: personaName,
        metadata
      });

      const { Room, RoomEvent, Track } = await loadLiveKitClient();
      const serverUrl = getLiveKitServerUrl();
      room = new Room({
        adaptiveStream: true,
        dynacast: true,
        audioCaptureDefaults: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          ...(selectedMicId ? { deviceId: selectedMicId } : {})
        },
        ...(selectedSpeakerId ? { audioOutput: { deviceId: selectedSpeakerId } } : {})
      });

      // Track subscriptions (remote incoming audio)
      room.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
        if (track.kind === Track.Kind.Audio) {
          const el = track.attach();
          el.setAttribute('data-participant-identity', participant.identity);
          el.muted = isDeafenedRef.current;
          const savedVol = participantVolumesRef.current[publication.trackSid];
          if (typeof savedVol === 'number') {
            el.volume = Math.max(0, Math.min(1, savedVol));
          }
          document.body.appendChild(el);
          audioElementsRef.current.set(publication.trackSid, el);
          syncParticipants(room);
        }
      });

      room.on(RoomEvent.TrackUnsubscribed, (track, publication) => {
        if (track.kind === Track.Kind.Audio) {
          const el = audioElementsRef.current.get(publication.trackSid);
          if (el) {
            track.detach(el);
            el.remove();
            audioElementsRef.current.delete(publication.trackSid);
          }
          syncParticipants(room);
        }
      });

      // Active Speakers updates
      room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
        const ids = speakers.map(s => s.identity);
        setActiveSpeakers(ids);
        if (room.localParticipant) {
          setIsSpeaking(ids.includes(room.localParticipant.identity));
        }
        syncParticipants(room);
      });

      // Playback, reconnection, quality & device telemetry
      room.on(RoomEvent.AudioPlaybackStatusChanged, () => {
        setCanPlaybackAudio(Boolean(room.canPlaybackAudio));
      });
      room.on(RoomEvent.Reconnecting, () => {
        setIsReconnecting(true);
      });
      room.on(RoomEvent.Reconnected, () => {
        setIsReconnecting(false);
      });
      room.on(RoomEvent.ConnectionQualityChanged, (quality, participant) => {
        if (!participant || participant === room.localParticipant) {
          setConnectionQuality(String(quality || 'unknown'));
        }
      });
      room.on(RoomEvent.MediaDevicesError, (devErr) => {
        const msg = devErr?.message || 'Microphone or audio device error.';
        setConnectionError(msg);
        showToast({ type: 'warning', title: 'Audio Device Issue', text: msg });
      });

      // Participant events
      room.on(RoomEvent.ParticipantConnected, () => syncParticipants(room));
      room.on(RoomEvent.ParticipantDisconnected, () => syncParticipants(room));
      room.on(RoomEvent.TrackMuted, () => syncParticipants(room));
      room.on(RoomEvent.TrackUnmuted, () => syncParticipants(room));

      room.on(RoomEvent.Disconnected, () => {
        disconnectVoiceRoom();
      });

      await room.connect(serverUrl, token);
      // Assign roomRef immediately upon connect so teardown / cleanup never leaks a connected room
      roomRef.current = room;
      setCanPlaybackAudio(room.canPlaybackAudio ?? true);

      // Publish local microphone track (with graceful listen-only fallback on mic denial/absence)
      try {
        if (!isPushToTalk) {
          await room.localParticipant.setMicrophoneEnabled(true);
          setIsMuted(false);
        } else {
          await room.localParticipant.setMicrophoneEnabled(false);
          setIsMuted(true);
        }
      } catch (micErr) {
        console.warn('[VoiceChat] Microphone unavailable; staying connected in listen-only mode:', micErr);
        setMicUnavailable(true);
        setIsMuted(true);
        showToast({
          type: 'warning',
          title: 'Listen-Only Voice Mode',
          text: micErr?.message || 'Microphone access denied or unavailable. You can still hear the channel.'
        });
      }

      isConnectingRef.current = false;
      setActiveRoom(room);
      setIsConnected(true);
      setIsConnecting(false);
      setCurrentRoomName(roomName);
      setRoomDisplayName(displayName || roomName);
      syncParticipants(room);
      void refreshAudioDevices();

      AudioService.playTerminalBeep(1400, 0.05); // Comms online chirp
      return true;
    } catch (err) {
      const errMsg = err?.message || 'Failed to connect to voice room';
      console.error('[VoiceChat] Failed to connect to room:', err);
      if (room && roomRef.current !== room) {
        try {
          room.disconnect();
        } catch {}
      }
      isConnectingRef.current = false;
      disconnectVoiceRoom();
      setConnectionError(errMsg);
      showToast({ type: 'error', title: 'Voice Comms Failed', text: errMsg });
      return false;
    }
  }, [
    currentUser,
    userHandle,
    activePersona,
    isConnected,
    currentRoomName,
    isPushToTalk,
    selectedMicId,
    selectedSpeakerId,
    syncParticipants,
    disconnectVoiceRoom,
    refreshAudioDevices
  ]);

  // Keep mic mute state aligned when toggling Push-To-Talk while connected
  useEffect(() => {
    if (!isConnected || !roomRef.current?.localParticipant) return;
    if (isPushToTalk) {
      if (!isPttPressedRef.current) {
        setLocalMicTransmit(false).catch(() => {});
        setIsMuted(true);
      }
    } else if (!isDeafenedRef.current && !micUnavailable) {
      setLocalMicTransmit(true)
        .then(() => setIsMuted(false))
        .catch(() => {});
    }
  }, [isConnected, isPushToTalk, micUnavailable, setLocalMicTransmit]);

  // Toggle Microphone Mute
  const toggleMute = useCallback(async () => {
    if (!roomRef.current || !roomRef.current.localParticipant) return;
    try {
      const nextMuted = !isMuted;
      await setLocalMicTransmit(!nextMuted);
      setIsMuted(nextMuted);
      setMicUnavailable(false);
      if (!nextMuted && isDeafenedRef.current) {
        setIsDeafened(false);
        audioElementsRef.current.forEach((el) => {
          el.muted = false;
        });
      }
      AudioService.playTerminalBeep(nextMuted ? 850 : 1250, 0.03);
    } catch (err) {
      console.warn('[VoiceChat] Error toggling mic:', err);
      showToast({ type: 'warning', title: 'Microphone Unavailable', text: err?.message || 'Could not enable microphone.' });
    }
  }, [isMuted, setLocalMicTransmit]);

  // Toggle Deafen (mutes all remote audio elements + mutes mic, restores prior mic state on undeafen)
  const toggleDeafen = useCallback(async () => {
    const nextDeafened = !isDeafened;
    setIsDeafened(nextDeafened);

    audioElementsRef.current.forEach((el) => {
      el.muted = nextDeafened;
    });

    if (nextDeafened) {
      wasMutedBeforeDeafenRef.current = isMuted;
      if (roomRef.current?.localParticipant && !isMuted) {
        await setLocalMicTransmit(false).catch(() => {});
        setIsMuted(true);
      }
    } else if (
      !wasMutedBeforeDeafenRef.current &&
      !isPushToTalk &&
      !micUnavailable &&
      roomRef.current?.localParticipant
    ) {
      await setLocalMicTransmit(true)
        .then(() => setIsMuted(false))
        .catch(() => {});
    }

    AudioService.playTerminalBeep(nextDeafened ? 600 : 1100, 0.03);
  }, [isDeafened, isMuted, isPushToTalk, micUnavailable, setLocalMicTransmit]);

  // Set participant volume
  const setParticipantVolume = useCallback((trackSid, volume) => {
    if (!trackSid) return;
    const clamped = Math.max(0, Math.min(1, Number(volume)));
    participantVolumesRef.current = { ...participantVolumesRef.current, [trackSid]: clamped };
    setParticipantVolumes(prev => ({ ...prev, [trackSid]: clamped }));
    const el = audioElementsRef.current.get(trackSid);
    if (el) {
      el.volume = clamped;
    }
  }, []);

  // Push-To-Talk Keyboard & Focus-Loss Release Handlers
  useEffect(() => {
    if (!isConnected || !isPushToTalk || !roomRef.current?.localParticipant) return;

    const releasePtt = async (playChirp = true) => {
      if (!isPttPressedRef.current) return;
      isPttPressedRef.current = false;
      setIsPttPressed(false);
      try {
        await setLocalMicTransmit(false);
        setIsMuted(true);
        if (playChirp) AudioService.playTerminalBeep(950, 0.02); // Squelch out
      } catch (err) {}
    };

    const handleKeyDown = async (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.code === pttKey && !isPttPressedRef.current && !e.repeat) {
        const targetTag = e.target?.tagName?.toLowerCase();
        if (targetTag === 'input' || targetTag === 'textarea' || e.target?.isContentEditable) {
          return;
        }

        isPttPressedRef.current = true;
        setIsPttPressed(true);
        try {
          await setLocalMicTransmit(true);
          setIsMuted(false);
          AudioService.playTerminalBeep(1550, 0.02); // Squelch in
        } catch (err) {
          isPttPressedRef.current = false;
          setIsPttPressed(false);
        }
      }
    };

    const handleKeyUp = async (e) => {
      if (e.code === pttKey && isPttPressedRef.current) {
        await releasePtt(true);
      }
    };

    const handleWindowBlur = () => {
      void releasePtt(false);
    };

    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        void releasePtt(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isConnected, isPushToTalk, pttKey, setLocalMicTransmit]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (roomRef.current) {
        roomRef.current.disconnect();
        roomRef.current = null;
      }
      isConnectingRef.current = false;
      setActiveRoom(null);
      cleanupAudioElements();
    };
  }, [cleanupAudioElements]);

  const value = useMemo(() => ({
    activeRoom,
    isConnected,
    isConnecting,
    isReconnecting,
    currentRoomName,
    roomDisplayName,
    connectionError,
    clearConnectionError,
    canPlaybackAudio,
    startAudioPlayback,
    connectionQuality,
    micUnavailable,
    isMuted,
    isDeafened,
    isSpeaking,
    activeSpeakers,
    participants,
    participantVolumes,
    audioInputDevices,
    audioOutputDevices,
    selectedMicId,
    selectedSpeakerId,
    refreshAudioDevices,
    switchAudioInput,
    switchAudioOutput,
    isPushToTalk,
    pttKey,
    isPttPressed,
    setIsPushToTalk,
    setPttKey,
    connectToVoiceRoom,
    disconnectVoiceRoom,
    toggleMute,
    toggleDeafen,
    setParticipantVolume,
    isConfigured: isLiveKitConfigured()
  }), [
    activeRoom,
    isConnected,
    isConnecting,
    isReconnecting,
    currentRoomName,
    roomDisplayName,
    connectionError,
    clearConnectionError,
    canPlaybackAudio,
    startAudioPlayback,
    connectionQuality,
    micUnavailable,
    isMuted,
    isDeafened,
    isSpeaking,
    activeSpeakers,
    participants,
    participantVolumes,
    audioInputDevices,
    audioOutputDevices,
    selectedMicId,
    selectedSpeakerId,
    refreshAudioDevices,
    switchAudioInput,
    switchAudioOutput,
    isPushToTalk,
    pttKey,
    isPttPressed,
    connectToVoiceRoom,
    disconnectVoiceRoom,
    toggleMute,
    toggleDeafen,
    setParticipantVolume
  ]);

  return (
    <VoiceChatContext.Provider value={value}>
      {children}
    </VoiceChatContext.Provider>
  );
};

export default VoiceChatContext;
