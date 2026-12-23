import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Send, 
  Dices, 
  Shield, 
  User, 
  HelpCircle, 
  Sparkles, 
  BookOpen, 
  ChevronRight, 
  ChevronDown,
  X,
  Heart,
  Activity,
  Lock,
  Radio,
  Zap,
  Check,
  Key,
  Crown
} from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { useFolioIdentity } from '../../context/folio/FolioIdentityContext';
import { useAuth } from '../../context/AuthContext';
import { showToast } from '../../context/ToastContext';
import { AudioService } from '../../services/audioService';
import { rollDice } from '../../services/diceService';
import { TwoD10Icon } from '../UI/TwoD10Icon';
import { PersonaLogService, ACTION_TYPES } from '../../services/personaLogService';
import { 
  getFolioTombstones, 
  isFolioPersonaDeleted, 
  isPersonaEmptyTemplate 
} from '../../utils/personaValidationUtils';

/**
 * @component MessageInput
 * @description Streamlined, clutter-free message composer for tactical chat.
 * Features a single Unified Identity Switcher pill, sleek Quick-Tools popover
 * for dice rolling & RPG shortcuts, and responsive keyboard controls.
 */
export const MessageInput = ({ isCompact = false }) => {
  const { 
    sendMessage, 
    sendDiceRoll,
    speakingMode, 
    setSpeakingMode, 
    selectedPersona, 
    setSelectedPersona,
    squadEnrolledPersona,
    activeChannel,
    activeChannelGroup,
    isCurrentChannelArchitect,
    broadcastToVtt,
    setBroadcastToVtt,
    replyingToMessage,
    setReplyingToMessage,
    notifyTyping,
    activeTypingUsers = [],
    isTeamChannel: checkIsTeam,
    isStandardChannel: checkIsStandard
  } = useChat();
  const { personaRoster, roster, characterData } = useFolioIdentity();
  const { currentUser, userHandle, openAuthModal } = useAuth() || {};

  const isTeam = checkIsTeam 
    ? checkIsTeam(activeChannel) 
    : (activeChannel?.type === 'group' || !!activeChannel?.groupId || (Array.isArray(activeChannel?.characterMembers) && activeChannel.characterMembers.length > 0));
  const isStandard = checkIsStandard 
    ? checkIsStandard(activeChannel) 
    : (activeChannel?.type === 'public' || activeChannel?.id?.startsWith('public_'));

  const [text, setText] = useState('');
  const [isIdentityDropdownOpen, setIsIdentityDropdownOpen] = useState(false);
  const [isDicePopoverOpen, setIsDicePopoverOpen] = useState(false);
  const [isRpgMenuOpen, setIsRpgMenuOpen] = useState(false);
  const [slashSelectedIndex, setSlashSelectedIndex] = useState(0);
  
  // Quick Dice Form State
  const [diceExpr, setDiceExpr] = useState('2d10');
  const [rollAdvantage, setRollAdvantage] = useState('norm'); // 'norm' | 'adv' | 'dis'
  const [rollLabel, setRollLabel] = useState('');

  const inputRef = useRef(null);

  const SLASH_COMMANDS = useMemo(() => {
    const base = [
      { cmd: '/roll 2d10', trigger: '/roll', label: 'Roll 2d10 Check', desc: 'Execute standard Tangent 2d10 tactical check', badge: 'DICE' },
      { cmd: '/roll 2d10+4 ', trigger: '/r', label: 'Roll 2d10 + Modifier', desc: 'Roll 2d10 with modifier and optional check label', badge: 'DICE' },
      { cmd: '/me ', trigger: '/me', label: 'Narrative Action (/me)', desc: 'Perform an In-Character physical action or emote', badge: 'RP' },
      { cmd: '/ooc ', trigger: '/ooc', label: 'Out-of-Character Remark (/ooc)', desc: 'Send an OOC operator note without leaving IC mode', badge: 'OOC' },
      { cmd: '/ic', trigger: '/ic', label: 'Switch to In-Character Mode', desc: `Bind transmitter to Folio Persona (${selectedPersona?.['char-name'] || selectedPersona?.name || 'Persona'})`, badge: 'MODE', instant: true },
      { cmd: '[Hyperdrive] ', trigger: '/codex', label: 'Insert Codex Lore Link', desc: 'Reference an interactive HoloNet Codex entry in chat', badge: 'LORE' }
    ];
    if (isCurrentChannelArchitect) {
      base.splice(5, 0,
        { cmd: '/architect', trigger: '/architect', label: 'Switch to Architect Mode', desc: 'Transmit as Team Creator / Lead Architect', badge: 'GM', instant: true },
        { cmd: '/gm ', trigger: '/gm', label: 'Architect Broadcast (/architect)', desc: 'Send an official Architect ruling or narration', badge: 'ARCH' }
      );
    }
    return base;
  }, [selectedPersona, isCurrentChannelArchitect]);

  const matchingSlashCommands = useMemo(() => {
    if (!text.startsWith('/')) return [];
    const token = text.split(' ')[0].toLowerCase();
    // Only show palette while typing the command token itself (before first space)
    if (text.includes(' ')) return [];
    return SLASH_COMMANDS.filter(c => c.trigger.startsWith(token) || c.cmd.toLowerCase().startsWith(token));
  }, [text, SLASH_COMMANDS]);

  useEffect(() => {
    setSlashSelectedIndex(0);
  }, [matchingSlashCommands.length]);

  const applySlashCommand = (item) => {
    if (!item) return;
    AudioService.playTerminalBeep(1200, 0.02);
    if (item.instant && item.trigger === '/ic') {
      setSpeakingMode('IC');
      setText('');
      inputRef.current?.focus();
      return;
    }
    if (item.instant && item.trigger === '/architect' && isCurrentChannelArchitect) {
      setSpeakingMode('ARCHITECT');
      setText('');
      inputRef.current?.focus();
      return;
    }
    setText(item.cmd);
    inputRef.current?.focus();
  };

  // Collect all available personas from Folio catalog / roster / active characterData
  const allPersonas = useMemo(() => {
    const tombstones = getFolioTombstones();
    const list = [];
    const seen = new Set();
    const source = Array.isArray(personaRoster) && personaRoster.length > 0 
      ? personaRoster 
      : (Array.isArray(roster) && roster.length > 0 ? roster : (characterData ? [characterData] : []));

    source.forEach(p => {
      if (!p) return;
      const pId = p['character-doc-id'] || p.id;
      const pName = p['char-name'] || p.name;
      if (pId && pName && !seen.has(pId) && !isFolioPersonaDeleted(pId, tombstones) && !isPersonaEmptyTemplate(p) && !p.isDeleted) {
        seen.add(pId);
        list.push(p);
      }
    });

    return list;
  }, [personaRoster, roster, characterData]);

  // Set default selectedPersona if not already set
  useEffect(() => {
    if (!selectedPersona && allPersonas.length > 0) {
      setSelectedPersona(allPersonas[0]);
    }
  }, [allPersonas, selectedPersona, setSelectedPersona]);

  const isReadOnlyChannel = activeChannel?.isReadOnly || activeChannel?.type === 'persona_log' || activeChannel?.id?.startsWith('persona_log_');

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!currentUser) {
      AudioService.playTerminalBeep(450, 0.08);
      openAuthModal?.();
      showToast({
        type: 'info',
        title: 'Authentication Required',
        text: 'Sign in with your Google account to transmit transmissions across the HoloNet.'
      });
      return;
    }
    if (!text.trim() || isReadOnlyChannel) return;

    const msgToSend = text.trim();
    if (msgToSend.toLowerCase() === '/ic') {
      setSpeakingMode('IC');
      setText('');
      return;
    }
    if (msgToSend.toLowerCase() === '/ooc') {
      setSpeakingMode('OOC');
      setText('');
      return;
    }
    if ((msgToSend.toLowerCase() === '/architect' || msgToSend.toLowerCase() === '/gm') && isCurrentChannelArchitect) {
      setSpeakingMode('ARCHITECT');
      setText('');
      return;
    }

    setText('');
    try {
      await sendMessage(msgToSend);
    } catch (err) {
      setText(msgToSend);
      showToast({
        type: 'error',
        title: 'Transmission Failed',
        text: err?.message || 'Unable to transmit message.'
      });
    }
  };

  const handleKeyDown = (e) => {
    if (matchingSlashCommands.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSlashSelectedIndex(prev => (prev + 1) % matchingSlashCommands.length);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSlashSelectedIndex(prev => (prev - 1 + matchingSlashCommands.length) % matchingSlashCommands.length);
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        applySlashCommand(matchingSlashCommands[slashSelectedIndex] || matchingSlashCommands[0]);
        return;
      }
      if (e.key === 'Enter' && !e.shiftKey && text.trim() === '/') {
        e.preventDefault();
        applySlashCommand(matchingSlashCommands[slashSelectedIndex] || matchingSlashCommands[0]);
        return;
      }
    }

    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const insertRpgSnippet = (prefix) => {
    AudioService.playTerminalBeep(1150, 0.02);
    setIsRpgMenuOpen(false);
    setText(prev => {
      if (prefix === '[Codex]') return `${prev}[Hyperdrive] `;
      if (prev.startsWith(prefix)) return prev;
      return `${prefix} ${prev}`.trim();
    });
    if (inputRef.current) inputRef.current.focus();
  };

  const handleQuickDiceRoll = async (e) => {
    if (e) e.preventDefault();
    if (!currentUser) {
      AudioService.playTerminalBeep(450, 0.08);
      openAuthModal?.();
      showToast({
        type: 'info',
        title: 'Authentication Required',
        text: 'Sign in with your Google account to transmit tactical dice rolls.'
      });
      return;
    }
    if (!diceExpr.trim()) return;

    try {
      const isAdv = rollAdvantage === 'adv';
      const isDis = rollAdvantage === 'dis';
      const cName = speakingMode === 'ARCHITECT' && isCurrentChannelArchitect
        ? `ARCHITECT (@${userHandle || 'Operator'})`
        : (speakingMode === 'IC' || isTeam) && selectedPersona
        ? (selectedPersona['char-name'] || selectedPersona.name || 'Persona')
        : (userHandle || 'Operator');

      const rollResult = rollDice(diceExpr.trim(), {
        advantage: isAdv,
        disadvantage: isDis,
        characterName: cName,
        label: rollLabel.trim() || 'Tactical Check'
      });

      if (rollLabel.trim()) {
        rollResult.label = rollLabel.trim();
      }

      await sendDiceRoll(rollResult);

      // Auto-log to Persona Telemetry Log if speaking as a persona
      if (speakingMode === 'IC' && selectedPersona) {
        const personaId = selectedPersona['character-doc-id'] || selectedPersona.id;
        const personaName = selectedPersona['char-name'] || selectedPersona.name || 'Persona';
        
        PersonaLogService.logAction({
          personaId,
          personaName,
          actionType: ACTION_TYPES.SKILL_CHECK,
          summary: `${rollResult.label || 'Action Check'}: ${rollResult.total} (${rollResult.expression})${rollResult.isCritSuccess ? ' [CRITICAL +10]' : rollResult.isCritFail ? ' [FUMBLE -10]' : ''}`,
          details: {
            expression: rollResult.expression,
            rolls: rollResult.rolls,
            total: rollResult.total,
            modifier: rollResult.modifier,
            isCritical: rollResult.isCritSuccess,
            isFumble: rollResult.isCritFail,
            isAdvantage: isAdv,
            isDisadvantage: isDis
          },
          actorId: currentUser?.uid || 'anon',
          actorHandle: userHandle || 'Operator'
        }).catch(() => {});
      }

      setIsDicePopoverOpen(false);
      setRollLabel('');
    } catch (err) {
      console.error('Dice parse error:', err);
      showToast({
        type: 'error',
        title: 'Invalid Dice Expression',
        text: 'Format examples: 2d10, 2d10+4, 1d100'
      });
    }
  };

  const activePersonaName = selectedPersona?.['char-name'] || selectedPersona?.name || 'Persona';
  const activePersonaConcept = selectedPersona?.['char-concept'] || selectedPersona?.role || selectedPersona?.['char-occu'] || 'Specialist';
  const activePersonaHP = selectedPersona?.current_health ?? (selectedPersona?.current_hp ?? 30);
  const activePersonaMaxHP = selectedPersona?.health ?? (selectedPersona?.base_hp ?? 30);
  const activePersonaId = selectedPersona?.['character-doc-id'] || selectedPersona?.id;
  const isEnrolledSquadPersona = Boolean(
    isTeam && squadEnrolledPersona && (
      (activePersonaId && (squadEnrolledPersona['character-doc-id'] || squadEnrolledPersona.id) === activePersonaId) ||
      (activePersonaName && (squadEnrolledPersona['char-name'] || squadEnrolledPersona.name || '').toLowerCase() === activePersonaName.toLowerCase())
    )
  );

  return (
    <div className="p-2 sm:p-3 bg-[#0a0e17] border-t border-slate-800 text-slate-200 select-none relative z-10">
      {/* ── Read-Only Frequency Guard Banner ── */}
      {isReadOnlyChannel ? (
        <div className="p-3 rounded-xl bg-slate-950 border border-amber-500/40 text-xs font-mono text-amber-300 flex items-center justify-between gap-3 shadow-inner">
          <div className="flex items-center gap-2">
            <Lock size={15} className="text-amber-400 shrink-0" />
            <div>
              <span className="font-bold block text-amber-200">READ-ONLY PERSONA ACTION STREAM</span>
              <span className="text-[10px] text-slate-400">
                Transmissions are disabled on this frequency. Actions are automatically logged by the Tangent Engine.
              </span>
            </div>
          </div>
          <span className="text-[9px] font-bold bg-amber-500/20 px-2 py-1 rounded border border-amber-500/40 uppercase">
            AUDIT ONLY
          </span>
        </div>
      ) : (
        <>
          {/* ── Contextual Direct Recipient Banner (If Direct Comms) ── */}
          {activeChannel?.type === 'direct' && (
            <div className={`mb-2 px-2.5 py-1 rounded-lg text-xs font-mono flex items-center justify-between border ${
              activeChannel.targetPersona?.name
                ? 'bg-purple-950/30 border-purple-500/30 text-purple-200'
                : 'bg-cyan-950/30 border-cyan-500/30 text-cyan-200'
            }`}>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${activeChannel.targetPersona?.name ? 'bg-purple-400 shadow-[0_0_6px_#c084fc]' : 'bg-cyan-400 shadow-[0_0_6px_#22d3ee]'} animate-soft-badge-glow`} />
                <span className="text-[11px]">
                  {activeChannel.targetPersona?.name ? (
                    <>Whispering to Persona: <strong className="text-purple-300 font-bold">{activeChannel.targetPersona.name}</strong> <span className="text-[10px] text-slate-400">(@{activeChannel.displayName})</span></>
                  ) : (
                    <>Direct Comms with Operator: <strong className="text-cyan-300 font-bold">@{activeChannel.displayName}</strong></>
                  )}
                </span>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-slate-900 border border-slate-700/60 text-slate-400">
                {activeChannel.targetPersona?.name ? '🎭 PERSONA DIRECT' : '👤 OPERATOR DIRECT'}
              </span>
            </div>
          )}

          {/* ── Guest Operator Read-Only Notification Banner ── */}
          {!currentUser && (
            <div className="mb-2 p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/40 flex items-center justify-between gap-3 text-xs font-mono text-amber-200 shadow-sm animate-in fade-in duration-150">
              <div className="flex items-center gap-2 min-w-0">
                <Lock size={14} className="text-amber-400 shrink-0" />
                <div className="min-w-0">
                  <span className="font-bold block text-amber-300 text-[11px] uppercase tracking-wide">
                    OPERATOR UPLINK DISCONNECTED (READ-ONLY)
                  </span>
                  <span className="text-[10px] text-slate-400 block truncate">
                    You are in guest mode. Sign in with Google to transmit on HoloNet frequencies.
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1200, 0.03);
                  openAuthModal?.();
                }}
                className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider shrink-0 transition-all shadow-[0_0_12px_rgba(6,182,212,0.3)] cursor-pointer flex items-center gap-1.5"
              >
                <Key size={12} />
                <span>SIGN IN</span>
              </button>
            </div>
          )}

          {/* ── Live Typing Indicator & Quote-Reply Preview Banner ── */}
          {activeTypingUsers && activeTypingUsers.length > 0 && (
            <div className="flex items-center gap-1.5 mb-1.5 px-2 py-0.5 text-[10px] font-mono text-cyan-400/90 animate-pulse">
              <span className="inline-flex gap-0.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce" />
                <span className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce [animation-delay:150ms]" />
                <span className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce [animation-delay:300ms]" />
              </span>
              <span>
                {activeTypingUsers.map(t => t.personaName || t.handle || t.name || 'Operator').join(', ')}{' '}
                {activeTypingUsers.length === 1 ? 'is transmitting...' : 'are transmitting...'}
              </span>
            </div>
          )}

          {replyingToMessage && (
            <div className="flex items-center justify-between gap-2 mb-2 px-2.5 py-1.5 rounded-lg bg-slate-950/90 border border-cyan-500/40 text-[10px] font-mono text-slate-300">
              <div className="flex items-center gap-1.5 min-w-0 truncate">
                <span className="text-cyan-400 font-bold shrink-0">↩ REPLYING TO {replyingToMessage.senderHandle || replyingToMessage.operatorHandle || 'Operator'}:</span>
                <span className="text-slate-400 italic truncate">&ldquo;{replyingToMessage.text}&rdquo;</span>
              </div>
              <button
                type="button"
                onClick={() => setReplyingToMessage?.(null)}
                className="p-0.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white shrink-0 cursor-pointer"
                title="Cancel reply"
              >
                <X size={12} />
              </button>
            </div>
          )}

          {/* ── Streamlined Composer Top Bar: Unified Identity Switcher & Compact Quick-Tools ── */}
          <div className="flex items-center justify-between gap-2 mb-2 text-xs font-mono">
            {/* Unified Speaking Identity Switcher Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1100, 0.02);
                  setIsIdentityDropdownOpen(prev => !prev);
                  setIsDicePopoverOpen(false);
                  setIsRpgMenuOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-bold text-xs transition-all cursor-pointer shadow-sm ${
                  speakingMode === 'ARCHITECT' && isCurrentChannelArchitect
                    ? 'bg-amber-950/75 hover:bg-amber-900/80 border-amber-500/60 text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                    : speakingMode === 'IC'
                    ? 'bg-purple-950/60 hover:bg-purple-900/70 border-purple-500/50 text-purple-200'
                    : 'bg-slate-950 hover:bg-slate-900 border-slate-700 hover:border-cyan-500/50 text-cyan-300'
                }`}
                title="Click to toggle speaking identity (Operator OOC, In-Character Persona, or Lead Architect)"
              >
                {speakingMode === 'ARCHITECT' && isCurrentChannelArchitect ? (
                  <>
                    <Crown size={13} className="text-amber-400" />
                    <span>ARCHITECT: @{userHandle || 'Operator'}</span>
                    <span className="text-[8.5px] px-1.5 py-0.2 bg-amber-500/25 text-amber-300 border border-amber-500/40 rounded font-bold uppercase ml-0.5">
                      LEAD ARCHITECT
                    </span>
                  </>
                ) : speakingMode === 'IC' ? (
                  <>
                    <Shield size={13} className="text-purple-400" />
                    <span>IC: {activePersonaName}</span>
                    <span className="text-[10px] text-purple-300/80 hidden sm:inline">({activePersonaConcept})</span>
                    <span className="text-[9.5px] px-1 py-0.1 bg-purple-500/20 text-purple-300 rounded ml-0.5">
                      {activePersonaHP}/{activePersonaMaxHP} HP
                    </span>
                    {isTeam && (
                      <span className="text-[8.5px] px-1 py-0.2 bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 rounded font-bold uppercase ml-0.5">
                        {isEnrolledSquadPersona ? '★ TEAM ENROLLED' : 'TEAM PERSONA'}
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <User size={13} className={currentUser ? "text-cyan-400" : "text-amber-400"} />
                    <span>{currentUser ? `OOC: @${userHandle || 'Operator'}` : `GUEST: @${userHandle || 'Operator'}`}</span>
                    <span className={`text-[9.5px] px-1.5 py-0.2 rounded ml-0.5 font-bold ${
                      currentUser
                        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }`}>
                      {currentUser ? (isStandard ? 'STANDARD OPERATOR' : 'OPERATOR') : 'GUEST (READ-ONLY)'}
                    </span>
                  </>
                )}
                <ChevronDown size={12} className="text-slate-400 ml-0.5" />
              </button>

              {/* Identity Picker Popover */}
              {isIdentityDropdownOpen && (
                <div className="absolute left-0 bottom-full mb-1.5 w-80 bg-[#0c111a] border border-slate-700 rounded-xl shadow-2xl p-2.5 space-y-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="pb-1.5 border-b border-slate-800">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <span>SELECT TRANSMITTING IDENTITY</span>
                      <button
                        type="button"
                        onClick={() => setIsIdentityDropdownOpen(false)}
                        className="p-0.5 hover:text-white"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <div className="text-[9.5px] font-mono mt-1">
                      {isTeam ? (
                        <span className="text-emerald-400 font-semibold">
                          🛡️ Team Channel: Auto-bound to enrolled Team Persona
                        </span>
                      ) : isStandard ? (
                        <span className="text-cyan-400 font-semibold">
                          🌐 Standard Channel: Operators (Players) addressed by default
                        </span>
                      ) : (
                        <span className="text-slate-400">
                          Direct Relay: Choose transmission profile
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Option 1: Player (OOC) */}
                  <div
                    onClick={() => {
                      AudioService.playTerminalBeep(1000, 0.02);
                      setSpeakingMode('OOC');
                      setIsIdentityDropdownOpen(false);
                    }}
                    className={`p-2 rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                      speakingMode === 'OOC'
                        ? 'bg-cyan-950/60 border border-cyan-500/50 text-cyan-200'
                        : 'bg-slate-900/60 border border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center text-cyan-400">
                        <User size={12} />
                      </div>
                      <div>
                        <span className="font-bold text-xs block">@{userHandle || 'Operator'}</span>
                        <span className="text-[9.5px] text-slate-400">Operator Out-of-Character</span>
                      </div>
                    </div>
                    {speakingMode === 'OOC' && <Check size={14} className="text-cyan-400" />}
                  </div>

                  {/* Option 1B: ARCHITECT - Available to Team/Channel Creator */}
                  {isCurrentChannelArchitect && (
                    <div
                      onClick={() => {
                        AudioService.playTerminalBeep(1350, 0.025);
                        setSpeakingMode('ARCHITECT');
                        setIsIdentityDropdownOpen(false);
                      }}
                      className={`p-2 rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                        speakingMode === 'ARCHITECT'
                          ? 'bg-amber-950/70 border border-amber-500/60 text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.18)]'
                          : 'bg-slate-900/60 border border-amber-500/30 text-amber-200/90 hover:bg-amber-950/40'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-6 h-6 rounded bg-amber-950/90 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                          <Crown size={12} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-xs text-amber-300">ARCHITECT</span>
                            <span className="text-[8px] px-1 py-0.1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold uppercase shrink-0">
                              LEAD ARCHITECT
                            </span>
                          </div>
                          <span className="text-[9.5px] text-slate-400 block truncate">
                            Lead Architect (@{userHandle || 'Operator'})
                          </span>
                        </div>
                      </div>
                      {speakingMode === 'ARCHITECT' && <Check size={14} className="text-amber-400 shrink-0" />}
                    </div>
                  )}

                  {/* Option 2: Folio Personas (IC) */}
                  <div className="pt-1 space-y-1">
                    <span className="text-[9.5px] font-bold text-purple-400 uppercase tracking-wider block px-1">
                      FOLIO PERSONAS ({allPersonas.length})
                    </span>

                    {allPersonas.length === 0 ? (
                      <div className="p-2 text-center text-[10px] text-slate-500 italic">
                        No character sheets saved in Folio.
                      </div>
                    ) : (
                      <div className="max-h-40 overflow-y-auto space-y-1 pr-0.5 no-scrollbar">
                        {allPersonas.map((p) => {
                          const pId = p['character-doc-id'] || p.id;
                          const pName = p['char-name'] || p.name || 'Persona';
                          const pRole = p['char-concept'] || p.role || p['char-occu'] || 'Agent';
                          const isSelected = speakingMode === 'IC' && (selectedPersona?.['character-doc-id'] || selectedPersona?.id) === pId;
                          const isSquadEnrolledThis = isTeam && squadEnrolledPersona && (
                            (squadEnrolledPersona['character-doc-id'] || squadEnrolledPersona.id) === pId ||
                            (squadEnrolledPersona['char-name'] || squadEnrolledPersona.name || '').toLowerCase() === pName.toLowerCase()
                          );

                          return (
                            <div
                              key={pId}
                              onClick={() => {
                                AudioService.playTerminalBeep(1150, 0.02);
                                setSelectedPersona(p);
                                setSpeakingMode('IC');
                                setIsIdentityDropdownOpen(false);
                              }}
                              className={`p-1.5 px-2 rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-purple-950/60 border border-purple-500/50 text-purple-200'
                                  : 'bg-slate-900/40 border border-slate-800/80 text-slate-300 hover:bg-purple-950/30'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="text-xs">🎭</span>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1">
                                    <span className="font-bold text-[11px] block truncate">{pName}</span>
                                    {isSquadEnrolledThis && (
                                      <span className="text-[8px] px-1 py-0.1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold shrink-0">
                                        ★ TEAM
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-[9px] text-slate-400 block truncate">{pRole}</span>
                                </div>
                              </div>
                              {isSelected && <Check size={13} className="text-purple-400 shrink-0" />}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Quick-Tools: Dice Roller, RPG Snippets, VTT Sync */}
            <div className="flex items-center gap-1.5">
              {/* Broadcast to VTT Toggle */}
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1200, 0.02);
                  setBroadcastToVtt(prev => !prev);
                }}
                className={`p-1.5 px-2 rounded-lg border font-bold text-[10.5px] flex items-center gap-1 transition-all cursor-pointer ${
                  broadcastToVtt
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 shadow-[0_0_8px_rgba(245,158,11,0.2)]'
                    : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
                }`}
                title="Toggle VTT Stage Sync for dice rolls"
              >
                <Radio size={11} className={broadcastToVtt ? 'animate-soft-back-glow text-amber-400' : ''} />
                <span className="hidden sm:inline">VTT</span>
              </button>

              {/* RPG Actions Quick Menu Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    AudioService.playTerminalBeep(1100, 0.02);
                    setIsRpgMenuOpen(prev => !prev);
                    setIsDicePopoverOpen(false);
                    setIsIdentityDropdownOpen(false);
                  }}
                  className="p-1.5 px-2 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-bold text-[10.5px] flex items-center gap-1 transition-colors cursor-pointer"
                  title="RPG Formatting (/me, /ooc, /architect, [Codex])"
                >
                  <Sparkles size={12} className="text-purple-400" />
                  <span className="hidden sm:inline">RPG</span>
                </button>

                {isRpgMenuOpen && (
                  <div className="absolute right-0 bottom-full mb-1.5 w-48 bg-[#0c111a] border border-slate-700 rounded-xl shadow-2xl p-1.5 space-y-1 z-50 animate-in fade-in duration-100 text-xs">
                    {isCurrentChannelArchitect && (
                      <button
                        type="button"
                        onClick={() => insertRpgSnippet('/architect')}
                        className="w-full text-left p-1.5 rounded-lg hover:bg-amber-950 text-amber-300 font-bold flex items-center justify-between cursor-pointer"
                      >
                        <span>/architect [Ruling]</span>
                        <span className="text-[9px] text-amber-400/80">Architect</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => insertRpgSnippet('/me')}
                      className="w-full text-left p-1.5 rounded-lg hover:bg-purple-950 text-purple-200 font-bold flex items-center justify-between cursor-pointer"
                    >
                      <span>/me [Action]</span>
                      <span className="text-[9px] text-slate-500">Narrative</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => insertRpgSnippet('/ooc')}
                      className="w-full text-left p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 font-bold flex items-center justify-between cursor-pointer"
                    >
                      <span>/ooc [Remark]</span>
                      <span className="text-[9px] text-slate-500">Out of char</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => insertRpgSnippet('[Codex]')}
                      className="w-full text-left p-1.5 rounded-lg hover:bg-cyan-950 text-cyan-200 font-bold flex items-center justify-between cursor-pointer"
                    >
                      <span>[Lore Link]</span>
                      <span className="text-[9px] text-slate-500">Codex</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Tactical Dice Roller Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    AudioService.playTerminalBeep(1200, 0.02);
                    setIsDicePopoverOpen(prev => !prev);
                    setIsRpgMenuOpen(false);
                    setIsIdentityDropdownOpen(false);
                  }}
                  className={`p-1.5 px-2.5 rounded-lg border font-bold text-[11px] flex items-center gap-1.5 transition-all cursor-pointer ${
                    isDicePopoverOpen
                      ? 'bg-rose-500/25 text-rose-200 border-rose-500 shadow-sm'
                      : 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-500/40 text-rose-300'
                  }`}
                  title="Launch Tactical Dice Roller"
                >
                  <TwoD10Icon size={13} />
                  <span>ROLL</span>
                </button>

                {/* Sleek Dice Roller Inline Popover */}
                {isDicePopoverOpen && (
                  <form 
                    onSubmit={handleQuickDiceRoll} 
                    className="absolute right-0 bottom-full mb-1.5 w-80 bg-[#0d121c] border border-rose-500/50 rounded-xl shadow-2xl p-3 space-y-2.5 z-50 animate-in fade-in duration-150 text-xs font-mono"
                  >
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-800 text-rose-400 font-bold">
                      <div className="flex items-center gap-1.5">
                        <Dices size={14} />
                        <span>TACTICAL DICE ROLLER</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsDicePopoverOpen(false)}
                        className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white"
                      >
                        <X size={12} />
                      </button>
                    </div>

                    {/* Quick Presets */}
                    <div className="flex flex-wrap items-center gap-1">
                      {['2d10', '2d10+2', '2d10+4', '1d10', '1d100'].map(preset => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDiceExpr(preset)}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors cursor-pointer ${
                            diceExpr === preset 
                              ? 'bg-rose-500/25 text-rose-300 border-rose-500/60' 
                              : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>

                    {/* Expression and Label */}
                    <div className="space-y-1.5">
                      <div>
                        <span className="text-[10px] text-slate-400 block mb-0.5">DICE FORMULA:</span>
                        <input
                          type="text"
                          value={diceExpr}
                          onChange={(e) => setDiceExpr(e.target.value)}
                          placeholder="e.g. 2d10+4, 1d100"
                          className="w-full px-2 py-1.5 bg-slate-950 border border-slate-700 focus:border-rose-400 rounded text-xs text-rose-200 outline-none"
                        />
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 block mb-0.5">CHECK LABEL (OPTIONAL):</span>
                        <input
                          type="text"
                          value={rollLabel}
                          onChange={(e) => setRollLabel(e.target.value)}
                          placeholder="e.g. Plasma Carbine, Stealth Check"
                          className="w-full px-2 py-1.5 bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded text-xs text-cyan-200 outline-none"
                        />
                      </div>
                    </div>

                    {/* Mode: Norm, Adv, Dis */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-1 text-[10px]">
                        <button
                          type="button"
                          onClick={() => setRollAdvantage('norm')}
                          className={`px-2 py-0.8 rounded font-bold border cursor-pointer ${
                            rollAdvantage === 'norm' ? 'bg-slate-800 text-slate-200 border-slate-600' : 'bg-slate-950 text-slate-500 border-slate-900'
                          }`}
                        >
                          NORM
                        </button>
                        <button
                          type="button"
                          onClick={() => setRollAdvantage('adv')}
                          className={`px-2 py-0.8 rounded font-bold border cursor-pointer ${
                            rollAdvantage === 'adv' ? 'bg-emerald-500/25 text-emerald-300 border-emerald-500/60' : 'bg-slate-950 text-slate-500 border-slate-900'
                          }`}
                        >
                          ADV
                        </button>
                        <button
                          type="button"
                          onClick={() => setRollAdvantage('dis')}
                          className={`px-2 py-0.8 rounded font-bold border cursor-pointer ${
                            rollAdvantage === 'dis' ? 'bg-rose-500/25 text-rose-300 border-rose-500/60' : 'bg-slate-950 text-slate-500 border-slate-900'
                          }`}
                        >
                          DIS
                        </button>
                      </div>

                      <button
                        type="submit"
                        className="px-3 py-1 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-black font-bold rounded-lg text-xs transition-all shadow-md cursor-pointer"
                      >
                        EXECUTE
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* ── Main Message Transmission Bar ── */}
          <form onSubmit={handleSend} className="relative flex items-center">
            {/* Interactive / Slash Command Autocomplete Palette */}
            {matchingSlashCommands.length > 0 && (
              <div className="absolute left-0 right-0 bottom-full mb-2 bg-[#0b111c]/98 border border-cyan-500/40 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.85)] p-1.5 z-50 font-mono text-xs animate-in fade-in duration-100">
                <div className="px-2 py-1 flex items-center justify-between text-[9.5px] text-slate-400 border-b border-slate-800/80 mb-1">
                  <span className="font-bold text-cyan-400 uppercase tracking-wider">TACTICAL SLASH COMMANDS</span>
                  <span>↑↓ Navigate • Tab Autocomplete</span>
                </div>
                <div className="space-y-0.5 max-h-48 overflow-y-auto no-scrollbar">
                  {matchingSlashCommands.map((item, idx) => {
                    const isSelected = idx === slashSelectedIndex;
                    return (
                      <button
                        key={item.trigger}
                        type="button"
                        onClick={() => applySlashCommand(item)}
                        onMouseEnter={() => setSlashSelectedIndex(idx)}
                        className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-cyan-950/80 border border-cyan-500/50 text-white'
                            : 'hover:bg-slate-900 text-slate-300 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-bold text-cyan-300 shrink-0">{item.trigger}</span>
                          <span className="text-[10.5px] text-slate-400 truncate">{item.desc}</span>
                        </div>
                        <span className="px-1.5 py-0.2 rounded bg-slate-900 border border-slate-700 text-[9px] font-bold text-slate-300 shrink-0">
                          {item.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <input
              ref={inputRef}
              type="text"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (e.target.value.trim()) notifyTyping?.();
              }}
              onKeyDown={handleKeyDown}
              onClick={() => {
                if (!currentUser) openAuthModal?.();
              }}
              placeholder={
                !currentUser
                  ? `[GUEST READ-ONLY] Click or sign in to transmit into ${activeChannel?.displayName || 'frequency'}...`
                  : speakingMode === 'ARCHITECT' && isCurrentChannelArchitect
                    ? `[ARCHITECT] Transmit Architect directive or narration into ${activeChannel?.displayName || 'frequency'}...`
                    : isTeam && speakingMode !== 'OOC'
                      ? `[TEAM FREQ] Transmit as persona ${activePersonaName} into ${activeChannel?.displayName || 'frequency'}...`
                      : isStandard && speakingMode !== 'IC'
                        ? `[STANDARD RELAY] Transmit as operator @${userHandle || 'Operator'} into ${activeChannel?.displayName || 'frequency'}...`
                        : speakingMode === 'IC'
                          ? `Transmit as persona ${activePersonaName} into ${activeChannel?.displayName || 'frequency'}...`
                          : `Transmit as operator @${userHandle || 'Operator'} into ${activeChannel?.displayName || 'frequency'}...`
              }
              className={`w-full pl-3.5 pr-12 py-2.5 bg-slate-950 border rounded-xl text-xs sm:text-sm font-mono placeholder-slate-500 focus:outline-none transition-all shadow-inner ${
                !currentUser
                  ? 'border-amber-500/30 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 text-amber-100 placeholder-amber-400/50'
                  : speakingMode === 'ARCHITECT' && isCurrentChannelArchitect
                    ? 'border-amber-500/60 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 text-amber-100'
                    : speakingMode === 'IC'
                      ? 'border-purple-500/50 focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 text-purple-100'
                      : 'border-slate-800 focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 text-slate-100'
              }`}
            />

            <button
              type="submit"
              disabled={currentUser ? !text.trim() : false}
              onClick={(e) => {
                if (!currentUser) {
                  e.preventDefault();
                  AudioService.playTerminalBeep(450, 0.08);
                  openAuthModal?.();
                }
              }}
              className={`absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                !currentUser
                  ? 'bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                  : text.trim()
                    ? speakingMode === 'ARCHITECT' && isCurrentChannelArchitect
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-[0_0_12px_rgba(245,158,11,0.35)]'
                      : speakingMode === 'IC'
                        ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                        : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                    : 'bg-slate-900 text-slate-600 cursor-not-allowed'
              }`}
              title={!currentUser ? "Sign In to Transmit" : "Send Transmission (Enter)"}
            >
              {!currentUser ? <Key size={13} /> : <Send size={14} />}
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default MessageInput;
