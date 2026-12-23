import React, { useState, useMemo } from 'react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useDBMCatalog } from '../../../context/DBMContext';
import { useGroup } from '../../../context/GroupContext';
import { showToast } from '../../../context/ToastContext';
import { AudioService } from '../../../services/audioService';
import DraggablePanel from '../panels/DraggablePanel';
import { Users, User, Shield, Sparkles, Plus, ExternalLink } from 'lucide-react';
import { GameGroupModal } from '../../Squads/SquadModal';
import { extractHeroStats } from '../../../schemas/sharedSchemas';
import { convertMcmToFolioPersona, buildVttUnitFromPersona, sendMcmToFolioRoster } from '../../../utils/personaBridge';
import { TacticalPlayModal } from '../../Folio/modals/TacticalPlayModal';

export const FolioHeroTokenDrawer = ({
  showDrawer,
  setShowDrawer,
  onSummonToken
}) => {
  const { personaRoster = [] } = useFolioIdentity() || {};
  const roster = personaRoster;
  const { dbData } = useDBMCatalog() || { dbData: {} };
  const { groups, activeGroup, selectGroup } = useGroup();
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('ALL'); // 'ALL' | 'FOLIO' | 'MCM'
  const [activeTab, setActiveTab] = useState('heroes'); // 'heroes' | 'teams'
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [tacticalModalHero, setTacticalModalHero] = useState(null);

  const folioHeroes = roster || personaRoster || [];
  const mcmUnits = useMemo(() => {
    const rawMcm = Array.isArray(dbData?.modular_characters) ? dbData.modular_characters : [];
    return rawMcm.map((m) => ({
      ...convertMcmToFolioPersona(m, { lockForVtt: true, createCopy: false }),
      _unitSource: 'MCM'
    }));
  }, [dbData?.modular_characters]);

  const combinedUnits = useMemo(() => {
    const seen = new Set();
    const list = [];
    folioHeroes.forEach((h) => {
      const id = String(h['character-doc-id'] || h.id || h['char-name']);
      seen.add(id);
      list.push({
        ...h,
        _unitSource: h.is_mcm_persona ? 'MCM' : 'FOLIO'
      });
    });
    mcmUnits.forEach((m) => {
      const id = String(m['character-doc-id'] || m.id || m['char-name']);
      if (seen.has(id)) return;
      seen.add(id);
      list.push(m);
    });
    return list;
  }, [folioHeroes, mcmUnits]);

  if (!showDrawer) return null;

  const heroes = combinedUnits;
  const filteredHeroes = heroes.filter(hero => {
    if (sourceFilter !== 'ALL' && hero._unitSource !== sourceFilter) return false;
    const name = hero['char-name'] || hero.name || '';
    const concept = hero['char-concept'] || hero.concept || '';
    const species = hero['char-species'] || hero.species || '';
    const query = searchQuery.toLowerCase();
    return name.toLowerCase().includes(query) ||
      (typeof concept === 'string' && concept.toLowerCase().includes(query)) ||
      (typeof species === 'string' && species.toLowerCase().includes(query));
  });

  const handleDragStart = (e, hero) => {
    const isReady = Boolean(hero.is_locked || hero.is_ready_for_vtt || hero.folio_phase === 'locked' || hero._unitSource === 'MCM');
    if (!isReady) {
      e.preventDefault();
      showToast({ type: 'warning', text: `Operator "${hero['char-name'] || 'Hero'}" is in Development Phase. Lock & Set the Persona in Folio (/folio) before VTT deployment.` });
      return;
    }
    const stats = extractHeroStats(hero);
    const vttUnit = buildVttUnitFromPersona(hero, { uniqueInstance: true });
    const tokenPayload = {
      type: 'folio_hero_token',
      ...stats,
      ...vttUnit
    };

    e.dataTransfer.setData('application/json', JSON.stringify(tokenPayload));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleSpawnClick = (hero) => {
    const isReady = Boolean(hero.is_locked || hero.is_ready_for_vtt || hero.folio_phase === 'locked' || hero._unitSource === 'MCM');
    if (!isReady) {
      showToast({ type: 'warning', text: `Operator "${hero['char-name'] || 'Hero'}" is in Development Phase. Lock & Set the Persona in Folio (/folio) before VTT deployment.` });
      return;
    }
    if (onSummonToken) {
      AudioService.playTerminalBeep(1100, 0.05);
      const stats = extractHeroStats(hero);
      const vttUnit = buildVttUnitFromPersona(hero, { uniqueInstance: true });
      onSummonToken({
        ...stats,
        ...vttUnit,
        heroId: vttUnit.id
      });
    }
  };

  // 1-Click Batch Spawn Entire Team
  const handleDeployTeam = (team) => {
    if (!onSummonToken) return;
    AudioService.playTerminalBeep(1250, 0.08);

    const members = Object.values(team.memberDetails || {});
    if (members.length === 0) {
      // Spawn at least team leader
      onSummonToken({
        heroId: `team_${team.id}_lead`,
        name: `${team.name} Lead`,
        haloColor: team.themeColor || '#22d3ee',
        maxHealth: 35,
        currentHealth: 35,
        maxVitality: 35,
        currentVitality: 35,
        defense: 12,
        actionPoints: 3,
        toughness: 2
      });
      return;
    }

    members.forEach((m, idx) => {
      setTimeout(() => {
        const matchedHero = heroes.find(h =>
          (m.characterId && (h['character-doc-id'] === m.characterId || h.id === m.characterId)) ||
          (m.characterName && (h['char-name'] || h.name || '').toLowerCase() === m.characterName.toLowerCase())
        );
        if (matchedHero) {
          const stats = extractHeroStats(matchedHero);
          onSummonToken({
            ...stats,
            haloColor: team.themeColor || stats.haloColor || '#22d3ee'
          });
          return;
        }
        onSummonToken({
          heroId: m.uid || `sq_mem_${idx}`,
          name: m.characterName || m.displayName || `Operator ${idx + 1}`,
          avatarUrl: m.photoURL || null,
          haloColor: team.themeColor || '#22d3ee',
          maxHealth: 30,
          currentHealth: 30,
          maxVitality: 30,
          currentVitality: 30,
          defense: 12,
          actionPoints: 3,
          toughness: 1
        });
      }, idx * 100);
    });
  };

  const handleOpenGroupBuilder = (groupId) => {
    AudioService.playTerminalBeep(1200, 0.03);
    if (groupId) selectGroup(groupId);
    setSelectedTeamId(groupId);
    setIsTeamModalOpen(true);
  };

  return (
    <>
      <DraggablePanel
        id="folio_hero_drawer"
        className="absolute top-4 right-4 z-30 w-80 bg-[#161b22]/95 backdrop-blur-md border border-[#22d3ee]/60 rounded-lg shadow-[0_0_20px_rgba(34,211,238,0.25)] p-3 flex flex-col gap-2 font-sans select-none"
      >
        {/* Drawer Header */}
        <div className="drag-handle cursor-grab active:cursor-grabbing flex justify-between items-center pb-1.5 border-b border-[#0D5C63]/60">
          <div className="flex items-center gap-1.5">
            <span className="text-sm">📜</span>
            <h3 className="font-bold text-xs uppercase tracking-wider text-[#22d3ee] drop-shadow-[0_0_6px_rgba(34,211,238,0.4)]">
              Tactical Units &amp; Teams
            </h3>
          </div>
          <button
            onClick={() => setShowDrawer(false)}
            className="text-slate-400 hover:text-red-400 text-sm font-bold leading-none px-1"
            title="Close Drawer"
          >
            ×
          </button>
        </div>

        {/* Tab Switcher: Individual Heroes vs Teams */}
        <div className="grid grid-cols-2 gap-1 p-0.5 bg-[#0d1117] rounded border border-slate-800 text-[10px] font-mono font-bold">
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(900, 0.03);
              setActiveTab('heroes');
            }}
            className={`py-1 rounded flex items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'heroes'
                ? 'bg-cyan-600 text-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <User size={11} /> Individual ({filteredHeroes.length})
          </button>
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(900, 0.03);
              setActiveTab('teams');
            }}
            className={`py-1 rounded flex items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'teams'
                ? 'bg-emerald-600 text-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users size={11} /> Teams ({groups.length})
          </button>
        </div>

        {/* TAB 1: Individual Heroes & MCM Units */}
        {activeTab === 'heroes' && (
          <div className="space-y-1.5">
            <div className="text-[10px] text-slate-400 flex items-center justify-between">
              <div className="flex items-center gap-1">
                {['ALL', 'FOLIO', 'MCM'].map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSourceFilter(src)}
                    className={`px-1.5 py-0.5 rounded font-mono text-[9px] font-bold uppercase cursor-pointer border ${
                      sourceFilter === src
                        ? 'bg-cyan-950 border-cyan-400 text-cyan-200'
                        : 'bg-[#0d1117] border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {src}
                  </button>
                ))}
              </div>
              <span className="font-mono text-cyan-300 font-bold">{filteredHeroes.length} Units</span>
            </div>

            {heroes.length > 3 && (
              <input
                type="text"
                placeholder="Filter Folio & MCM units..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#0d1117] border border-[#0D5C63]/60 text-white px-2 py-1 rounded text-xs outline-none focus:border-[#22d3ee] w-full"
              />
            )}

            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-0.5">
              {heroes.length === 0 ? (
                <div className="text-[11px] text-slate-400 italic text-center py-4 bg-[#0d1117]/60 rounded border border-dashed border-slate-800">
                  No units saved in Persona Folio or MCM.<br />
                  <a href="/folio" className="text-cyan-400 underline font-bold mt-1 inline-block hover:text-cyan-300">
                    Create a Persona in Folio →
                  </a>
                </div>
              ) : filteredHeroes.length === 0 ? (
                <div className="text-[11px] text-slate-400 italic text-center py-3">
                  No units match "{searchQuery}"
                </div>
              ) : (
                filteredHeroes.map((hero) => {
                  const stats = extractHeroStats(hero);
                  const avatar = hero.tokenUrl || hero.media?.token?.url || hero.avatarUrl || hero.imageUrl || hero.avatar || hero.media?.portrait?.url;
                  const isReady = Boolean(hero.is_locked || hero.is_ready_for_vtt || hero.folio_phase === 'locked' || hero._unitSource === 'MCM');

                  return (
                    <div
                      key={stats.heroId}
                      draggable={isReady}
                      onDragStart={(e) => handleDragStart(e, hero)}
                      className={`p-2 rounded-lg border transition-all flex items-center justify-between group shadow-sm ${
                        isReady
                          ? 'bg-[#0d1117]/85 hover:bg-cyan-950/60 border-slate-800 hover:border-cyan-500/60 cursor-grab active:cursor-grabbing'
                          : 'bg-[#121620]/60 border-amber-900/40 opacity-80 cursor-not-allowed'
                      }`}
                      title={isReady ? "Drag onto Canvas or click Spawn" : "Persona in Development: Lock & Set in /folio to enable VTT deployment"}
                    >
                      <div className="flex items-center gap-2 min-w-0 pr-1">
                        {avatar ? (
                          <div className={`w-8 h-8 rounded-full overflow-hidden border shrink-0 bg-slate-900 ${isReady ? 'border-cyan-400/50' : 'border-amber-500/40'}`}>
                            <img src={avatar} alt={stats.name} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 shadow-inner ${
                            isReady ? 'bg-slate-800 border-cyan-500/40 text-cyan-300' : 'bg-slate-900 border-amber-500/40 text-amber-300'
                          }`}>
                            {stats.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors truncate">
                              {stats.name}
                            </span>
                            {hero._unitSource === 'MCM' && (
                              <span className="px-1.5 py-0.2 rounded text-[8.5px] font-mono font-bold bg-purple-950/90 border border-purple-500/60 text-purple-300">
                                MCM
                              </span>
                            )}
                            {isReady ? (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-emerald-950/80 border border-emerald-500/60 text-emerald-300">
                                READY
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-amber-950/80 border border-amber-500/60 text-amber-300 flex items-center gap-0.5">
                                🔒 DEV
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono truncate flex items-center gap-1">
                            {stats.isSynthetic ? (
                              <span className="text-amber-400 font-semibold">SP:{stats.currentStructure}/{stats.maxStructure}</span>
                            ) : (
                              <>
                                <span className="text-emerald-400 font-semibold">HLTH:{stats.currentHealth}</span>
                                <span className="text-cyan-400 font-semibold">VIT:{stats.currentVitality}</span>
                              </>
                            )}
                            <span className="text-emerald-400/90 font-semibold">Tgh:+{stats.toughness}</span>
                          </div>
                        </div>
                      </div>

                      {isReady ? (
                        <div className="flex items-center gap-1 shrink-0">
                          {hero._unitSource === 'MCM' && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                sendMcmToFolioRoster(hero, { lockForVtt: true, openInFolio: false });
                                showToast({ type: 'success', text: `Sent "${stats.name}" to Persona Folio Roster!` });
                              }}
                              className="px-1.5 py-1 bg-purple-950/80 hover:bg-purple-800 text-purple-300 border border-purple-500/50 rounded text-[9px] font-mono font-bold uppercase cursor-pointer"
                              title="Send this MCM Persona into Persona Folio Roster"
                            >
                              → FOLIO
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              AudioService.playTerminalBeep(1100, 0.05);
                              setTacticalModalHero(hero);
                            }}
                            className="px-1.5 py-1 bg-cyan-950/80 hover:bg-cyan-800 text-cyan-300 border border-cyan-500/50 rounded text-[9.5px] font-mono font-bold uppercase transition-all hover:shadow-[0_0_8px_rgba(34,211,238,0.4)] cursor-pointer"
                            title="Launch Tactical Play Cockpit for this Operator"
                          >
                            ⚔️ PLAY
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSpawnClick(hero);
                            }}
                            className="px-2 py-1 bg-cyan-950 hover:bg-cyan-800 text-[#22d3ee] border border-cyan-500/50 rounded text-[10px] font-mono font-bold uppercase transition-all shrink-0 hover:shadow-[0_0_8px_rgba(34,211,238,0.4)] cursor-pointer"
                            title="Summon Hero to Map Canvas"
                          >
                            + SPAWN
                          </button>
                        </div>
                      ) : (
                        <a
                          href="/folio"
                          onClick={(e) => e.stopPropagation()}
                          className="px-2 py-1 bg-amber-950/60 hover:bg-amber-900/80 text-amber-300 border border-amber-500/40 rounded text-[9.5px] font-mono font-bold uppercase transition-all shrink-0 flex items-center gap-0.5"
                          title="Open Folio to Lock and Set character for VTT"
                        >
                          SET IN FOLIO →
                        </a>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 2: Teams & Fireteams */}
        {activeTab === 'teams' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Deploy entire fireteam onto battlemap:</span>
              <button
                type="button"
                onClick={() => handleOpenGroupBuilder(null)}
                className="text-emerald-400 hover:text-emerald-300 font-mono font-bold flex items-center gap-0.5"
              >
                <Plus size={10} /> New Team
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-0.5">
              {groups.length === 0 ? (
                <div className="text-[11px] text-slate-400 italic text-center py-4 bg-[#0d1117]/60 rounded border border-dashed border-slate-800">
                  No fireteams or teams configured.<br />
                  <button
                    type="button"
                    onClick={() => handleOpenGroupBuilder(null)}
                    className="text-emerald-400 underline font-bold mt-1 inline-block hover:text-emerald-300 cursor-pointer"
                  >
                    Build a Team in Team Hub →
                  </button>
                </div>
              ) : (
                groups.map((team) => {
                  const members = Object.values(team.memberDetails || {});

                  return (
                    <div
                      key={team.id}
                      className="p-2 rounded-lg bg-[#0d1117]/90 border border-slate-800 hover:border-emerald-500/50 flex flex-col gap-1.5 transition-all shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <Shield size={13} className="text-emerald-400 shrink-0" />
                          <span className="font-bold text-xs text-white truncate font-mono">
                            {team.name}
                          </span>
                        </div>
                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold shrink-0">
                          {members.length} {members.length === 1 ? 'MEMBER' : 'MEMBERS'}
                        </span>
                      </div>

                      {/* Team Members preview */}
                      <div className="flex items-center gap-1 overflow-x-auto py-0.5">
                        {members.map((m, i) => (
                          <div
                            key={m.uid || i}
                            className="px-1.5 py-0.5 bg-slate-900 rounded border border-slate-800 text-[9px] font-mono text-slate-300 shrink-0"
                          >
                            {m.characterName || m.displayName || `Operator ${i + 1}`}
                          </div>
                        ))}
                      </div>

                      {/* Team Action Buttons */}
                      <div className="flex items-center gap-1 pt-1 border-t border-slate-800/60">
                        <button
                          type="button"
                          onClick={() => handleDeployTeam(team)}
                          className="flex-1 py-1 px-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-mono font-bold text-[10px] uppercase rounded flex items-center justify-center gap-1 shadow-sm cursor-pointer transition-all"
                        >
                          <Sparkles size={10} /> Deploy Team
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenGroupBuilder(team.id)}
                          className="py-1 px-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-mono text-[10px] rounded flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open Team Builder"
                        >
                          <ExternalLink size={10} /> Edit
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </DraggablePanel>

      {/* Team / Party Group Modal */}
      {isTeamModalOpen && (
        <GameGroupModal
          isOpen={isTeamModalOpen}
          onClose={() => setIsTeamModalOpen(false)}
          initialTab="roster"
        />
      )}

      {/* Tactical Play Cockpit Modal */}
      {tacticalModalHero && (
        <TacticalPlayModal
          isOpen={Boolean(tacticalModalHero)}
          onClose={() => setTacticalModalHero(null)}
          character={tacticalModalHero}
        />
      )}
    </>
  );
};

export default FolioHeroTokenDrawer;
