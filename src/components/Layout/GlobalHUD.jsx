import React, { useState, useEffect, useLayoutEffect, useRef, Suspense } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  Compass, 
  Dices, 
  Volume2, 
  VolumeX, 
  Settings, 
  Key,
  MessageSquare,
  Radio,
  BookOpen,
  HelpCircle,
  Users,
  Database,
  Tv2,
  Hammer,
  Shield,
  Layers,
  X,
  Command,
  Sparkles
} from 'lucide-react';
import { useAdeStore } from '../../pages/Foundry/store/adeStore';
import { useAuth } from '../../context/AuthContext';
import { useChatTelemetry } from '../../context/ChatContext';
import { useDBMSync, loadCompendiumCatalog } from '../../context/DBMContext';
import { useFolioIdentity } from '../../context/folio/FolioIdentityContext';
import { useFolioStats } from '../../context/folio/FolioStatsContext';
import { useFolioVitals } from '../../context/folio/FolioVitalsContext';
import { useFolioSyncStatus } from '../../context/folio/FolioSyncStatusContext';
import { useGroup } from '../../context/GroupContext';
import { useDice } from '../../context/DiceContext';
import { useAudio } from '../../context/AudioContext';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmContext';
import { AudioService } from '../../services/audioService';
import { getEffectiveUserHandle } from '../../utils/personaValidationUtils';
import { lazyWithRetry } from '../../utils/lazyWithRetry';
import { TwoD10Icon } from '../UI/TwoD10Icon';
import { BastionStarburstIcon } from '../UI/BastionStarburstIcon';
import { FolioFilesMenu } from '../Folio/FolioFilesMenu';

const UserSettingsModal = lazyWithRetry(() => import('../UserSettingsModal').then(m => ({ default: m.UserSettingsModal || m.default })));
const ComprehensiveUserGuideModal = lazyWithRetry(() => import('../UI/ComprehensiveUserGuideModal').then(m => ({ default: m.ComprehensiveUserGuideModal || m.default })));
const GameGroupModal = lazyWithRetry(() => import('../Squads/SquadModal').then(m => ({ default: m.GameGroupModal || m.SquadModal || m.default })));

