/**
 * @file StageSplitView.tsx
 * @description Resizable Split View for the VTT Center Zone.
 * Houses the WebGPU/Pixi Canvas on one side and a tabbed secondary workspace
 * [Folio Sheet | Team Roster | Story Tree | Bestiary] on the other.
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { 
  FileText, 
  Users, 
  BookOpen, 
  Skull, 
  X, 
  Columns 
} from 'lucide-react';
import { ConnectedFolioTab } from '../folio/ConnectedFolioTab';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useCampaign } from '../../../context/CampaignContext';
import { AudioService } from '../../../services/audioService';
import { VttEventBus } from '../../../utils/vttEventBus';

export type SplitTabType = 'folio' | 'roster' | 'story' | 'bestiary';

interface StageSplitViewProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  activeTab: SplitTabType;
  onSelectTab: (tab: SplitTabType) => void;
}

export const StageSplitView: React.FC<StageSplitViewProps> = ({
  children,
  isOpen,
  onClose,
  activeTab,
  onSelectTab
}) => {
  const folio = (useFolioIdentity() || {}) as any;
  const { universeState, elementsCatalog } = useCampaign() as any;
  const { personaRoster, characterData } = folio;

  const rosterList = Array.isArray(personaRoster) ? personaRoster : [];
  const scenarios = universeState?.scenarios || [];
  const storyCards = universeState?.creativeState?.storyCards || [];
  const bestiaryElements = Array.isArray(elementsCatalog)
    ? elementsCatalog.filter((e: any) => e.type === 'Persona' || e.type === 'Encounter' || e.type === 'Hazard')
    : [];

  const [leftPercent, setLeftPercent] = useState<number>(58);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<boolean>(false);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!draggingRef.current || !splitContainerRef.current) return;
      const rect = splitContainerRef.current.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setLeftPercent(Math.min(78, Math.max(30, pct)));
    };
    const handlePointerUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleStartResize = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    draggingRef.current = true;
  }, []);

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden">
      {/* Child slot 0: Conditional Top Split Sub-Header (keeps stage-split-body mounted at invariant slot 1) */}
      {isOpen ? (
      <div className="h-8 bg-[#090d15] border-b border-slate-800 flex items-center justify-between px-3 shrink-0 select-none z-10">
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <span className="text-cyan-400 font-bold flex items-center gap-1">
            <Columns size={12} />
            <span>SPLIT VIEW:</span>
          </span>

          {/* Tabs */}
          <div className="flex items-center bg-slate-950 p-0.5 rounded border border-slate-800 text-[11px]">
            <button
              type="button"
              onClick={() => {
                onSelectTab('folio');
                AudioService.playTerminalBeep(900, 0.03);
              }}
              className={`px-2 py-0.5 rounded transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'folio'
                  ? 'bg-cyan-950 border border-cyan-500/50 text-cyan-300 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Active Persona Folio Sheet"
            >
              <FileText size={11} />
              <span>Folio Sheet</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectTab('roster');
                AudioService.playTerminalBeep(900, 0.03);
              }}
              className={`px-2 py-0.5 rounded transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'roster'
                  ? 'bg-emerald-950 border border-emerald-500/50 text-emerald-300 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Team Operator Roster"
            >
              <Users size={11} />
              <span>Team Roster ({rosterList.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectTab('story');
                AudioService.playTerminalBeep(900, 0.03);
              }}
              className={`px-2 py-0.5 rounded transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'story'
                  ? 'bg-purple-950 border border-purple-500/50 text-purple-300 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Campaign Story Acts & Cards"
            >
              <BookOpen size={11} />
              <span>Story Tree</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectTab('bestiary');
                AudioService.playTerminalBeep(900, 0.03);
              }}
              className={`px-2 py-0.5 rounded transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'bestiary'
                  ? 'bg-amber-950 border border-amber-500/50 text-amber-300 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Adversary & Threat Encounters"
            >
              <Skull size={11} />
              <span>Bestiary</span>
            </button>
          </div>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={() => {
            onClose();
            AudioService.playTerminalBeep(700, 0.04);
          }}
          className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1 font-mono text-[11px]"
          title="Close Split View"
        >
          <X size={12} />
          <span>Close</span>
        </button>
      </div>
      ) : null}

      {/* Child slot 1: Persistent Primary Canvas + Optional Split Secondary Workspace */}
      <div
        key="stage-split-body"
        ref={splitContainerRef}
        className="flex-1 flex min-h-0 overflow-hidden"
      >
        {/* Left Side: Always-mounted Canvas / Stage so toggling Split View never destroys WebGL/Pixi */}
        <div
          key="stage-primary-pane"
          style={isOpen ? { width: `${leftPercent}%` } : undefined}
          className={isOpen ? 'h-full overflow-hidden relative shrink-0' : 'w-full h-full overflow-hidden relative'}
        >
          {children}
        </div>

        {/* Drag Resize Handle */}
        {isOpen && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize split view panes"
            onPointerDown={handleStartResize}
            className="w-1.5 h-full bg-slate-900 hover:bg-cyan-500/70 border-l border-slate-800 cursor-col-resize shrink-0 transition-colors"
          />
        )}

        {/* Right Side: Secondary Tabbed Content */}
        {isOpen && (
        <div className="flex-1 h-full min-w-[320px] overflow-hidden bg-[#070b14] border-l border-slate-800 flex flex-col">
          {/* Folio Sheet Tab */}
          {activeTab === 'folio' && (
            <ConnectedFolioTab />
          )}

          {/* Team Roster Tab */}
          {activeTab === 'roster' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-2 text-xs font-mono">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center justify-between pb-1 border-b border-slate-800">
                <span>Team Operators ({rosterList.length})</span>
              </div>

              {rosterList.length === 0 ? (
                <div className="p-4 text-center text-slate-500 border border-dashed border-slate-800 rounded-lg">
                  No team operators in roster.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {rosterList.map((hero: any, idx: number) => {
                    const hId = hero['character-doc-id'] || hero.id;
                    const isActive = characterData && (characterData['character-doc-id'] === hId || characterData.id === hId);
                    return (
                      <div
                        key={hId || idx}
                        className={`p-2.5 rounded-lg border flex items-center justify-between transition-colors ${
                          isActive 
                            ? 'bg-emerald-950/40 border-emerald-500/60 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
                            : 'bg-slate-950/60 border-slate-850 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                            <span>{hero['char-name'] || hero.name || 'Operator'}</span>
                            {isActive && (
                              <span className="text-[9px] px-1 py-0.2 rounded bg-emerald-950 border border-emerald-600 text-emerald-400 font-bold">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {hero.species || 'Human'} &bull; {hero.archetype || 'Operator'} &bull; HP: {hero.health || hero['hit-points']?.max || 30}
                          </div>
                        </div>

                        {!isActive && folio.switchRosterCharacter && (
                          <button
                            type="button"
                            onClick={() => {
                              folio.switchRosterCharacter(hId);
                              AudioService.playTerminalBeep(1100, 0.05);
                            }}
                            className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-[10px] cursor-pointer"
                          >
                            Switch To
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Story Tree Tab */}
          {activeTab === 'story' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-2 text-xs font-mono">
              <div className="text-[11px] font-bold uppercase tracking-wider text-purple-400 pb-1 border-b border-slate-800 flex items-center justify-between">
                <span>Story Acts & Narrative Beats ({scenarios.length})</span>
              </div>

              {scenarios.length === 0 && storyCards.length === 0 ? (
                <div className="p-4 text-center text-slate-500 border border-dashed border-slate-800 rounded-lg">
                  No story arcs or narrative cards in campaign module.
                </div>
              ) : (
                <div className="space-y-2">
                  {scenarios.map((sc: any, idx: number) => (
                    <div key={sc.id || idx} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-850">
                      <div className="font-bold text-purple-300 text-xs">{sc.title || `Act ${idx + 1}`}</div>
                      <div className="text-[10px] text-slate-400 mt-1 line-clamp-2">{sc.description || sc.summary || 'Scenario act details.'}</div>
                    </div>
                  ))}

                  {storyCards.map((c: any, idx: number) => (
                    <div key={c.id || idx} className="p-2 rounded-lg bg-slate-950/40 border border-slate-850">
                      <div className="font-bold text-amber-300 text-[11px]">{c.title || `Beat ${idx + 1}`}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{c.body || c.text || 'Narrative prompt card'}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Bestiary Tab */}
          {activeTab === 'bestiary' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-2 text-xs font-mono">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 pb-1 border-b border-slate-800 flex items-center justify-between">
                <span>Tactical Bestiary & Threat Encounters ({bestiaryElements.length})</span>
              </div>

              {bestiaryElements.length > 0 ? (
                <div className="space-y-2">
                  {bestiaryElements.map((el: any) => (
                    <div key={el.id} className="p-2.5 rounded-lg bg-slate-950/60 border border-amber-950/60 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-amber-300 text-xs truncate">{el.title || 'Threat Unit'}</span>
                          <span className="text-[9.5px] px-1 py-0.2 rounded bg-amber-950 text-amber-400 border border-amber-800 uppercase">
                            {el.type}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1 truncate">
                          HP: {el.fields?.hp || el.fields?.maxHp || 30} &bull; DR: {el.fields?.armor || el.fields?.defense || 8} {el.fields?.role ? `• ${el.fields.role}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          AudioService.playTerminalBeep(1250, 0.03);
                          VttEventBus.emit('vtt-spawn-entity', {
                            name: el.title || 'Threat Unit',
                            hp: Number(el.fields?.hp || el.fields?.maxHp || 30),
                            armorDr: Number(el.fields?.armor || 8),
                            isPersona: false,
                            storyElementId: el.id
                          });
                        }}
                        className="px-2 py-1 rounded bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-[10px] uppercase cursor-pointer shrink-0 transition-colors"
                      >
                        Deploy
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
              <div className="space-y-2">
                <div className="p-2.5 rounded-lg bg-slate-950/60 border border-amber-950/60">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-300 text-xs">Vanguard Shocktrooper</span>
                    <span className="text-[9.5px] px-1 py-0.2 rounded bg-amber-950 text-amber-400 border border-amber-800">THREAT L3</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">
                    HP: 35 &bull; Armor DR: 8 &bull; Plasma Rifle (2d10+4 Thermal, 60ft)
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950/60 border border-red-950/60">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-red-300 text-xs">Apex Cyber-Drone Swarm</span>
                    <span className="text-[9.5px] px-1 py-0.2 rounded bg-red-950 text-red-400 border border-red-800">ELITE L4</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">
                    HP: 50 &bull; Armor DR: 12 &bull; Gatling Autocannon (2d12+6 Kinetic, 120ft)
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950/60 border border-purple-950/60">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-purple-300 text-xs">Void Siphon Aberration</span>
                    <span className="text-[9.5px] px-1 py-0.2 rounded bg-purple-950 text-purple-400 border border-purple-800">NEXUS L5</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">
                    HP: 75 &bull; Armor DR: 10 &bull; Mind Rend (2d10+8 Disruption, CR 18 Save)
                  </div>
                </div>
              </div>
              )}
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
};
