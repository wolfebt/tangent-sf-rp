import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import DraggablePanel from '../Tactical/panels/DraggablePanel';
import { useAuth } from '../../context/AuthContext';
import { useFolioIdentity } from '../../context/folio/FolioIdentityContext';
import { useDBMNav, useDBMCatalog } from '../../context/DBMContext';
import { useCampaign } from '../../context/CampaignContext';
import { useBastion } from '../../context/BastionContext';
import { BastionRoleAndGroupBar } from '../Bastion/BastionRoleAndGroupBar';
import { BastionWorkspaceFieldGenerator } from '../Bastion/BastionWorkspaceFieldGenerator';
import { BastionFollowUpAndGems } from '../Bastion/BastionFollowUpAndGems';
import {
  sendBastionChatMessage,
  parseRollCommand,
  generateSelectiveFields,
  parseAndEnrichBastionTurnPayload,
  summarizeUniverseForBastion,
  getActiveAiTransportInfo,
} from '../../services/bastionService';
import { synthesizeCharacterWithBastion } from '../../services/bastionCharacterEngine';

const CHARACTER_FIELDS = [
  // Core Identity
  { key: 'char-name', label: 'Persona Name', category: 'Core Identity' },
  { key: 'char-archetype', label: 'Archetype', category: 'Core Identity' },
  { key: 'char-species', label: 'Species', category: 'Core Identity' },
  { key: 'char-occu', label: 'Occupation / Role', category: 'Core Identity' },
  { key: 'char-origin', label: 'Origin / Homeworld', category: 'Core Identity' },
  { key: 'char-faction', label: 'Faction Allegiance', category: 'Core Identity' },
  { key: 'char-style', label: 'Aesthetic / Style', category: 'Core Identity' },
  { key: 'notes', label: 'Tactical Notes', category: 'Core Identity' },

  // Narrative 1: Profile & Identity (8 fields)
  { key: 'roleInStory', label: 'Role in Story', category: 'Profile & Identity' },
  { key: 'char-concept', label: 'Persona Archetype / Concept', category: 'Profile & Identity' },
  { key: 'summary', label: 'One-Sentence Summary', category: 'Profile & Identity' },
  { key: 'char-motive', label: 'Core Motivation', category: 'Profile & Identity' },
  { key: 'primaryConflict', label: 'Primary Conflict/Goal', category: 'Profile & Identity' },
  { key: 'nicknames', label: 'Nicknames / Aliases', category: 'Profile & Identity' },
  { key: 'socialClass', label: 'Social Class & Status', category: 'Profile & Identity' },
  { key: 'currentResidence', label: 'Current Residence', category: 'Profile & Identity' },

  // Narrative 2: Physicality & Persona (9 fields)
  { key: 'appearance', label: 'Physical Description', category: 'Physicality & Persona' },
  { key: 'voice', label: 'Voice & Speech', category: 'Physicality & Persona' },
  { key: 'clothing', label: 'Typical Clothing Style', category: 'Physicality & Persona' },
  { key: 'mannerisms', label: 'Mannerisms & Body Language', category: 'Physicality & Persona' },
  { key: 'positiveTraits', label: 'Positive Traits', category: 'Physicality & Persona' },
  { key: 'negativeTraits', label: 'Negative Traits / Flaws', category: 'Physicality & Persona' },
  { key: 'likesDislikes', label: 'Likes & Dislikes', category: 'Physicality & Persona' },
  { key: 'hobbies', label: 'Hobbies & Skills', category: 'Physicality & Persona' },
  { key: 'personalityType', label: 'Personality Type', category: 'Physicality & Persona' },

  // Narrative 3: History & Backstory (6 fields)
  { key: 'backstory', label: 'Detailed Backstory', category: 'History & Backstory' },
  { key: 'definingTrauma', label: 'Defining Trauma / Wound', category: 'History & Backstory' },
  { key: 'greatestAccomplishment', label: 'Greatest Accomplishment(s)', category: 'History & Backstory' },
  { key: 'childhoodEvents', label: 'Childhood & Adolescence Events', category: 'History & Backstory' },
  { key: 'keyRelationships', label: 'Key Relationships & Dynamics', category: 'History & Backstory' },
  { key: 'romanticHistory', label: 'Romantic History & Philosophy', category: 'History & Backstory' },

  // Narrative 4: Psychology & Metanarrative (8 fields)
  { key: 'worldview', label: 'Worldview & Ethics', category: 'Psychology & Metanarrative' },
  { key: 'theLie', label: 'The Lie They Believe', category: 'Psychology & Metanarrative' },
  { key: 'theTruth', label: 'The Truth They Must Learn', category: 'Psychology & Metanarrative' },
  { key: 'deepestFear', label: 'Deepest Fear & Secret', category: 'Psychology & Metanarrative' },
  { key: 'goals', label: 'External Goal vs Internal Need', category: 'Psychology & Metanarrative' },
  { key: 'stakes', label: 'Stakes & Persona Arc', category: 'Psychology & Metanarrative' },
  { key: 'plotHooks', label: 'Plot Connection & Motives', category: 'Psychology & Metanarrative' },
  { key: 'tags', label: 'Tags', category: 'Psychology & Metanarrative' }
];

const CATEGORIES = [
  'Core Identity',
  'Profile & Identity',
  'Physicality & Persona',
  'History & Backstory',
  'Psychology & Metanarrative'
];

export function buildDefaultBastionGreeting(sessionState) {
  if (sessionState?.isArchitect) {
    const groupCount = sessionState?.sessionGroups?.length || 0;
    const groupNote =
      groupCount > 1
        ? ` We have ${groupCount} active groups in this campaign.`
        : '';
    return [
      {
        sender: 'bastion',
        isGreeting: true,
        text: `Hi — what are we working on?${groupNote} I can help us check rules, balance encounters, price gear, or draft characters. Pick a quick topic below, or use /roll, /persona, or [X].`,
        followUps: [
          'Want us to check squad CP/AP totals or set an encounter CR first?',
          'Need to add any Session Zero Lines & Veils or custom tone rules in Directives?',
        ],
        gems: [
          {
            label: 'Balance Encounter CR',
            point: 'Encounter CR',
            prompt: 'How should we balance encounter CR and action economy for our active campaign group?',
          },
          {
            label: 'Price Gear (EUFT)',
            point: 'EUFT Valuation',
            prompt: 'Give a quick summary of EUFT Base-5 CR credit pricing and micro-modifiers for our table.',
          },
          {
            label: 'HI-FI INK Scene',
            point: 'Visual Prompts',
            prompt: 'Generate a HI-FI INK visual prompt (Preset D Establishing Shot) for our current sector.',
          },
        ],
      },
    ];
  }
  const previewTag = sessionState?.isOperatorPreview
    ? ' (Operator Preview)'
    : '';
  return [
    {
      sender: 'bastion',
      isGreeting: true,
      text: `Hi — how can I help with your character or the rules?${previewTag} Ask any question, pick a starter below, or use /roll, /persona, or [X].`,
      followUps: [
        'Want to check how many actions you get per round or review your 150-CP build?',
        'Looking to price gear against your Wealth Score or spend Award Points (AP)?',
      ],
      gems: [
        {
          label: 'Your Actions & Karma',
          point: '2d10 Action Economy',
          prompt: 'Briefly explain how many actions you get per round from Skill Stages and how Karma helps your rolls.',
        },
        {
          label: '150-CP & AP Guide',
          point: 'Your 150-CP / AP Build',
          prompt: 'Briefly explain how your 150-CP budget, 60 free Background SP, 6 free Background Traits, and Award Points (AP) work.',
        },
        {
          label: 'HI-FI INK Portrait',
          point: 'Character Art',
          prompt: 'Create a HI-FI INK Preset B close-up portrait prompt for your active persona.',
        },
      ],
    },
  ];
}