const formatSavedTime = (val) => {
  if (!val) return '';
  try {
    if (val instanceof Date && !isNaN(val.getTime())) {
      return val.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    if (typeof val === 'string') {
      if (/^\d{1,2}:\d{2}(:\d{2})?(\s?[AP]M)?$/i.test(val.trim())) {
        return val.trim();
      }
      const parsed = new Date(val);
      if (!isNaN(parsed.getTime())) {
        return parsed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      return val;
    }
    if (typeof val === 'number') {
      const parsed = new Date(val);
      if (!isNaN(parsed.getTime())) {
        return parsed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }
    if (val && typeof val.toDate === 'function') {
      const parsed = val.toDate();
      if (parsed instanceof Date && !isNaN(parsed.getTime())) {
        return parsed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }
  } catch {
    // Return empty string safely on failure
  }
  return '';
};

export const GlobalHUD = ({ onToggleDiceDock, isDiceDockOpen, onToggleBastion, isBastionOpen, onToggleCommsDock, isCommsDockOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const confirm = useConfirm();
  const { currentUser, userHandle, openAuthModal, confirmLogout, isAdmin } = useAuth();
  const { totalUnreadCount, toggleCommsDock } = useChatTelemetry();
  const { handleImportMasterJSON } = useDBMSync() || {};
  const folioIdentity = useFolioIdentity() || {};
  const folioStats = useFolioStats() || {};
  const folioVitals = useFolioVitals() || {};
  const folio = {
    personaRoster: folioIdentity.personaRoster,
    roster: folioIdentity.personaRoster,
    activeTab: folioIdentity.activeTab,
    setActiveTab: folioIdentity.setActiveTab,
    isCharacterSelected: folioIdentity.isCharacterSelected,
    viewMode: folioIdentity.viewMode,
    setViewMode: folioIdentity.setViewMode,
    characterData: folioIdentity.characterData,
    isLocked: folioIdentity.isLocked,
    isPlayerOverride: folioIdentity.isPlayerOverride,
    allowPlayerOverride: folioIdentity.allowPlayerOverride,
    lockPersona: folioIdentity.lockPersona,
    unlockPersona: folioIdentity.unlockPersona,
    clonePersonaVariant: folioIdentity.clonePersonaVariant,
    handleSaveLocal: folioIdentity.handleSaveLocal,
    handleExportAsStoryElement: folioIdentity.handleExportAsStoryElement,
    togglePersonaNetworkEngaged: folioIdentity.togglePersonaNetworkEngaged,
    computeSpentCP: folioStats.computeSpentCP,
    isInActiveGame: folioVitals.isInActiveGame
  };
  const { cloudSaveStatus, lastSavedTime } = useFolioSyncStatus();
  const { pendingInvites = [] } = useGroup() || {};
  const { isDiceOpen, toggleDiceRoller } = useDice() || {};

  const isDBM = location.pathname.startsWith('/dbm');
  const isCompendium = location.pathname.startsWith('/compendium') || location.pathname.startsWith('/rules');
  const isCodex = location.pathname.startsWith('/codex');
  const isCortex = isDBM || isCodex;
  const isSpectator =
    location.pathname.startsWith('/spectator') ||
    location.pathname.startsWith('/foundry/view/') ||
    location.pathname.startsWith('/foundry/spectator/');
  const isFolio = location.pathname.startsWith('/folio') || location.pathname.startsWith('/roster');
  const isFoundry = location.pathname.startsWith('/foundry') || 
                    location.pathname.startsWith('/story-foundry') || 
                    location.pathname.startsWith('/live-studio') || 
                    location.pathname.startsWith('/ade-stage') || 
                    location.pathname.startsWith('/vtt-ops') || 
                    location.pathname.startsWith('/campaign-builder') || 
                    location.pathname.startsWith('/stage') || 
                    location.pathname.startsWith('/ade') ||
                    location.pathname === '/vtt';
  const isComms = location.pathname.startsWith('/comms') || location.pathname.startsWith('/chat');
  const isTeams = location.pathname.startsWith('/teams') || location.pathname.startsWith('/groups') || location.pathname.startsWith('/squads');
  const isNetwork = location.pathname.startsWith('/network') || isComms || isTeams;
  const isDiceActive = isDiceDockOpen !== undefined ? isDiceDockOpen : !!isDiceOpen;

  const heroCount = Array.isArray(folio?.personaRoster) && folio.personaRoster.length > 0 
    ? folio.personaRoster.length 
    : (Array.isArray(folio?.roster) ? folio.roster.length : 0);
  const networkBadge = totalUnreadCount > 0 ? `${totalUnreadCount}` : (pendingInvites.length > 0 ? `${pendingInvites.length}!` : null);
  const hasNetworkPulse = totalUnreadCount > 0 || pendingInvites.length > 0;

  const handleToggleDice = () => {
    AudioService.playTerminalBeep(1150, 0.02);
    if (onToggleDiceDock) {
      onToggleDiceDock();
    } else if (toggleDiceRoller) {
      toggleDiceRoller();
    } else {
      window.dispatchEvent(new CustomEvent('toggle-dice-dock'));
    }
  };

  const handleToggleBastion = () => {
    AudioService.playTerminalBeep(1100, 0.02);
    if (onToggleBastion) {
      onToggleBastion();
    } else {
      window.dispatchEvent(new CustomEvent('toggle-bastion-drawer'));
    }
  };
  
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsInitialTab, setSettingsInitialTab] = useState('identity');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [guideInitialTab, setGuideInitialTab] = useState('hub');
  const { isMuted: isAudioMuted, toggleMute: toggleAudio } = useAudio();
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const dbmFileInputRef = useRef(null);

  // Global custom event listeners for Team Management & Settings
  useEffect(() => {
    const handleOpenTeamModal = () => setIsTeamModalOpen(true);
    const handleOpenSettingsModal = (e) => {
      const tab = e?.detail?.tab || 'identity';
      setSettingsInitialTab(tab);
      setIsSettingsOpen(true);
    };

    window.addEventListener('open-team-management', handleOpenTeamModal);
    window.addEventListener('open-squad-modal', handleOpenTeamModal);
    window.addEventListener('open-settings', handleOpenSettingsModal);
    return () => {
      window.removeEventListener('open-team-management', handleOpenTeamModal);
      window.removeEventListener('open-squad-modal', handleOpenTeamModal);
      window.removeEventListener('open-settings', handleOpenSettingsModal);
    };
  }, []);

  // Close mobile nav drawer when route changes
  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [location.pathname]);

  const getRouteGuideTab = () => {
    const path = location.pathname;
    if (path.startsWith('/network')) {
      const search = new URLSearchParams(location.search);
      const view = search.get('view');
      return (view === 'teams' || view === 'squads') ? 'squads' : 'comms';
    }
    if (path.startsWith('/teams') || path.startsWith('/groups') || path.startsWith('/squads')) return 'squads';
    if (path.startsWith('/comms') || path.startsWith('/chat')) return 'comms';
    if (path.startsWith('/folio') || path.startsWith('/roster')) return 'folio';
    if (path.startsWith('/dbm')) return 'dbm';
    if (path.startsWith('/codex')) return 'codex';
    if (path.includes('/map-maker') || path.includes('/vtt') || path.startsWith('/vtt-ops') || path.includes('/spectator')) return 'maps';
    if (path.includes('/aime') || path.includes('/elements')) return 'aime';
    if (path.startsWith('/foundry') || path.startsWith('/story-foundry') || path.startsWith('/campaign-builder')) return 'story';
    return 'hub';
  };

  const handleOpenGuide = (tabOverride) => {
    AudioService.playTerminalBeep(1200, 0.03);
    setGuideInitialTab(tabOverride || getRouteGuideTab());
    setIsGuideOpen(true);
  };

  useEffect(() => {
    const handleCustomOpenGuide = (e) => {
      const targetTab = e?.detail?.tab || getRouteGuideTab();
      handleOpenGuide(targetTab);
    };
    window.addEventListener('open-user-guide', handleCustomOpenGuide);
    return () => window.removeEventListener('open-user-guide', handleCustomOpenGuide);
  }, [location.pathname]);

  // Global Studio Navigation Hotkeys (Alt+H, Alt+F, Alt+C, Alt+S, Alt+X, Alt+A, Alt+M, Alt+G) & Mobile Nav Escape
  useEffect(() => {
    const handleGlobalNavHotkeys = (e) => {
      if (e.key === 'Escape' && isMobileNavOpen) {
        setIsMobileNavOpen(false);
        return;
      }

      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;

      const key = e.key?.toLowerCase();
      const code = e.code;

      if (key === 'h' || code === 'KeyH') {
        e.preventDefault();
        AudioService.playTerminalBeep(1150, 0.02);
        navigate('/');
      } else if (key === 'f' || code === 'KeyF') {
        e.preventDefault();
        AudioService.playTerminalBeep(1150, 0.02);
        navigate('/folio');
      } else if (key === 'c' || code === 'KeyC') {
        e.preventDefault();
        AudioService.playTerminalBeep(1150, 0.02);
        navigate('/compendium');
      } else if (key === 's' || code === 'KeyS') {
        e.preventDefault();
        AudioService.playTerminalBeep(1150, 0.02);
        navigate('/foundry/story');
      } else if (key === 'x' || code === 'KeyX') {
        e.preventDefault();
        AudioService.playTerminalBeep(1150, 0.02);
        navigate('/dbm');
      } else if (key === 'a' || code === 'KeyA') {
        e.preventDefault();
        AudioService.playTerminalBeep(1150, 0.02);
        if (location.pathname.startsWith('/foundry')) {
          window.dispatchEvent(new CustomEvent('toggle-aime-copilot'));
        } else {
          navigate('/foundry?view=scenarios&tab=brainstorm');
        }
      } else if (key === 'm' || code === 'KeyM') {
        e.preventDefault();
        AudioService.playTerminalBeep(1150, 0.02);
        navigate('/foundry?view=map');
      } else if (key === 'g' || code === 'KeyG') {
        e.preventDefault();
        handleOpenGuide();
      }
    };

    window.addEventListener('keydown', handleGlobalNavHotkeys);
    return () => window.removeEventListener('keydown', handleGlobalNavHotkeys);
  }, [navigate, isMobileNavOpen, location.pathname]);

  const triggerMasterImport = () => {
    if (!isAdmin) {
      toast({ 
        type: 'warning', 
        title: 'ACCESS RESTRICTED', 
        text: 'Administrator or Architect access required to import Master Database backups.' 
      });
      return;
    }
    if (dbmFileInputRef.current) {
      dbmFileInputRef.current.click();
    }
  };

  const handleClearDbmCache = async () => {
    const ok = await confirm({
      title: 'Reset Omnicortex Cache & Local Overrides',
      message: 'This clears local Omnicortex custom overrides, deletion tombstones, legacy cache keys, and reloads canonical seed data. Continue?',
      danger: true,
      confirmLabel: 'Reset Cache'
    });
    if (ok) {
      try {
        localStorage.removeItem('omnicortex_custom_entries_v1');
        localStorage.removeItem('omnicortex_deleted_entries');
        localStorage.removeItem('tangent_dbm_cache');
      } catch {}
      try {
        const { StorageService } = await import('../../services/storageService');
        await StorageService?.removeItem?.('omnicortex_custom_entries_v1');
        await StorageService?.removeItem?.('omnicortex_deleted_entries');
      } catch {}
      try {
        const { getOpfsWorkerManager } = await import('../../services/opfsWorkerManager.ts');
        getOpfsWorkerManager()?.terminate?.();
      } catch {}
      window.location.reload();
    }
  };

  const displayIdentity = userHandle ? `@${userHandle}` : (currentUser ? `@${getEffectiveUserHandle(currentUser)}` : 'OPERATOR');
  const headerRef = useRef(null);
  const lastHeaderHeightRef = useRef(0);
  const searchParams = new URLSearchParams(location.search);
  const tabParam = searchParams.get('tab');
  const isFolioCatalog = isFolio && (
    folio?.activeTab === 'catalog' ||
    !folio?.isCharacterSelected ||
    tabParam === 'catalog'
  );
  const isFolioOpened = isFolio && !isFolioCatalog;
  const hasDynamicTabs = isFolioOpened || isFoundry;

  useLayoutEffect(() => {
    if (isSpectator) {
      lastHeaderHeightRef.current = 0;
      document.documentElement.style.setProperty('--header-height', '0px');
      return undefined;
    }
    let isMounted = true;
    const updateHeaderHeight = () => {
      if (!isMounted) return;
      if (headerRef.current) {
        const height = Math.ceil(
          headerRef.current.getBoundingClientRect().height || headerRef.current.offsetHeight
        );
        if (height > 0 && height !== lastHeaderHeightRef.current) {
          lastHeaderHeightRef.current = height;
          document.documentElement.style.setProperty('--header-height', `${height}px`);
        }
      }
    };

    updateHeaderHeight();

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (isMounted) updateHeaderHeight();
      }).catch(() => {});
    }

    let ro;
    if (typeof ResizeObserver !== 'undefined' && headerRef.current) {
      ro = new ResizeObserver(() => updateHeaderHeight());
      ro.observe(headerRef.current);
    }

    window.addEventListener('resize', updateHeaderHeight);
    return () => {
      isMounted = false;
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, [isSpectator]);

  const renderDynamicTabs = () => {
    if (isFolioOpened) {
      return (
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {/* Tactical Mode Switcher */}
          <div className="inline-flex rounded-lg bg-slate-950/90 p-0.5 border border-slate-800 shrink-0 shadow-inner">
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                folio.setViewMode?.('builder');
              }}
              className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 active:scale-95 ${
                folio.viewMode === 'builder'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Switch to Persona Folio Builder Mode"
            >
              <span>🛠️</span>
              <span>Build</span>
            </button>
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                folio.setViewMode?.('play');
              }}
              className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 active:scale-95 ${
                (folio.viewMode === 'play' || folio.viewMode === 'preview')
                  ? 'bg-amber-950 text-amber-300 border border-amber-500/60 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Switch to Live Tactical Folio (VTT)"
            >
              <span>⚔️</span>
              <span>Tactical</span>
            </button>
          </div>

          {/* Starting CP Budget Indicator */}
          {folio?.characterData && (() => {
            const startingCP = parseInt(folio.characterData['starting-cp'] || 150, 10);
            const spentCP = typeof folio.computeSpentCP === 'function' ? folio.computeSpentCP() : 0;
            const isOver = spentCP > startingCP;
            return (
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1100, 0.02);
                  window.dispatchEvent(new CustomEvent('open-folio-economy'));
                }}
                className={`px-2 sm:px-2.5 py-1 rounded-lg border text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all shadow-sm active:scale-95 ${
                  isOver
                    ? 'bg-red-950/80 hover:bg-red-900 border-red-500/80 text-red-200 animate-pulse'
                    : 'bg-[#12161f] hover:bg-[#181d28] border-cyan-500/40 hover:border-cyan-400 text-slate-300'
                }`}
                title={`Persona CP Budget: ${spentCP}/${startingCP} CP spent. Click to modify starting budget or inspect economy breakdown.`}
              >
                <span className="text-[10px] text-slate-500 hidden md:inline">CP:</span>
                <span className={isOver ? 'text-red-300 font-extrabold' : 'text-cyan-300 font-bold'}>
                  {spentCP}/{startingCP}
                </span>
                <span className="text-[10px] text-cyan-400/80">⚙️</span>
              </button>
            );
          })()}

          <FolioFilesMenu
            characterData={folio.characterData}
            cloudSaveStatus={cloudSaveStatus}
            isLocked={folio.isLocked}
            isPlayerOverride={folio.isPlayerOverride}
            isInActiveGame={folio.isInActiveGame}
            allowPlayerOverride={folio.allowPlayerOverride}
            lockPersona={folio.lockPersona}
            unlockPersona={folio.unlockPersona}
            clonePersonaVariant={folio.clonePersonaVariant}
            handleSaveLocal={folio.handleSaveLocal}
            handleExportAsStoryElement={folio.handleExportAsStoryElement}
            togglePersonaNetworkEngaged={folio.togglePersonaNetworkEngaged}
            handleOpenGuide={handleOpenGuide}
            confirm={confirm}
            isReadOnly={Boolean(folio.isReadOnly || !currentUser)}
            isGuest={!currentUser}
          />
        </div>
      );
    }

    if (isFoundry) {
      return (
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {/* AIME Narrative Co-Pilot Button (Only accessed from ADE section) */}
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1400, 0.03);
              const nextOpen = !useAdeStore.getState().modals?.floatingAime;
              useAdeStore.getState().setModal('floatingAime', nextOpen);
              if (nextOpen) {
                window.dispatchEvent(new CustomEvent('close-bastion-drawer'));
              }
            }}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-xl bg-amber-950/40 hover:bg-amber-950/80 border border-amber-500/50 hover:border-amber-400 text-amber-300 hover:text-amber-100 text-xs font-mono font-bold tracking-wider transition-all cursor-pointer shadow-[0_0_10px_rgba(245,158,11,0.2)] active:scale-95 shrink-0"
            title="Launch AIME Narrative Co-Pilot AI Assistant"
          >
            <Sparkles size={13} className="text-amber-400 animate-pulse shrink-0" />
            <span className="font-bold">AIME</span>
          </button>
        </div>
      );
    }

    return null;
  };

  if (isSpectator) {
    return null;
  }

  return (
    <>
      <header 
        ref={headerRef}
        className="w-full bg-[#12161f]/95 backdrop-blur-md border-b border-cyan-500/30 px-2 sm:px-4 pt-1.5 sm:pt-2 pb-1.5 sm:pb-2 flex flex-col z-[100] select-none shrink-0 font-sans shadow-md relative transition-all duration-150"
      >
        {/* Top Row: Brand, Primary Navigation Suite & User Settings */}
        <div className="w-full flex items-center justify-between gap-2">
          {/* Left Section: Brand Logo & Title */}
          <div className="flex items-center shrink-0">
            <NavLink 
              to="/" 
              aria-current={location.pathname === '/' ? 'page' : undefined}
              className="flex items-center gap-1.5 sm:gap-2 uppercase text-[#22d3ee] tangent-title-pulse select-none hover:opacity-90 transition-opacity shrink-0 mr-1 sm:mr-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              title="Return to Operations Hub"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.03);
                window.dispatchEvent(new CustomEvent('open-welcome-briefing'));
              }}
            >
              <span className="text-2xl sm:text-3xl xl:text-[2.4rem] 2xl:text-[3rem] font-black leading-none tracking-tight">
                TANGENT
              </span>
              <div className="hidden 2xl:flex flex-col justify-center self-stretch py-[1px] text-[9.5px] xl:text-[10.5px] font-bold uppercase tracking-wider leading-tight">
                <span className="whitespace-nowrap leading-none text-cyan-300">Science-Fantasy</span>
                <span className="whitespace-nowrap leading-none text-cyan-400/80">Role Playing Engine</span>
              </div>
            </NavLink>
          </div>

          {/* Center Section: Dynamic Module Controls (Folio Build/Tactical & CP, or ADE Project/AIME) */}
          <div className="hidden sm:flex flex-1 items-center justify-center min-w-0 overflow-hidden">
            {hasDynamicTabs && (
              <div className="w-full flex items-center justify-center animate-in fade-in duration-150">
                {renderDynamicTabs()}
              </div>
            )}
          </div>

          {/* Right Section: Roll Dice Gem Button, BASTION AI Gem Button & Settings Button with User ID */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
            {/* Prominent Roll DICE Gem Button */}
            <button
              type="button"
              onClick={handleToggleDice}
              aria-pressed={Boolean(isDiceActive)}
              className={`min-h-[28px] flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border text-xs font-mono font-bold transition-all cursor-pointer shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 ${
                isDiceActive
                  ? 'bg-rose-500/25 text-rose-200 border-rose-400 shadow-[0_0_14px_rgba(244,63,94,0.45)]'
                  : 'bg-[#12161f] hover:bg-[#181d28] text-rose-300 hover:text-rose-200 border-rose-500/60 hover:border-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.2)]'
              }`}
              title="Toggle Holographic Dice Tray (Alt+D)"
              aria-label="Toggle Holographic Dice Tray (Roll)"
            >
              <TwoD10Icon
                size={16}
                className={`transition-transform group-hover:scale-110 shrink-0 ${
                  isDiceActive ? 'text-rose-200' : 'text-rose-400 group-hover:text-rose-300'
                }`}
              />
              <span className="tracking-wider">Roll</span>
            </button>

            {/* Prominent BASTION AI Assistant Gem Button */}
            <button
              type="button"
              onClick={handleToggleBastion}
              aria-pressed={Boolean(isBastionOpen)}
              className={`min-h-[28px] flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border text-xs font-mono font-bold transition-all cursor-pointer shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                isBastionOpen
                  ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.45)]'
                  : 'bg-[#12161f] hover:bg-[#181d28] text-cyan-300 hover:text-cyan-200 border-cyan-500/60 hover:border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
              }`}
              title="Toggle BASTION AI Assistant (Alt+B)"
              aria-label="Toggle BASTION AI Assistant"
            >
              <BastionStarburstIcon
                size={15}
                className={`transition-transform group-hover:scale-110 shrink-0 ${
                  isBastionOpen ? 'text-cyan-200' : 'text-cyan-400 group-hover:text-cyan-300'
                }`}
              />
              <span className="tracking-wider uppercase">BASTION</span>
            </button>

            <button
              type="button"
              aria-label={`Operator Settings (${displayIdentity})`}
              onClick={() => {
                AudioService.playTerminalBeep(1000, 0.02);
                setSettingsInitialTab('identity');
                setIsSettingsOpen(true);
              }}
              className="min-h-[28px] flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-[#12161f] hover:bg-[#181d28] border border-cyan-500/50 hover:border-cyan-400 text-slate-200 text-xs font-mono transition-colors cursor-pointer group shadow-[0_0_10px_rgba(34,211,238,0.15)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              title={
                currentUser
                  ? (cloudSaveStatus === 'saving'
                      ? 'Cloud Sync: Saving to Cloud...'
                      : cloudSaveStatus === 'saved'
                      ? (formatSavedTime(lastSavedTime) ? `Cloud Synced at ${formatSavedTime(lastSavedTime)}` : 'Cloud Synced')
                      : cloudSaveStatus === 'error'
                      ? 'Cloud Sync Failed (Click for Settings)'
                      : 'Local Storage Mode (Click for Settings)')
                  : 'Application Settings'
              }
            >
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full shrink-0 ${
                  cloudSaveStatus === 'saving'
                    ? 'bg-amber-400 animate-ping'
                    : cloudSaveStatus === 'saved'
                    ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]'
                    : cloudSaveStatus === 'error'
                    ? 'bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)] animate-pulse'
                    : currentUser ? 'bg-cyan-400' : 'bg-slate-500'
                }`}
              />
              <span className="sr-only">
                {currentUser
                  ? (cloudSaveStatus === 'saving'
                      ? 'Status: Saving to Cloud'
                      : cloudSaveStatus === 'saved'
                      ? 'Status: Cloud Synced'
                      : cloudSaveStatus === 'error'
                      ? 'Status: Cloud Sync Error'
                      : 'Status: Online')
                  : 'Status: Offline Local Mode'}
              </span>
              <span className="max-w-[85px] xs:max-w-[115px] sm:max-w-[150px] truncate text-cyan-300 font-bold group-hover:text-cyan-200">
                {displayIdentity}
              </span>
              <Settings size={14} className="text-slate-400 group-hover:text-cyan-300 transition-colors shrink-0" />
            </button>

            {/* Mobile Navigation Drawer Toggle */}
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1000, 0.02);
                setIsMobileNavOpen(true);
              }}
              className="sm:hidden p-1.5 rounded-lg bg-[#12161f] hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer"
              title="Open System Matrix Menu"
              aria-label="Open System Matrix Menu"
            >
              <Compass size={16} />
            </button>
          </div>
        </div>

        {/* Mobile Sub-Row: Dynamic tabs on mobile screens (< sm) */}
        {hasDynamicTabs && (
          <div className="sm:hidden w-full flex items-center justify-center pt-1.5 pb-0.5 border-t border-cyan-500/20 mt-1 animate-in fade-in duration-150">
            {renderDynamicTabs()}
          </div>
        )}
      </header>

      {/* ── Slide-Out Mobile Navigation Drawer ── */}
      {isMobileNavOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[150] transition-opacity duration-300 md:hidden"
          onClick={() => setIsMobileNavOpen(false)}
        >
          <div
            className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[340px] bg-[#0c1018]/98 border-r border-cyan-500/40 p-4 flex flex-col justify-between shadow-[0_0_50px_rgba(0,0,0,0.95)] overflow-y-auto animate-slide-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-4">
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300">
                    <Compass size={18} />
                  </div>
                  <div>
                    <h2 className="text-xs font-mono font-bold tracking-wider text-slate-100 uppercase">SYSTEM MATRIX</h2>
                    <span className="text-[10px] font-mono text-cyan-400">Navigation Hub</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => { AudioService.playTerminalBeep(900, 0.02); setIsMobileNavOpen(false); }}
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Close Menu"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Navigation Sections */}
              <div className="space-y-3 font-mono text-xs">
                {/* Core Navigation Rail Modules */}
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block px-1">Modules</span>
                  
                  {/* HUB */}
                  <button
                    type="button"
                    onClick={() => { navigate('/'); setIsMobileNavOpen(false); }}
                    className={`w-full p-2.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                      location.pathname === '/' ? 'bg-cyan-950/60 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300">
                      <Compass size={16} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-xs">OPERATIONS HUB</div>
                      <div className="text-[10px] text-slate-400">System Command & Quick Launch</div>
                    </div>
                  </button>

                  {/* FOLIO */}
                  <button
                    type="button"
                    onClick={() => {
                      if (folio?.activeTab === 'catalog') {
                        folio.setActiveTab?.('identity');
                      }
                      navigate('/folio');
                      setIsMobileNavOpen(false);
                    }}
                    className={`w-full p-2.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                      isFolio ? 'bg-cyan-950/60 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300">
                      <Users size={16} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-xs">FOLIO</div>
                      <div className="text-[10px] text-slate-400">Persona Roster & Folios</div>
                    </div>
                  </button>

                  {/* RULES */}
                  <button
                    type="button"
                    onClick={() => { navigate('/compendium'); setIsMobileNavOpen(false); }}
                    className={`w-full p-2.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                      isCompendium ? 'bg-sky-950/60 border-sky-400 text-sky-200 shadow-[0_0_15px_rgba(56,189,248,0.3)]' : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <div className="p-1.5 rounded-lg bg-sky-500/20 text-sky-300">
                      <BookOpen size={16} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-xs">RULES</div>
                      <div className="text-[10px] text-slate-400">Compendium & BASTION Rules Wiki</div>
                    </div>
                  </button>

                  {/* CORTEX */}
                  <button
                    type="button"
                    onClick={() => { navigate('/dbm'); setIsMobileNavOpen(false); }}
                    className={`w-full p-2.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                      isDBM || isCodex ? 'bg-amber-950/60 border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300">
                      <Database size={16} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-xs">CORTEX</div>
                      <div className="text-[10px] text-slate-400">Omnicortex Catalogs & Rules Codex Forge</div>
                    </div>
                  </button>

                  {/* NETWORK */}
                  <button
                    type="button"
                    onClick={() => { navigate('/network'); setIsMobileNavOpen(false); }}
                    className={`w-full p-2.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                      isNetwork ? 'bg-emerald-950/60 border-emerald-400 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300">
                      <Radio size={16} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-xs flex items-center gap-2">
                        <span>NETWORK</span>
                        {(totalUnreadCount > 0 || (pendingInvites && pendingInvites.length > 0)) && (
                          <span className="px-1.5 py-0.2 rounded bg-amber-500 text-black font-extrabold text-[9px] animate-pulse">
                            {totalUnreadCount > 0 ? `${totalUnreadCount} MSG` : `${pendingInvites.length} INV`}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400">Tactical Teams, CommLink & Operator Relay</div>
                    </div>
                  </button>

                  {/* ADE */}
                  <button
                    type="button"
                    onClick={() => { navigate('/foundry'); setIsMobileNavOpen(false); }}
                    className={`w-full p-2.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                      isFoundry ? 'bg-purple-950/60 border-purple-400 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-300">
                      <Layers size={16} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-xs">ADE</div>
                      <div className="text-[10px] text-slate-400">Story Weaver, Elements & Campaign Studio</div>
                    </div>
                  </button>
                </div>

                {/* Quick Tools */}
                <div className="space-y-1 pt-2 border-t border-slate-800/80">
                  <span className="text-[9px] uppercase tracking-widest text-amber-400 font-bold block px-1">Quick Tools</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileNavOpen(false);
                        if (onToggleDiceDock) onToggleDiceDock();
                        else window.dispatchEvent(new CustomEvent('toggle-dice-dock'));
                      }}
                      className="p-2 bg-slate-900/60 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/40 rounded-lg text-left transition-colors cursor-pointer"
                    >
                      <div className="font-bold text-[11px] text-slate-200 flex items-center gap-1.5">
                        <Dices size={13} className="text-rose-400" /> Dice Tray
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileNavOpen(false);
                        if (onToggleCommsDock) onToggleCommsDock();
                        else toggleCommsDock();
                      }}
                      className="p-2 bg-slate-900/60 hover:bg-amber-950/40 border border-slate-800 hover:border-amber-500/40 rounded-lg text-left transition-colors cursor-pointer"
                    >
                      <div className="font-bold text-[11px] text-slate-200 flex items-center gap-1.5">
                        <Radio size={13} className="text-amber-400" /> Comms Dock
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileNavOpen(false);
                        setIsTeamModalOpen(true);
                      }}
                      className="p-2 bg-slate-900/60 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-500/40 rounded-lg text-left transition-colors cursor-pointer"
                    >
                      <div className="font-bold text-[11px] text-slate-200 flex items-center gap-1.5">
                        <Users size={13} className="text-emerald-400" /> Teams
                      </div>
                    </button>
                  </div>
                </div>

                {/* 4. Global System Utilities */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => { handleOpenGuide(); setIsMobileNavOpen(false); }}
                      className="flex-1 p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-400 text-xs text-slate-300 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <HelpCircle size={14} className="text-cyan-400" />
                      <span>User Manual</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleAudio}
                      className={`p-2 rounded-lg border text-xs flex items-center justify-center transition-colors cursor-pointer ${
                        isAudioMuted ? 'bg-slate-900 text-slate-500 border-slate-800' : 'bg-cyan-950/60 text-cyan-300 border-cyan-500/50'
                      }`}
                      title={isAudioMuted ? 'Unmute Audio SFX' : 'Mute Audio SFX'}
                    >
                      {isAudioMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer Account Area */}
            <div className="pt-3 mt-4 border-t border-slate-800 text-xs font-mono flex items-center justify-between">
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => { setIsSettingsOpen(true); setIsMobileNavOpen(false); }}
                  className="flex items-center justify-between w-full p-2 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 truncate">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        cloudSaveStatus === 'saved' ? 'bg-emerald-400' : 'bg-cyan-400'
                      }`}
                    />
                    <span className="truncate font-bold">{displayIdentity}</span>
                  </div>
                  <Settings size={14} className="text-slate-400 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => { openAuthModal(); setIsMobileNavOpen(false); }}
                  className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Key size={14} /> Login
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global Settings Modal */}
      {isSettingsOpen && (
        <Suspense fallback={null}>
          <UserSettingsModal
            isOpen={isSettingsOpen}
            initialTab={settingsInitialTab}
            onClose={() => {
              setIsSettingsOpen(false);
              setSettingsInitialTab('identity');
            }}
          />
        </Suspense>
      )}

      {/* Comprehensive System User Guide Modal */}
      {isGuideOpen && (
        <Suspense fallback={null}>
          <ComprehensiveUserGuideModal
            isOpen={isGuideOpen}
            onClose={() => setIsGuideOpen(false)}
            initialTab={guideInitialTab}
          />
        </Suspense>
      )}

      {/* Global Team Management Modal */}
      {isTeamModalOpen && (
        <Suspense fallback={null}>
          <GameGroupModal
            isOpen={isTeamModalOpen}
            onClose={() => setIsTeamModalOpen(false)}
            initialTab="roster"
          />
        </Suspense>
      )}

      <input
        type="file"
        ref={dbmFileInputRef}
        onChange={handleImportMasterJSON}
        accept=".json"
        className="hidden"
      />
    </>
  );
};

export default GlobalHUD;