const BastionDrawer = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { currentUser } = useAuth() || {};
  const isGuest = !currentUser;
  const { characterData, updateField, applyGuidedCharacter } = useFolioIdentity() || {};
  const dbmContext = useDBMNav() || {};
  const { ensureHeavySeedsLoaded } = useDBMCatalog() || {};
  useEffect(() => {
    if (isOpen) ensureHeavySeedsLoaded?.();
  }, [isOpen, ensureHeavySeedsLoaded]);
  const campaignContext = useCampaign() || {};
  const bastionCtx = useBastion() || {};
  const {
    sessionState,
    activeThreadKey = 'default',
    getThreadMessages,
    setThreadMessages,
    clearThreadMessages,
    queuedPrompt,
    consumeQueuedPrompt,
    activeSurface,
    activeDrawerTab,
    setActiveDrawerTab,
    traitPolicy,
    customDirectives = '',
    setCustomDirectives,
    safetyBoundaries = {},
    setSafetyBoundaries,
  } = bastionCtx;

  const [localTab, setLocalTab] = useState('chat');
  const rawActiveTab = activeDrawerTab || localTab;
  const activeTab = isGuest && rawActiveTab === 'generator' ? 'chat' : rawActiveTab;
  const setActiveTab = useCallback(
    (nextTab) => {
      if (isGuest && nextTab === 'generator') {
        if (setActiveDrawerTab) setActiveDrawerTab('chat');
        else setLocalTab('chat');
        return;
      }
      if (setActiveDrawerTab) setActiveDrawerTab(nextTab);
      else setLocalTab(nextTab);
    },
    [isGuest, setActiveDrawerTab]
  );

  const [isMinimized, setIsMinimized] = useState(false);
  const [openToolProofs, setOpenToolProofs] = useState({});
  const messagesEndRef = useRef(null);
  const chatInputRef = useRef(null);
  const requestSeqRef = useRef(0);
  const [transportInfo, setTransportInfo] = useState(() => getActiveAiTransportInfo());

  const isFoundryRoute = Boolean(location?.pathname?.startsWith('/foundry'));
  const isDbmOrCompendiumRoute = Boolean(
    location?.pathname?.startsWith('/dbm') ||
      location?.pathname?.startsWith('/compendium') ||
      location?.pathname?.startsWith('/rules')
  );
  const hasWorkspaceGeneratorTarget = Boolean(
    isFoundryRoute ||
      isDbmOrCompendiumRoute ||
      (activeSurface && ['dbm', 'compendium', 'foundry'].includes(activeSurface.surfaceType))
  );

  // Dock / Undock state (Persisted in localStorage)
  const [isDocked, setIsDocked] = useState(() => {
    try {
      const saved = localStorage.getItem('bastion_folio_dock_mode');
      return saved !== null ? JSON.parse(saved) : true;
    } catch (e) {
      return true;
    }
  });

  const toggleDock = () => {
    setIsDocked(prev => {
      const next = !prev;
      try {
        localStorage.setItem('bastion_folio_dock_mode', JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  // Fallback local state if rendered outside BastionProvider in isolated unit tests
  const [fallbackMessages, setFallbackMessages] = useState(() =>
    buildDefaultBastionGreeting(sessionState)
  );

  const defaultGreeting = useMemo(
    () => buildDefaultBastionGreeting(sessionState),
    [sessionState?.isArchitect, sessionState?.isOperatorPreview, sessionState?.sessionGroups?.length]
  );

  const storedThreadMessages = getThreadMessages ? getThreadMessages(activeThreadKey) : null;
  const hasStoredMessages = Array.isArray(storedThreadMessages) && storedThreadMessages.length > 0;
  const messages = hasStoredMessages
    ? storedThreadMessages
    : getThreadMessages
    ? defaultGreeting
    : fallbackMessages;
  const isCleanDefaultGreeting =
    !hasStoredMessages &&
    messages.length === 1 &&
    Boolean(messages[0]?.isGreeting);
  const activeMsgCount = isCleanDefaultGreeting ? 0 : messages.length;

  const setMessages = useCallback(
    (updater) => {
      if (setThreadMessages) {
        setThreadMessages((prev) => {
          const base = prev && prev.length > 0 ? prev : defaultGreeting;
          return typeof updater === 'function' ? updater(base) : updater;
        }, activeThreadKey);
      } else {
        setFallbackMessages(updater);
      }
    },
    [setThreadMessages, activeThreadKey, defaultGreeting]
  );

  const [inputVal, setInputVal] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [copiedConversation, setCopiedConversation] = useState(false);
  const [copiedBlockIdx, setCopiedBlockIdx] = useState(null);
  const canClearThread = isChatLoading || !isCleanDefaultGreeting;

  // Refresh live AI transport indicator when drawer opens or Settings updates
  useEffect(() => {
    const syncTransport = () => setTransportInfo(getActiveAiTransportInfo());
    syncTransport();
    window.addEventListener('storage', syncTransport);
    window.addEventListener('tangent-ai-config-updated', syncTransport);
    return () => {
      window.removeEventListener('storage', syncTransport);
      window.removeEventListener('tangent-ai-config-updated', syncTransport);
    };
  }, [isOpen]);

  // Cancel in-flight request updates when switching threads (Architect <-> Operator Preview / Group Lens)
  useEffect(() => {
    requestSeqRef.current += 1;
    setIsChatLoading(false);
    setOpenToolProofs({});
  }, [activeThreadKey]);

  // Auto-scroll to newest message when open on chat tab
  useEffect(() => {
    if (isOpen && activeTab === 'chat' && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isChatLoading, isOpen, activeTab]);

  useEffect(() => {
    if (consumeQueuedPrompt) return undefined;
    const handlePrefillPrompt = (e) => {
      const prefill = e?.detail?.prompt;
      if (prefill && typeof prefill === 'string' && prefill.trim()) {
        setActiveTab('chat');
        setInputVal(prefill.trim());
      }
    };
    window.addEventListener('toggle-folio-bastion', handlePrefillPrompt);
    window.addEventListener('toggle-bastion-drawer', handlePrefillPrompt);
    window.addEventListener('open-bastion-drawer', handlePrefillPrompt);
    return () => {
      window.removeEventListener('toggle-folio-bastion', handlePrefillPrompt);
      window.removeEventListener('toggle-bastion-drawer', handlePrefillPrompt);
      window.removeEventListener('open-bastion-drawer', handlePrefillPrompt);
    };
  }, [consumeQueuedPrompt, setActiveTab]);

  const handleClearChat = useCallback(() => {
    requestSeqRef.current += 1;
    setIsChatLoading(false);
    if (clearThreadMessages) {
      clearThreadMessages(activeThreadKey);
    } else {
      setFallbackMessages(buildDefaultBastionGreeting(sessionState));
    }
    setOpenToolProofs({});
  }, [clearThreadMessages, activeThreadKey, sessionState]);

  const handleCopyConversation = useCallback(() => {
    const userLabel = sessionState?.isArchitect ? 'ARCHITECT' : 'OPERATOR';
    const assistantLabel = sessionState?.isArchitect ? 'BASTION CO-ARCHITECT' : 'BASTION ADVISOR';
    const transcript = messages
      .map(m => `[${m.sender === 'user' ? userLabel : assistantLabel}]:\n${m.text}`)
      .join('\n\n---\n\n');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(transcript).catch(() => {});
    }
    setCopiedConversation(true);
    setTimeout(() => setCopiedConversation(false), 2000);
  }, [messages, sessionState?.isArchitect]);

  const handleCopyBlock = useCallback((text, idx) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text || '').catch(() => {});
    }
    setCopiedBlockIdx(idx);
    setTimeout(() => {
      setCopiedBlockIdx(prev => (prev === idx ? null : prev));
    }, 2000);
  }, []);

  const toggleToolProof = useCallback((idx) => {
    setOpenToolProofs(prev => ({ ...prev, [idx]: !prev[idx] }));
  }, []);

  // Generator State
  const [generatorMode, setGeneratorMode] = useState(() =>
    hasWorkspaceGeneratorTarget ? 'workspace' : 'synthesis'
  ); // 'workspace' (DBM/Compendium/Foundry) | 'synthesis' | 'fields'

  useEffect(() => {
    if (hasWorkspaceGeneratorTarget) {
      setGeneratorMode('workspace');
    } else if (generatorMode === 'workspace') {
      setGeneratorMode('synthesis');
    }
  }, [hasWorkspaceGeneratorTarget]);
  const [synthesizedResult, setSynthesizedResult] = useState(null);
  const [selectedFields, setSelectedFields] = useState({
    'char-name': true,
    'char-concept': true,
    'char-motive': true,
    'backstory': true
  });
  const [genPrompt, setGenPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStatus, setGenStatus] = useState(null);
  // Overwrite protection mode: false = Fill Blank Only (default safe mode), true = Allow Overwriting
  const [overwriteMode, setOverwriteMode] = useState(false);

  const activeTraitPolicyId = traitPolicy?.id;

  const handleOpenInGuidedCreator = () => {
    if (isGuest) {
      setGenStatus({ error: 'Sign in to synthesize or modify assets.' });
      return;
    }
    const payload = synthesizedResult?.character
      ? synthesizedResult.character
      : (genPrompt.trim() ? { conceptPrompt: genPrompt.trim() } : null);
    try {
      if (payload) {
        localStorage.setItem('bastion_staged_draft', JSON.stringify(payload));
      }
      window.dispatchEvent(new CustomEvent('open-folio-guided-creator', { detail: payload || {} }));
      setGenStatus({ success: 'Opened canonical Guided Persona Creator Wizard.' });
    } catch (e) {
      console.warn('Error opening Guided Creator:', e);
    }
  };
  if (!isOpen) return null;

  const toggleField = (fieldKey) => {
    setSelectedFields(prev => ({
      ...prev,
      [fieldKey]: !prev[fieldKey]
    }));
  };

  const handleSynthesizePersona = async () => {
    if (isGuest) {
      setGenStatus({ error: 'Sign in to synthesize or modify assets.' });
      return;
    }
    if (!genPrompt.trim()) {
      setGenStatus({ error: 'Please enter a persona concept or theme before synthesizing.' });
      return;
    }
    setIsGenerating(true);
    setGenStatus(null);
    try {
      const result = synthesizeCharacterWithBastion({
        prompt: genPrompt,
        techLevel: characterData?.['tech-level'] || 3,
        traitPolicy: activeTraitPolicyId
      });
      if (result.success) {
        setSynthesizedResult(result);
        setGenStatus({
          success: `BASTION synthesized persona based on 5 Pillars: ${result.pillars.archetype.name} · ${result.pillars.species.name} · ${result.pillars.faction.name} · ${result.pillars.origin.name} · ${result.pillars.occupation.name}!`
        });
      } else {
        setGenStatus({ error: result.error || 'Failed to synthesize persona.' });
      }
    } catch (err) {
      setGenStatus({ error: err.message });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplySynthesizedPersona = async () => {
    if (isGuest) {
      setGenStatus({ error: 'Sign in to synthesize or modify assets.' });
      return;
    }
    if (!synthesizedResult?.character || !applyGuidedCharacter) return;
    setIsGenerating(true);
    try {
      const ok = await applyGuidedCharacter(synthesizedResult.character);
      if (ok) {
        setGenStatus({ success: `Applied "${synthesizedResult.character['char-name']}" to active Persona Folio!` });
      }
    } catch (err) {
      setGenStatus({ error: `Apply error: ${err.message}` });
    } finally {
      setIsGenerating(false);
    }
  };

  const extractExpandablePoints = (text) => {
    if (!text || typeof text !== 'string') return [];
    const matches = [];
    const seen = new Set();
    const regex = /(?:^|\n)\s*(?:[•*-]|\d+\.)\s*\*\*([^*:\n]{2,45})\*\*/g;
    let m;
    while ((m = regex.exec(text)) !== null) {
      const clean = m[1].replace(/^\d+\.\s*/, '').replace(/:$/, '').trim();
      if (clean && !seen.has(clean.toLowerCase()) && clean.length >= 3) {
        seen.add(clean.toLowerCase());
        matches.push(clean);
      }
      if (matches.length >= 5) break;
    }
    return matches;
  };

  const runBastionQuery = async (userText, baseHistory, replaceAtIdx = null) => {
    const reqSeq = ++requestSeqRef.current;

    // Check for /roll command
    if (userText.startsWith('/roll')) {
      const rollResult = parseRollCommand(userText);
      const effectiveDisplay =
        rollResult.effectiveTotal !== undefined && rollResult.effectiveTotal !== rollResult.total
          ? `${rollResult.effectiveTotal} (Natural Total: ${rollResult.total})`
          : `${rollResult.total}`;
      const dicePoolLabel =
        rollResult.advantageState !== 'normal' && Array.isArray(rollResult.allDice)
          ? `3d10 [${rollResult.allDice.join(', ')}] → Kept [${rollResult.rolls.join(', ')}]`
          : `Rolls: [${(rollResult.rolls || []).join(', ')}]`;
      const replyMsg = rollResult.success
        ? {
            sender: 'bastion',
            isRoll: true,
            promptText: userText,
            text:
              `🎲 DICE ROLL [${rollResult.expr}]: Effective Total = ${effectiveDisplay} (${dicePoolLabel}${
                rollResult.mod !== 0 ? `, Mod: ${rollResult.mod >= 0 ? `+${rollResult.mod}` : rollResult.mod}` : ''
              })\n` +
              `${rollResult.outcomeText ? `• ${rollResult.outcomeText}` : ''}${
                rollResult.degreeDetails ? `\n• ${rollResult.degreeDetails}` : ''
              }`,
          }
        : { sender: 'bastion', promptText: userText, text: rollResult.error };

      setMessages(prev => {
        if (replaceAtIdx !== null && prev[replaceAtIdx]) {
          const next = [...prev];
          next[replaceAtIdx] = replyMsg;
          return next;
        }
        return [...prev, replyMsg];
      });
      return;
    }

    // Check for explicit /persona, /character, or /char command
    const lowerText = userText.toLowerCase();
    if (
      lowerText.startsWith('/persona') ||
      lowerText.startsWith('/character') ||
      lowerText.startsWith('/char')
    ) {
      const promptQuery = userText.replace(/^\/(persona|character|char)\s*/i, '').trim() || 'Tactical persona';
      const synth = synthesizeCharacterWithBastion({
        prompt: promptQuery,
        techLevel: characterData?.['tech-level'] || 3,
        traitPolicy: activeTraitPolicyId
      });

      if (synth.success) {
        const { pillars, character, allocationsReport } = synth;
        const framingNote = isGuest
          ? `*(Sign in to apply builds to a Persona Folio.)*`
          : sessionState?.isArchitect
          ? `*(Open **⚡ Generator** tab so we can inspect or apply this 5-pillar build).*`
          : `*(Open **⚡ Generator** tab to inspect or apply this build to your Folio).*`;
        const replyText =
          `**5-Pillar Persona Summary**\n` +
          `• **1. Archetype**: ${pillars.archetype.name} (${pillars.archetype.sphere})\n` +
          `• **2. Species**: ${pillars.species.name}\n` +
          `• **3. Faction**: ${pillars.faction.name}\n` +
          `• **4. Origin**: ${pillars.origin.name}\n` +
          `• **5. Occupation**: ${pillars.occupation.name}\n` +
          `• **Stats & Loadout**: STR ${character['attr-strength']}, AGI ${character['attr-agility']}, STA ${character['attr-stamina']}, INT ${character['attr-intellect']}, WIS ${character['attr-wisdom']}, CHA ${character['attr-charisma']} | ${allocationsReport.skillsCount} Skills | ${character.weapons.map(w => w.name).join(', ')}\n\n` +
          framingNote;

        setSynthesizedResult(synth);
        const personaEnriched = parseAndEnrichBastionTurnPayload(replyText, {
          prompt: promptQuery,
          role: sessionState?.effectiveRole,
          intent: 'SYNTHESIS_BLUEPRINT',
        });
        const replyMsg = {
          sender: 'bastion',
          promptText: userText,
          text: personaEnriched.cleanText,
          followUps: personaEnriched.followUps,
          gems: personaEnriched.gems,
        };
        setMessages(prev => {
          if (replaceAtIdx !== null && prev[replaceAtIdx]) {
            const next = [...prev];
            next[replaceAtIdx] = replyMsg;
            return next;
          }
          return [...prev, replyMsg];
        });
        return;
      }
    }

    setIsChatLoading(true);
    const activeDbCategory =
      location?.pathname?.startsWith('/compendium') || location?.pathname?.startsWith('/rules')
        ? 'compendium'
        : activeSurface?.currentKey || dbmContext?.activeCategory || undefined;

    const activePersonaForSession = sessionState?.activePersona || characterData;

    // Seed streaming placeholder when appending a new turn
    const streamingMessageId = `stream_${Date.now()}`;
    if (replaceAtIdx === null) {
      setMessages(prev => [
        ...prev,
        {
          id: streamingMessageId,
          sender: 'bastion',
          promptText: userText,
          text: '',
          isStreaming: true,
        },
      ]);
    }

    const response = await sendBastionChatMessage({
      prompt: userText,
      history: baseHistory,
      role: sessionState?.effectiveRole,
      sessionState,
      customDirectives,
      safetyBoundaries,
      onStreamChunk: (_delta, fullSoFar) => {
        if (requestSeqRef.current !== reqSeq) return;
        setMessages(prev =>
          prev.map((m, i) => {
            if (replaceAtIdx !== null && i === replaceAtIdx) {
              return { ...m, text: fullSoFar, isStreaming: true };
            }
            if (m.id === streamingMessageId) {
              return { ...m, text: fullSoFar, isStreaming: true };
            }
            return m;
          })
        );
      },
      contextData: {
        activeCharacter: activePersonaForSession,
        activeDatabaseCategory: activeDbCategory,
        selectedEntryData: activeSurface?.editFormData || activeSurface?.selectedItem || undefined,
        elementContext: activeSurface?.activeNode || undefined,
        universeState: campaignContext?.universeState
          ? summarizeUniverseForBastion(
              campaignContext.universeState,
              sessionState?.effectiveRole === 'operator' || Boolean(sessionState?.isOperatorPreview)
            )
          : undefined,
        pathname: location?.pathname || '/'
      }
    });
    if (requestSeqRef.current !== reqSeq) return;
    setIsChatLoading(false);

    const replyMsg = {
      sender: 'bastion',
      promptText: userText,
      text: response.text,
      followUps: response.followUps || [],
      gems: response.gems || [],
      isHalted: Boolean(response.isHalted),
      isSafetyPause: Boolean(response.isSafetyPause),
      toolCalls: response.toolCalls || [],
      ragCitations: response.ragCitations || response.citations || [],
      role: response.role || sessionState?.effectiveRole,
    };

    setMessages(prev => {
      if (replaceAtIdx !== null && prev[replaceAtIdx]) {
        const next = [...prev];
        next[replaceAtIdx] = replyMsg;
        return next;
      }
      const streamIdx = prev.findIndex(m => m.id === streamingMessageId);
      if (streamIdx >= 0) {
        const next = [...prev];
        next[streamIdx] = replyMsg;
        return next;
      }
      return [...prev, replyMsg];
    });
  };

  const submitPromptText = async (rawPrompt) => {
    const cleanPrompt = String(rawPrompt || '').trim();
    if (!cleanPrompt || isChatLoading) return;
    if (cleanPrompt.toLowerCase() === '/clear' || cleanPrompt.toLowerCase() === '/reset') {
      handleClearChat();
      return;
    }
    const historySnapshot = [...messages];
    setMessages([...messages, { sender: 'user', text: cleanPrompt }]);
    await runBastionQuery(cleanPrompt, historySnapshot, null);
  };

  // Consume queued prompts from BastionContext (auto-sending when requested)
  useEffect(() => {
    if (!queuedPrompt?.text) return;
    const text = String(queuedPrompt.text).trim();
    const shouldAutoSend = queuedPrompt.autoSend !== false;
    setActiveTab('chat');
    consumeQueuedPrompt?.();
    if (!text) return;
    if (shouldAutoSend && !isChatLoading) {
      submitPromptText(text);
    } else {
      setInputVal(text);
      setTimeout(() => chatInputRef.current?.focus?.(), 0);
    }
  }, [queuedPrompt, consumeQueuedPrompt, setActiveTab]);

  const handleSendChat = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    if (!inputVal.trim() || isChatLoading) return;

    const userText = inputVal.trim();
    setInputVal('');
    await submitPromptText(userText);
  };

  const handleChatInputKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendChat();
    }
  };

  const handleRetryBlock = async (blockIdx) => {
    if (isChatLoading) return;
    const targetMsg = messages[blockIdx];
    if (!targetMsg) return;

    // Find the user prompt that generated this block
    let userPromptToRetry = targetMsg.promptText || '';
    if (!userPromptToRetry) {
      for (let i = blockIdx - 1; i >= 0; i--) {
        if (messages[i]?.sender === 'user' && messages[i]?.text) {
          userPromptToRetry = messages[i].text;
          break;
        }
      }
    }
    if (!userPromptToRetry) {
      // Fallback: find the latest user message in history
      for (let i = messages.length - 1; i >= 0; i--) {
        if (messages[i]?.sender === 'user' && messages[i]?.text) {
          userPromptToRetry = messages[i].text;
          break;
        }
      }
    }
    if (!userPromptToRetry) {
      userPromptToRetry = 'Provide a concise summary of what BASTION can assist with today.';
    }

    const priorHistory = messages.slice(0, Math.max(0, blockIdx));
    await runBastionQuery(userPromptToRetry, priorHistory, blockIdx);
  };

  const handleSelectPromptFromGem = async (promptText) => {
    await submitPromptText(promptText);
  };

  const handleExpandPoint = async (pointTitle) => {
    if (isChatLoading || !pointTitle) return;
    await handleSelectPromptFromGem(`Expand in detail on: ${pointTitle}`);
  };

  const safeCharData = characterData || {};

  // Helper to check if a character field currently has non-empty text
  const hasFieldContent = (key) => {
    if (key === 'notes') {
      return Boolean(Array.isArray(safeCharData.notes) && safeCharData.notes[0] && safeCharData.notes[0].text && safeCharData.notes[0].text.trim());
    }
    return Boolean(safeCharData[key] && String(safeCharData[key]).trim());
  };

  // Select all fields helper
  const selectAllFields = () => {
    const newSelected = {};
    CHARACTER_FIELDS.forEach(f => {
      newSelected[f.key] = true;
    });
    setSelectedFields(newSelected);
  };

  // Select narrative fields only helper
  const selectNarrativeOnly = () => {
    const newSelected = {};
    CHARACTER_FIELDS.forEach(f => {
      if (f.category !== 'Core Identity') {
        newSelected[f.key] = true;
      }
    });
    setSelectedFields(newSelected);
  };

  // Select all blank fields helper
  const selectBlankOnly = () => {
    const newSelected = {};
    CHARACTER_FIELDS.forEach(f => {
      newSelected[f.key] = !hasFieldContent(f.key);
    });
    setSelectedFields(newSelected);
  };

  // Clear all selections
  const clearAllFields = () => {
    setSelectedFields({});
  };

  const handleGenerate = async () => {
    if (isGuest) {
      setGenStatus({ error: 'Sign in to synthesize or modify assets.' });
      return;
    }
    let fieldsToGen = Object.keys(selectedFields).filter(k => selectedFields[k]);
    if (fieldsToGen.length === 0) {
      setGenStatus({ error: 'Please select at least one persona field to generate.' });
      return;
    }

    if (!genPrompt.trim()) {
      setGenStatus({ error: 'Please enter instructions/prompt before generating.' });
      return;
    }

    // Overwrite Protection Filter: If overwriteMode is false, filter out fields that already have content
    if (!overwriteMode) {
      const emptyFieldsOnly = fieldsToGen.filter(k => !hasFieldContent(k));
      if (emptyFieldsOnly.length === 0) {
        setGenStatus({ error: 'All selected persona fields already contain content! Enable "⚡ Allow Overwrite" mode to replace existing content, or select blank fields.' });
        return;
      }
      fieldsToGen = emptyFieldsOnly;
    }

    setIsGenerating(true);
    setGenStatus(null);

    const currentValues = {};
    fieldsToGen.forEach(k => {
      if (k === 'notes') {
        currentValues[k] = Array.isArray(characterData.notes) && characterData.notes[0] ? characterData.notes[0].text : '';
      } else {
        currentValues[k] = characterData[k] || '';
      }
    });

    const result = await generateSelectiveFields({
      selectedFields: fieldsToGen,
      currentValues,
      userPrompt: genPrompt,
      elementType: 'Character Persona'
    });

    setIsGenerating(false);

    if (result.success) {
      const updatedKeys = [];
      Object.keys(result.generated).forEach(key => {
        const val = result.generated[key];
        if (key === 'notes') {
          updateField('notes', [{ text: val }]);
        } else {
          updateField(key, val);
        }
        updatedKeys.push(key);
      });

      setGenStatus({
        success: `BASTION updated persona folio fields: [${updatedKeys.map(k => CHARACTER_FIELDS.find(f => f.key === k)?.label || k).join(', ')}].`
      });
    } else {
      setGenStatus({ error: result.error || 'Persona generation failed.' });
    }
  };

  const renderInnerContent = () => (
    <>
      {/* Header Bar */}
      <div className={`drag-handle flex justify-between items-center px-3.5 py-2.5 bg-slate-950 border-b border-cyan-900/60 select-none shrink-0 ${!isDocked ? 'cursor-move' : ''}`}>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <h3 className="text-cyan-300 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
            <span>🤖</span> BASTION AI ASSISTANT
          </h3>
          <span className="text-[9px] bg-cyan-950/80 text-cyan-400 border border-cyan-800/60 px-1.5 py-0.2 rounded font-mono hidden sm:inline">
            {isDocked ? 'Docked Right' : 'Floating'}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {/* Dock / Undock Toggle Button */}
          <button
            type="button"
            data-no-drag="true"
            onClick={toggleDock}
            className="text-slate-400 hover:text-cyan-300 px-2 py-0.5 text-[11px] font-mono transition-colors rounded hover:bg-slate-800 border border-slate-700/60 flex items-center gap-1"
            title={isDocked ? "Undock into a movable floating window" : "Dock to right sidebar drawer"}
          >
            <span>{isDocked ? '↗ Undock' : '📌 Dock Right'}</span>
          </button>

          {/* Minimize toggle (only available when floating) */}
          {!isDocked && (
            <button 
              type="button"
              data-no-drag="true"
              onClick={() => setIsMinimized(prev => !prev)} 
              className="text-slate-400 hover:text-cyan-300 p-1 text-xs font-mono transition-colors rounded hover:bg-slate-800"
              title={isMinimized ? "Expand Panel" : "Minimize Panel"}
            >
              {isMinimized ? '◻' : '—'}
            </button>
          )}

          {/* Close button */}
          <button
            type="button"
            data-no-drag="true"
            onClick={onClose}
            className="text-slate-400 hover:text-red-400 p-1 text-sm font-bold transition-colors leading-none rounded hover:bg-slate-800 ml-0.5"
            title="Close BASTION Panel"
          >
            ✕
          </button>
        </div>
      </div>

      {(!isMinimized || isDocked) && (
        <>
          {/* Multi-Group Campaign Lens & Role / Operator Preview Bar */}
          <BastionRoleAndGroupBar />

          {/* Mode Selection Tabs */}
          <div className="flex border-b border-slate-800 bg-slate-900/80 p-1 gap-1 shrink-0">
            <button
              className={`flex-1 py-1.5 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                activeTab === 'chat'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
              onClick={() => setActiveTab('chat')}
            >
              💬 Chatbot
            </button>
            {!isGuest && (
              <button
                className={`flex-1 py-1.5 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                  activeTab === 'generator'
                    ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
                onClick={() => setActiveTab('generator')}
              >
                ⚡ Generator
              </button>
            )}
            <button
              className={`flex-1 py-1.5 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                activeTab === 'directives'
                  ? 'bg-purple-950 text-purple-300 border border-purple-500/50 shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
              onClick={() => setActiveTab('directives')}
            >
              📜 Directives
            </button>
          </div>

          {/* Tab 1: Chatbot */}
          {activeTab === 'chat' && (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#0d1117]/80">
              {/* Session Status, Transport Pill, Copy Conversation & Clear Chat Bar */}
              <div className="px-3.5 py-1.5 bg-slate-950/90 border-b border-slate-800/80 flex items-center justify-between gap-2 text-[10px] font-mono shrink-0">
                <span className="text-slate-400 flex items-center gap-1.5 min-w-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      transportInfo.mode === 'offline'
                        ? 'bg-amber-400'
                        : transportInfo.mode === 'local_llm'
                        ? 'bg-cyan-400'
                        : 'bg-emerald-400'
                    }`}
                  />
                  <span className="truncate">
                    {sessionState?.isArchitect
                      ? `Architect Thread (${activeMsgCount})`
                      : sessionState?.isOperatorPreview
                      ? `Preview Thread • ${sessionState.focusedGroup?.name || 'Solo'} (${activeMsgCount})`
                      : `Your Session (${activeMsgCount})`}
                  </span>
                  <span
                    className={`px-1.5 py-0.2 rounded border text-[9px] font-bold uppercase tracking-tight shrink-0 ${
                      transportInfo.mode === 'offline'
                        ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                        : transportInfo.mode === 'local_llm'
                        ? 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300'
                        : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                    }`}
                    title={transportInfo.detail}
                  >
                    {transportInfo.label}
                  </span>
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyConversation}
                    className={`px-2 py-0.5 rounded border text-[10px] font-mono font-bold uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer ${
                      copiedConversation
                        ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300'
                        : 'bg-cyan-950/50 hover:bg-cyan-900/70 border-cyan-500/40 text-cyan-300'
                    }`}
                    title="Copy entire conversation history to clipboard"
                  >
                    <span>{copiedConversation ? '✓ Copied' : '📋 Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClearChat}
                    disabled={!canClearThread}
                    className={`px-2 py-0.5 rounded border text-[10px] font-mono font-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                      !canClearThread
                        ? 'bg-slate-900/50 border-slate-800 text-slate-600 cursor-not-allowed'
                        : 'bg-rose-950/50 hover:bg-rose-900/70 border-rose-500/40 text-rose-300 cursor-pointer'
                    }`}
                    title="Clear BASTION conversation history (/clear)"
                  >
                    <span>🗑️ Clear</span>
                  </button>
                </div>
              </div>

              <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-[#0d1117]/90 text-xs font-mono">
                {messages.map((msg, idx) => {
                  const isUser = msg.sender === 'user';
                  const toolCalls = Array.isArray(msg.toolCalls) ? msg.toolCalls : [];
                  const ragCitations = Array.isArray(msg.ragCitations) ? msg.ragCitations : [];
                  const isProofOpen = Boolean(openToolProofs[idx]);

                  const hasStoredTurnMeta =
                    (Array.isArray(msg.followUps) && msg.followUps.length > 0) ||
                    (Array.isArray(msg.gems) && msg.gems.length > 0);
                  const derivedPayload =
                    !isUser && !msg.isRoll && !msg.isStreaming && !hasStoredTurnMeta && msg.text
                      ? parseAndEnrichBastionTurnPayload(msg.text, {
                          role: msg.role || (sessionState?.isArchitect ? 'architect' : 'operator'),
                          prompt: msg.promptText || '',
                        })
                      : null;
                  const resolvedFollowUps = hasStoredTurnMeta
                    ? msg.followUps || []
                    : derivedPayload?.followUps || [];
                  const resolvedGems = hasStoredTurnMeta
                    ? msg.gems || []
                    : derivedPayload?.gems || [];
                  const displayText = derivedPayload
                    ? derivedPayload.cleanText
                    : msg.text || (msg.isStreaming ? '…' : '');

                  const senderLabel = isUser
                    ? sessionState?.isArchitect
                      ? 'ARCHITECT (WE)'
                      : 'YOU (OPERATOR)'
                    : sessionState?.isArchitect
                    ? 'BASTION CO-ARCHITECT'
                    : 'BASTION ADVISOR';

                  return (
                    <div
                      key={msg.id || idx}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <span className="text-[9px] uppercase font-bold text-slate-500 mb-0.5">
                        {senderLabel}
                      </span>
                      <div
                        className={`p-3 rounded-lg max-w-[90%] leading-relaxed ${
                          isUser
                            ? 'whitespace-pre-wrap bg-cyan-950 text-cyan-200 border border-cyan-500/40 rounded-br-none font-sans'
                            : msg.isRoll
                            ? 'whitespace-pre-wrap bg-amber-950/60 text-amber-200 border border-amber-500/60 font-mono shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                            : msg.isHalted
                            ? 'bg-slate-900 text-slate-200 border border-amber-500/60 rounded-bl-none font-sans'
                            : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none font-sans'
                        }`}
                      >
                        {!isUser && (msg.isHalted || msg.isSafetyPause) && (
                          <div className="mb-1.5 flex items-center gap-1.5">
                            {msg.isHalted && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500/60 text-[9px] font-mono font-bold uppercase tracking-wider text-amber-300">
                                ⏸ Archive Halt — Extrapolate Only By Request
                              </span>
                            )}
                            {msg.isSafetyPause && (
                              <span className="px-1.5 py-0.5 rounded bg-rose-950/80 border border-rose-500/60 text-[9px] font-mono font-bold uppercase tracking-wider text-rose-300">
                                [X] Safety Pause Active
                              </span>
                            )}
                          </div>
                        )}
                        {isUser || msg.isRoll ? (
                          <div>{displayText}</div>
                        ) : (
                          <div className="space-y-1.5 text-slate-200 break-words [&_strong]:text-cyan-200 [&_em]:text-slate-300 [&_code]:bg-slate-950 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:font-mono [&_code]:text-[11px] [&_pre]:bg-slate-950 [&_pre]:p-2.5 [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-slate-800 [&_pre]:overflow-x-auto [&_ul]:list-disc [&_ul]:pl-4 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-4 [&_ol]:space-y-1 [&_blockquote]:border-l-2 [&_blockquote]:border-cyan-500/50 [&_blockquote]:pl-2.5 [&_blockquote]:text-slate-300 [&_blockquote]:italic [&_h1]:text-sm [&_h1]:font-bold [&_h1]:text-cyan-300 [&_h2]:text-xs [&_h2]:font-bold [&_h2]:text-cyan-300 [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:text-cyan-200 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-slate-700 [&_th]:px-2 [&_th]:py-1 [&_th]:bg-slate-950 [&_td]:border [&_td]:border-slate-800 [&_td]:px-2 [&_td]:py-1">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                              {displayText}
                            </ReactMarkdown>
                          </div>
                        )}

                        {/* Deterministic Engine Math Proof Pill & Collapsible Drawer */}
                        {!isUser && toolCalls.length > 0 && (
                          <div className="mt-2.5 pt-2 border-t border-slate-800/80 space-y-1.5">
                            <button
                              type="button"
                              onClick={() => toggleToolProof(idx)}
                              className="px-2 py-0.5 rounded bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-500/50 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                            >
                              <span>🧮 Engine Math Verified ({toolCalls.length})</span>
                              <span>{isProofOpen ? '▴' : '▾'}</span>
                            </button>
                            {isProofOpen && (
                              <div className="p-2 rounded bg-slate-950/90 border border-emerald-900/60 font-mono text-[10px] text-emerald-200 overflow-x-auto space-y-1.5">
                                {toolCalls.map((tc, tIdx) => (
                                  <div key={tIdx} className="space-y-0.5">
                                    <div className="font-bold text-emerald-400">
                                      ▸ {tc.name}({JSON.stringify(tc.args || {})})
                                    </div>
                                    <pre className="text-[9.5px] text-slate-300 whitespace-pre-wrap">
                                      {JSON.stringify(tc.result || {}, null, 2)}
                                    </pre>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Omnicortex Canonical Citations */}
                        {!isUser && ragCitations.length > 0 && (
                          <div className="mt-2 pt-1.5 border-t border-slate-800/70 flex flex-wrap items-center gap-1">
                            <span className="text-[9px] text-amber-400/90 font-mono uppercase tracking-wider mr-0.5">
                              📚 Sources:
                            </span>
                            {ragCitations.slice(0, 3).map((cit, cIdx) => (
                              <span
                                key={cit.id || cIdx}
                                className="px-1.5 py-0.5 rounded bg-amber-950/50 border border-amber-700/40 text-[9.5px] font-mono text-amber-200 truncate max-w-[210px]"
                                title={`${cit.title} (${cit.category})`}
                              >
                                {cit.title}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Collapsible Follow-Up Appends + Content Continuation Gems */}
                        {!isUser && !msg.isRoll && !msg.isStreaming && (
                          <BastionFollowUpAndGems
                            followUps={resolvedFollowUps}
                            gems={resolvedGems}
                            isHalted={Boolean(msg.isHalted)}
                            disabled={isChatLoading}
                            onSelectPrompt={handleSelectPromptFromGem}
                          />
                        )}

                        {/* Output Block Actions: Copy & Retry */}
                        {!isUser && !msg.isStreaming && (
                          <div className="mt-2 pt-1.5 border-t border-slate-800/70 flex items-center justify-end gap-1.5 text-[10px] font-mono">
                            <button
                              type="button"
                              onClick={() => handleCopyBlock(msg.text, idx)}
                              className={`px-2 py-0.5 rounded border transition-colors flex items-center gap-1 cursor-pointer ${
                                copiedBlockIdx === idx
                                  ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300'
                                  : 'bg-slate-950/80 hover:bg-slate-800 border-slate-700/70 text-slate-300 hover:text-cyan-300'
                              }`}
                              title="Copy this output block"
                            >
                              <span>{copiedBlockIdx === idx ? '✓ Copied' : '📋 Copy'}</span>
                            </button>
                            {!msg.isGreeting && (
                              <button
                                type="button"
                                disabled={isChatLoading}
                                onClick={() => handleRetryBlock(idx)}
                                className="px-2 py-0.5 rounded bg-slate-950/80 hover:bg-cyan-950/80 border border-slate-700/70 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
                                title="Retry / regenerate this response"
                              >
                                <span>🔄 Retry</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {isChatLoading && (
                  <div className="flex items-center gap-2 text-xs text-cyan-400 italic">
                    <div className="w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                    <span>BASTION is checking the rules...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Box */}
              <form onSubmit={handleSendChat} className="p-3 bg-slate-950 border-t border-slate-800 flex items-end gap-2 shrink-0">
                <textarea
                  ref={chatInputRef}
                  rows={1}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleChatInputKeyDown}
                  placeholder={
                    sessionState?.isArchitect
                      ? 'Ask a rule, price gear, /roll 2d10+6 vs 15, or [X]... (Shift+Enter for newline)'
                      : 'Ask a rule, check your build, /roll 2d10+4 vs 15, or [X]... (Shift+Enter for newline)'
                  }
                  className="flex-1 bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-3 py-2 text-xs text-slate-100 outline-none font-mono resize-none max-h-24"
                />
                <button
                  type="submit"
                  disabled={isChatLoading || !inputVal.trim()}
                  className="px-3.5 py-2 bg-cyan-950 hover:bg-cyan-900 disabled:bg-slate-900 disabled:border-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed border border-cyan-500/60 text-cyan-300 rounded text-xs font-bold uppercase tracking-wider cursor-pointer shrink-0"
                >
                  Send
                </button>
              </form>
            </div>
          )}

          {/* Tab 2: Context-Adaptive Workspace Field Generator & 5-Pillar Persona Synthesizer */}
          {!isGuest && activeTab === 'generator' && (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden text-xs bg-[#0d1117]/80">
              <div className="p-3 pb-2.5 border-b border-slate-800/80 space-y-2.5 shrink-0 bg-[#0d1117]/95">
                {generatorMode !== 'workspace' && (
                  <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-cyan-400 uppercase font-bold tracking-wider block">
                        Active Persona
                      </span>
                      <span className="font-bold text-amber-400 text-xs truncate block max-w-[260px]">
                        {characterData?.['char-name'] ? characterData['char-name'].toUpperCase() : 'UNNAMED PERSONA'}
                      </span>
                    </div>
                    <span className="text-[10px] bg-slate-950 text-slate-300 border border-slate-800 px-2 py-0.5 rounded font-mono">
                      TL-{characterData?.['tech-level'] || 3}
                    </span>
                  </div>
                )}

                {/* Generator Sub-Mode Selector */}
                <div className="flex bg-slate-950 p-1 rounded-lg border border-cyan-900/40 gap-1 shrink-0 overflow-x-auto">
                  {hasWorkspaceGeneratorTarget && (
                    <button
                      type="button"
                      onClick={() => setGeneratorMode('workspace')}
                      className={`flex-1 py-1.5 px-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                        generatorMode === 'workspace'
                          ? 'bg-amber-950 text-amber-300 border border-amber-500/60 shadow-[0_0_8px_rgba(245,158,11,0.25)]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>🗂️ {isFoundryRoute ? 'Foundry Node' : 'Studio Fields'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleOpenInGuidedCreator}
                    className="flex-1 py-1.5 px-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap text-cyan-300 hover:text-white hover:bg-cyan-950/60 border border-cyan-500/30"
                    title="Open the canonical 10-step Guided Persona Creator Wizard"
                  >
                    <span>🧭 Guided Wizard</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGeneratorMode('synthesis')}
                    className={`flex-1 py-1.5 px-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                      generatorMode === 'synthesis'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>⚡ 1-Click Fast</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGeneratorMode('fields')}
                    className={`flex-1 py-1.5 px-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                      generatorMode === 'fields'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>📝 Persona Fields</span>
                  </button>
                </div>
              </div>

              {/* Merged Workspace Selective Field Generator (DBM, Compendium, StoryFoundry) */}
              {generatorMode === 'workspace' && (
                <BastionWorkspaceFieldGenerator
                  mode={isFoundryRoute ? 'foundry' : 'dbm'}
                />
              )}


              {/* Sub-Mode 1: 5 Pillars Fast Auto-Synthesizer */}
              {generatorMode === 'synthesis' && (
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  <div className="bg-slate-900/90 border border-cyan-900/40 p-3 rounded-lg space-y-2">
                    <span className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider block">
                      Canonical Pillars Workflow
                    </span>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      BASTION will evaluate your concept and ground the persona strictly within the game database without fabricating content:
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                      <span className="px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-600/60">1. Archetype</span>
                      <span className="text-slate-500">→</span>
                      <span className="px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-600/60">2. Species</span>
                      <span className="text-slate-500">→</span>
                      <span className="px-1.5 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-600/60">3. Faction</span>
                      <span className="text-slate-500">→</span>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-600/60">4. Origin</span>
                      <span className="text-slate-500">→</span>
                      <span className="px-1.5 py-0.5 rounded bg-sky-950/80 text-sky-300 border border-sky-600/60">5. Occupation</span>
                    </div>
                  </div>

                  {/* Concept Presets */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Concept Presets:</span>
                    <div className="flex flex-wrap gap-1">
                      {[
                        'Covert Operative Sniper',
                        'Master Armorer & Blacksmith',
                        'Syndicate Cyber-Decker',
                        'Alterian Diplomat & Envoy',
                        'Heavy Shock Trooper Vanguard'
                      ].map(preset => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setGenPrompt(preset)}
                          className="px-2 py-0.5 rounded bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 border border-slate-800 text-[10px] transition-colors"
                        >
                          + {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Prompt Textarea */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider">
                      BASTION Persona Concept:
                    </label>
                    <textarea
                      rows={3}
                      value={genPrompt}
                      onChange={(e) => setGenPrompt(e.target.value)}
                      placeholder="Describe persona concept, tactical role, cybernetics, or background..."
                      className="bg-slate-950 border border-slate-700 focus:border-cyan-400 text-slate-100 p-2.5 rounded text-xs outline-none font-sans"
                    />
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    onClick={handleSynthesizePersona}
                    disabled={isGenerating}
                    className="w-full py-2.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/60 text-cyan-300 font-bold uppercase text-xs rounded tracking-widest transition-all shadow-[0_0_12px_rgba(34,211,238,0.3)] disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                        <span>BASTION Synthesizing 5 Pillars...</span>
                      </>
                    ) : (
                      <span>🤖 Synthesize Persona with BASTION</span>
                    )}
                  </button>

                  {/* Synthesized Pillars Result Card */}
                  {synthesizedResult && synthesizedResult.pillars && (
                    <div className="bg-slate-950/90 border border-cyan-500/40 rounded-lg p-3 space-y-3">
                      <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                        <div>
                          <span className="text-[10px] text-cyan-400 uppercase font-bold block">Synthesized Persona</span>
                          <span className="font-bold text-amber-300 text-sm">{synthesizedResult.character['char-name']}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={handleOpenInGuidedCreator}
                            className="px-2.5 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/60 text-cyan-300 rounded text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                          >
                            🧭 Edit in Guided Wizard
                          </button>
                          <button
                            type="button"
                            onClick={handleApplySynthesizedPersona}
                            disabled={isGenerating}
                            className="px-3 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/60 text-emerald-300 rounded text-[11px] font-bold uppercase tracking-wider transition-all shadow-[0_0_8px_rgba(16,185,129,0.3)] cursor-pointer disabled:opacity-50"
                          >
                            ✅ Apply to Folio
                          </button>
                        </div>
                      </div>

                      {/* 5 Pillars Badges */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                        <div className="p-1.5 rounded bg-amber-950/40 border border-amber-600/40 flex items-center justify-between">
                          <span className="text-slate-400 text-[10px]">Archetype:</span>
                          <span className="font-bold text-amber-300">{synthesizedResult.pillars.archetype.name}</span>
                        </div>
                        <div className="p-1.5 rounded bg-cyan-950/40 border border-cyan-600/40 flex items-center justify-between">
                          <span className="text-slate-400 text-[10px]">Species:</span>
                          <span className="font-bold text-cyan-300">{synthesizedResult.pillars.species.name}</span>
                        </div>
                        <div className="p-1.5 rounded bg-purple-950/40 border border-purple-600/40 flex items-center justify-between">
                          <span className="text-slate-400 text-[10px]">Faction:</span>
                          <span className="font-bold text-purple-300 truncate max-w-[150px]">{synthesizedResult.pillars.faction.name}</span>
                        </div>
                        <div className="p-1.5 rounded bg-emerald-950/40 border border-emerald-600/40 flex items-center justify-between">
                          <span className="text-slate-400 text-[10px]">Origin:</span>
                          <span className="font-bold text-emerald-300">{synthesizedResult.pillars.origin.name}</span>
                        </div>
                        <div className="p-1.5 rounded bg-sky-950/40 border border-sky-600/40 flex items-center justify-between col-span-1 sm:col-span-2">
                          <span className="text-slate-400 text-[10px]">Occupation:</span>
                          <span className="font-bold text-sky-300">{synthesizedResult.pillars.occupation.name}</span>
                        </div>
                      </div>

                      {/* Brief Stats Overview */}
                      <div className="text-[10px] text-slate-300 space-y-1 pt-1 border-t border-slate-800/80 font-mono">
                        <div>
                          <span className="text-slate-500 uppercase">Core Stats:</span> STR {synthesizedResult.character['attr-strength']}, AGI {synthesizedResult.character['attr-agility']}, STA {synthesizedResult.character['attr-stamina']}, INT {synthesizedResult.character['attr-intellect']}, WIS {synthesizedResult.character['attr-wisdom']}, CHA {synthesizedResult.character['attr-charisma']}
                        </div>
                        <div>
                          <span className="text-slate-500 uppercase">Skills ({synthesizedResult.allocationsReport.skillsCount}):</span> {synthesizedResult.character.skills.slice(0, 4).map(s => `${s.name} ${s.rank}`).join(', ')}...
                        </div>
                        <div>
                          <span className="text-slate-500 uppercase">Property:</span> {synthesizedResult.character.weapons.map(w => w.name).join(', ')} · {synthesizedResult.character.armor.map(a => a.name).join(', ')}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Sub-Mode 2: Selective Fields */}
              {generatorMode === 'fields' && (
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {/* Overwrite Protection Setting */}
                  <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-200 font-bold uppercase tracking-wider">
                        Overwrite Protection
                      </span>
                      <span className="text-[9px] text-slate-400">
                        {overwriteMode ? 'Will replace existing persona field text' : 'Safely fills blank fields only'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOverwriteMode(!overwriteMode)}
                      className={`px-3 py-1 rounded text-[10px] font-bold uppercase transition-all flex items-center gap-1.5 shrink-0 ${
                        overwriteMode 
                          ? 'bg-amber-950/90 text-amber-300 border border-amber-500/60 shadow-[0_0_8px_rgba(245,158,11,0.3)]' 
                          : 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/60 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                      }`}
                    >
                      <span>{overwriteMode ? '⚡ Overwrite Allowed' : '🛡️ Fill Blank Only'}</span>
                    </button>
                  </div>

                  {/* Field Selection Controls */}
                  <div className="bg-slate-900/90 border border-cyan-900/50 rounded-lg p-3">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5 mb-2 pb-2 border-b border-slate-800">
                      <span className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider">
                        Select Persona Fields to Generate:
                      </span>
                      <div className="flex flex-wrap gap-1.5 text-[9px] font-bold uppercase">
                        <button type="button" onClick={selectAllFields} className="text-cyan-400 hover:text-cyan-300 underline">
                          + All
                        </button>
                        <span className="text-slate-600">|</span>
                        <button type="button" onClick={selectNarrativeOnly} className="text-cyan-400 hover:text-cyan-300 underline">
                          + Narrative
                        </button>
                        <span className="text-slate-600">|</span>
                        <button type="button" onClick={selectBlankOnly} className="text-cyan-400 hover:text-cyan-300 underline">
                          + Blank
                        </button>
                        <span className="text-slate-600">|</span>
                        <button type="button" onClick={clearAllFields} className="text-slate-400 hover:text-slate-200 underline">
                          Clear
                        </button>
                      </div>
                    </div>
                    <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                      {CATEGORIES.map(category => {
                        const catFields = CHARACTER_FIELDS.filter(f => f.category === category);
                        if (catFields.length === 0) return null;
                        return (
                          <div key={category} className="space-y-1">
                            <div className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider bg-slate-950/80 px-2 py-1 rounded border border-cyan-900/40">
                              {category}
                            </div>
                            <div className="grid grid-cols-1 gap-1.5 pl-1">
                              {catFields.map(f => (
                                <label key={f.key} className="flex items-center justify-between cursor-pointer text-slate-200 hover:text-white">
                                  <div className="flex items-center gap-2 min-w-0 pr-2">
                                    <input
                                      type="checkbox"
                                      checked={!!selectedFields[f.key]}
                                      onChange={() => toggleField(f.key)}
                                      className="rounded border-slate-700 bg-slate-950 text-cyan-500 focus:ring-0 shrink-0"
                                    />
                                    <span className="font-semibold text-xs truncate">{f.label}</span>
                                  </div>
                                  {hasFieldContent(f.key) ? (
                                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800/60 font-mono shrink-0">Has Content</span>
                                  ) : (
                                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 font-mono shrink-0">Blank</span>
                                  )}
                                </label>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Prompt Textarea */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider">
                      BASTION Persona Prompt:
                    </label>
                    <textarea
                      rows={3}
                      value={genPrompt}
                      onChange={(e) => setGenPrompt(e.target.value)}
                      placeholder="Describe persona archetype, cybernetics, origin, faction allegiance, or motivation..."
                      className="bg-slate-950 border border-slate-700 focus:border-cyan-400 text-slate-100 p-2.5 rounded text-xs outline-none font-sans"
                    />
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="w-full py-2.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/60 text-cyan-300 font-bold uppercase text-xs rounded tracking-widest transition-all shadow-[0_0_12px_rgba(34,211,238,0.3)] disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                        <span>BASTION Generating Selected Fields...</span>
                      </>
                    ) : (
                      <span>⚡ Generate Selected Fields</span>
                    )}
                  </button>
                </div>
              )}

              {/* Status Message (for non-workspace modes) */}
              {generatorMode !== 'workspace' && genStatus && (
                <div className={`mx-4 mb-3 p-2.5 rounded border text-xs leading-relaxed shrink-0 ${
                  genStatus.error 
                    ? 'bg-red-950/60 border-red-800 text-red-300' 
                    : 'bg-emerald-950/60 border-emerald-800 text-emerald-300'
                }`}>
                  {genStatus.error || genStatus.success}
                </div>
              )}
            </div>
          )}

          {/* Tab 3: BASTION Key Instructions & Canonical Rules Directives */}
          {activeTab === 'directives' && (
            <div className="flex-1 flex flex-col p-4 overflow-y-auto space-y-3.5 text-xs bg-[#0d1117]/80 text-slate-300">
              <div className="bg-slate-900/90 border border-purple-900/50 rounded-lg p-3 space-y-1">
                <span className="text-[10px] text-purple-400 uppercase font-bold tracking-wider block">
                  {sessionState?.isArchitect
                    ? 'BASTION Co-Architect Directives ("We" View)'
                    : 'BASTION Operator Field Directives ("You" View)'}
                </span>
                <p className="text-[11px] text-slate-300">
                  {sessionState?.isArchitect
                    ? 'Modern Minimalist advisor voice, strict archive halt protocol, canonical math axioms, and multi-group session invariants we enforce across Tangent SF RP.'
                    : 'Modern Minimalist advisor voice, strict archive halt protocol, 150 CP creation budgets, EUFT pricing, and 2d10 combat mechanics for your Tangent SF RP persona.'}
                </p>
              </div>

              {/* 0. Operational Persona, Strict Halt & HI-FI INK Protocol */}
              <div className="p-3 bg-slate-950/90 border border-slate-700/80 rounded-lg space-y-1.5">
                <span className="text-[10px] text-slate-200 uppercase font-bold tracking-wider block">
                  Operational Persona, Archive Halt &amp; HI-FI INK Engine
                </span>
                <div className="space-y-1 text-[10px] font-mono text-slate-300">
                  <div>• <strong>Voice Register:</strong> Modern Minimalist — concise, direct, analytical prose with zero filler or artificial terminal roleplay.</div>
                  <div className="text-amber-300">• <strong>Strict Missing-Data Halt:</strong> Always halts and informs {sessionState?.isArchitect ? 'us' : 'you'} when requested lore, items, or parameters are absent from the archive. Extrapolates via Modular Matrices <strong>only when explicitly requested</strong>.</div>
                  <div>• <strong>Turn Cadence:</strong> Pre-generates collapsible <strong>Follow up</strong> appends (hidden until clicked) plus clickable <strong>◆ Continuation Gems</strong> per point.</div>
                  <div>• <strong>HI-FI INK Visual Engine:</strong> Generates lineless graphic novel HI-FI INK visual prompts (6 Form Templates + 13 Polity Styles: 12 Secular Polities + Indigenous Thorn) on visual art requests.</div>
                </div>
              </div>

              {/* 1. The 5 Canonical Pillars Pipeline */}
              <div className="p-3 bg-slate-950/90 border border-cyan-900/60 rounded-lg space-y-1.5">
                <span className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider block">
                  1. Canonical 5-Pillar Architecture
                </span>
                <p className="text-[11px] text-slate-300">
                  {sessionState?.isArchitect
                    ? 'Every Operative persona we validate builds sequentially through the 5 canonical pillars:'
                    : 'Your Operative persona synthesizes sequentially through the 5 canonical pillars:'}
                </p>
                <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                  <span className="px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-600/60">1. Optional Archetype (80 CP)</span>
                  <span className="text-slate-600">→</span>
                  <span className="px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-600/60">2. Species</span>
                  <span className="text-slate-600">→</span>
                  <span className="px-1.5 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-600/60">3. Faction</span>
                  <span className="text-slate-600">→</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-600/60">4. Origin</span>
                  <span className="text-slate-600">→</span>
                  <span className="px-1.5 py-0.5 rounded bg-sky-950/80 text-sky-300 border border-sky-600/60">5. Occupation</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Grants <strong>6 Free Background Traits</strong> (<strong>2 Faction + 2 Origin + 2 Occupation</strong> at 0 CP) and <strong>-1 CP discount</strong> on all Recommended Features (LAW-04) grounded strictly in the Omnicortex database.
                </p>
              </div>

              {/* 2. Budget & Point Buy Economics */}
              <div className="p-3 bg-slate-950/90 border border-amber-900/60 rounded-lg space-y-1.5">
                <span className="text-[10px] text-amber-400 uppercase font-bold tracking-wider block">
                  2. 150 CP Budget, Award Points (AP) &amp; Skills (0–20 + Spec 1–10)
                </span>
                <div className="space-y-1 text-[10px] font-mono">
                  <div>• <strong>150 CP Total Budget:</strong> Optional 80 CP Archetype Chassis + 70 CP Discretionary Pool or 150 CP Free-Build (LAW-58; +up to 10 CP from Personal Hindrances).</div>
                  <div>• <strong>Award Points (AP):</strong> Post-creation advancement currency spent 1-for-1 (<strong>1 AP = 1 CP</strong>; revivification imposes <strong>-5 AP Debt</strong>).</div>
                  <div>• <strong>60 Free Background SP:</strong> 20 Origin SP + 20 Faction SP + 20 Occupation SP.</div>
                  <div>• <strong>Base Skills (Ranks 0–20):</strong> 1 CP/rank; <strong>Creation Cap is Rank 11</strong>.</div>
                  <div>• <strong>Specializations (Ranks 1–10):</strong> Requires Base Skill Rank 6+; costs 1 CP/rank and adds directly to Base Skill to reach effective ranks 21–30.</div>
                  <div>• <strong>Upgrades:</strong> Raw Attributes 5 CP/pt (Creation Cap +4); Extra Traits 1 CP; Features 2 CP (Recommended) / 3 CP (Standard); TL/ML/WS +10 CP/tier.</div>
                </div>
              </div>

              {/* 3. Setting Tiers & EUFT Economatrix Law */}
              <div className="p-3 bg-slate-950/90 border border-purple-900/60 rounded-lg space-y-1.5">
                <span className="text-[10px] text-purple-400 uppercase font-bold tracking-wider block">
                  3. Setting Tiers (TL/ML) &amp; EUFT Economatrix
                </span>
                <p className="text-[11px] text-slate-300">
                  Tech Level (TL 0–5), Meta Level (ML 0–5), and Wealth Score (WS) govern acquisition. Baseline is <strong>TL3 / ML3 (0 CP)</strong>; <strong>Purchase CR = Crafting CR</strong> (auto-acquired if Item CR &le; WS).
                </p>
                <div className="p-2 bg-slate-900 rounded border border-purple-800/50 font-mono text-[10px] text-purple-200 space-y-0.5">
                  <div className="text-amber-300 font-bold">
                    Base<sub>5</sub> = 10 &times; 4<sup>floor(CR / 5)</sup> &times; [1.00, 1.30, 1.75, 2.30, 3.00]<sub>CR mod 5</sub>
                  </div>
                  <div className="text-slate-400 text-[9px]">
                    CR -1 = 0.75&times; (8 Cr) • CR 0 = 10 Cr • CR 15 = 640 Cr • CR 18 = 1,472 Cr • CR 20 = 2,560 Cr • Pristine Materials = 50% • Scrap = 10% (5&times; mass).
                  </div>
                </div>
              </div>

              {/* 4. Role-Scoped Section: Architect Railguards vs Operator Tactical Leverage */}
              {sessionState?.isArchitect ? (
                <div className="p-3 bg-slate-950/90 border border-emerald-900/60 rounded-lg space-y-1.5">
                  <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider block">
                    4. Architect Directives, Railguards &amp; Multi-Group Firewall
                  </span>
                  <div className="space-y-1 text-[11px]">
                    <p className="text-emerald-300">
                      <strong>Positive Directives (+Weight):</strong> Guide our synthesis toward faction doctrine, species biology, and scenario tone.
                    </p>
                    <p className="text-red-300">
                      <strong>Negative Railguards &amp; Epistemic Firewall:</strong> Block TL/ML breaches and keep GM notes (`visibility: architect`) and cross-squad secrets isolated per group.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-slate-950/90 border border-emerald-900/60 rounded-lg space-y-1.5">
                  <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider block">
                    4. Your Karma Pool &amp; Setting Tier Access
                  </span>
                  <div className="space-y-1 text-[11px]">
                    <p className="text-emerald-300">
                      <strong>Karma Spend:</strong> Spend 1 Karma to roll with Advantage (3d10 keep highest 2), force a reroll, or stabilize mortality. Natural 20 restores +1 Karma.
                    </p>
                    <p className="text-amber-300">
                      <strong>TL/ML Compatibility:</strong> Operating gear above your personal TL/ML imposes -2 per tier deficit unless adapted.
                    </p>
                  </div>
                </div>
              )}

              {/* 5. Dual 2d10 Combat & 6-Stage Skill Action Economy */}
              <div className="p-3 bg-slate-950/90 border border-blue-900/60 rounded-lg space-y-1.5">
                <span className="text-[10px] text-blue-400 uppercase font-bold tracking-wider block">
                  5. Dual 2d10 Resolution &amp; Skill Stage Action Economy
                </span>
                <div className="space-y-0.5 text-[10px] font-mono text-slate-300">
                  <div>• <strong>Core Roll:</strong> 2d10 + Attribute + Skill Rank vs. Target CR (Standard CR 15); Defender wins ties.</div>
                  <div>• <strong>Crit / Fumble:</strong> Natural 20 (or Crit Range) grants <strong>+10</strong>, <strong>2&times; base weapon dice</strong>, +1 Karma, and does NOT auto-bypass Vitality or Shield MP per LAW-06; lethal strikes target Health directly, non-lethal hits Vitality first. Natural 2 imposes <strong>flat -10</strong>.</div>
                  <div>• <strong>Degrees:</strong> Every &plusmn;5 above/below Target CR = &plusmn;1 Degree of Success/Failure.</div>
                  <div>• <strong>Action Economy (No AP):</strong> Skill Rank determines attacks/actions per round — Rank 0: Full Round; 1–5: 1 action; 6–10: 2nd at -5; 11–15: 3rd at -10; 16–20: 4th at -15; 21–25: 5th at -20; 26–30: 6th at -25.</div>
                </div>
              </div>

              {/* 6. Shared Custom Directives & Tabletop Safety (Lines, Veils & [X] X-Card) */}
              <div className="p-3 bg-slate-950/90 border border-rose-900/60 rounded-lg space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-rose-300 uppercase font-bold tracking-wider">
                    6. Shared Custom Directives &amp; Tabletop Safety
                  </span>
                  <span className="text-[9px] font-mono text-slate-500">
                    {isGuest ? 'Read-only for guests' : 'Synced across all workspaces'}
                  </span>
                </div>

                {isGuest && (
                  <p className="text-[10px] font-mono text-amber-300/90 bg-amber-950/40 border border-amber-500/30 rounded px-2 py-1">
                    Sign in to save custom directives &amp; safety boundaries across sessions.
                  </p>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-300 block">
                    {sessionState?.isArchitect
                      ? 'Campaign / Co-Architect Custom Directives'
                      : 'Your Custom Advisory Directives'}
                  </label>
                  <textarea
                    rows={2}
                    disabled={isGuest}
                    value={customDirectives || ''}
                    onChange={(e) => setCustomDirectives?.(e.target.value)}
                    placeholder={
                      sessionState?.isArchitect
                        ? 'Optional campaign notes or formatting preferences we want BASTION to honor...'
                        : 'Optional tone or formatting preferences you want BASTION to honor...'
                    }
                    className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-700/80 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/70 disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-rose-300 block">
                      Hard Lines (Never Include)
                    </label>
                    <input
                      type="text"
                      disabled={isGuest}
                      value={safetyBoundaries?.lines || ''}
                      onChange={(e) => setSafetyBoundaries?.({ lines: e.target.value })}
                      placeholder="Comma-separated hard boundaries..."
                      className="w-full px-2 py-1 rounded bg-slate-900 border border-rose-900/60 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-500/70 disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-amber-300 block">
                      Veils (Fade to Black / Off-Screen Only)
                    </label>
                    <input
                      type="text"
                      disabled={isGuest}
                      value={safetyBoundaries?.veils || ''}
                      onChange={(e) => setSafetyBoundaries?.({ veils: e.target.value })}
                      placeholder="Comma-separated veiled topics..."
                      className="w-full px-2 py-1 rounded bg-slate-900 border border-amber-900/60 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/70 disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                <label className={`flex items-center justify-between gap-2 pt-1 text-[10px] font-mono text-slate-300 ${isGuest ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}>
                  <span>
                    Enable <strong>[X]</strong> X-Card Immediate Pause (zero questions asked)
                  </span>
                  <input
                    type="checkbox"
                    disabled={isGuest}
                    checked={safetyBoundaries?.xCardEnabled !== false}
                    onChange={(e) => setSafetyBoundaries?.({ xCardEnabled: e.target.checked })}
                    className="accent-rose-500 cursor-pointer disabled:cursor-not-allowed"
                  />
                </label>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );


  if (isDocked) {
    return (
      <>
        {/* Backdrop Overlay to close on outside click */}
        <div 
          className="fixed top-[var(--header-height,52px)] inset-x-0 bottom-0 z-[90] bg-black/40 backdrop-blur-[2px]" 
          onClick={onClose} 
        />
        <div className="fixed top-[var(--header-height,52px)] bottom-0 right-0 z-[95] w-full md:w-[50vw] md:min-w-[560px] bg-[#0d1117]/95 border-l border-cyan-500/50 shadow-[-10px_0_30px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden font-sans backdrop-blur-md">
          {renderInnerContent()}
        </div>
      </>
    );
  }

  const headerOffset =
    typeof window !== 'undefined' && typeof getComputedStyle !== 'undefined'
      ? Math.ceil(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 64)
      : 64;

  return (
    <>
      <DraggablePanel
        id="bastion-folio-floating-frame"
        baseZIndex={110}
        respectHeaderHeight={true}
        defaultPosition={{
          x: Math.max(10, Math.round((typeof window !== 'undefined' ? window.innerWidth : 1280) * 0.45)),
          y: headerOffset + 12,
        }}
        className={`fixed top-0 left-0 z-[110] flex flex-col bg-[#0d1117]/95 border border-cyan-500/50 rounded-xl shadow-[0_0_25px_rgba(34,211,238,0.25)] backdrop-blur-md overflow-hidden font-sans transition-all duration-150 ${
          isMinimized
            ? 'w-[320px] h-[48px]'
            : 'w-[95vw] md:w-[50vw] md:min-w-[560px] h-[78vh] max-h-[calc(100vh-var(--header-height,52px)-24px)]'
        }`}
      >
        {renderInnerContent()}
      </DraggablePanel>
    </>
  );
};

export default React.memo(BastionDrawer);
