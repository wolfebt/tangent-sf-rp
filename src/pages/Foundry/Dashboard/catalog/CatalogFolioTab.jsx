import React from 'react';
import { Plus, ExternalLink, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { confirmTypedDeletion } from '../../../../utils/confirmationUtils';
import { AudioService } from '../../../../services/audioService';

export function CatalogFolioTab({
  activeTab,
  processedPersonas,
  navigate,
  viewMode,
  handleOpenPersona,
  folio,
  assignments,
  handleFolderAssignment,
  folders,
  sortBy,
  handleMoveOrder
}) {
  return (
    <>
        {activeTab === 'personas' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 text-[11px] font-mono text-slate-400">
              <span>{processedPersonas.length} Operator Personas</span>
              <button
                onClick={() => navigate('/folio')}
                className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-bold cursor-pointer"
              >
                <Plus size={12} /> + Open Folio
              </button>
            </div>

            {processedPersonas.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No operator personas found in your roster.
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                {processedPersonas.map((persona) => {
                  const docId = persona['character-doc-id'] || persona.id;
                  return (
                    <div
                      key={docId}
                      onClick={() => handleOpenPersona(docId)}
                      className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-900/80 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                          {persona['char-name'] || 'Unnamed Operator'}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] text-slate-400 font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>{persona['char-species'] || 'Species'} • {persona['char-archetype'] || persona['char-occu'] || 'Operator'}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleOpenPersona(docId)}
                          className="px-2 py-1 bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open in Persona Folio"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                        <button
                          onClick={async (e) => {
                            e.stopPropagation();
                            const charName = persona['char-name'] || 'Unnamed Operator';
                            if (await confirmTypedDeletion(charName, 'operator persona')) {
                              AudioService.playTerminalBeep(900, 0.03);
                              if (folio.deleteRosterCharacter) {
                                folio.deleteRosterCharacter(persona || docId);
                              }
                            }
                          }}
                          className="p-1 bg-slate-900 hover:bg-red-950/80 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                          title="Delete Operator Persona"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              processedPersonas.map((persona, index) => {
                const docId = persona['character-doc-id'] || persona.id;

                return (
                  <div
                    key={docId}
                    className="group bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-xl p-3 transition-all relative space-y-2"
                  >
                    <div 
                      onClick={() => handleOpenPersona(docId)}
                      className="cursor-pointer space-y-1.5"
                    >
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-emerald-300 transition-colors break-words leading-snug">
                        {persona['char-name'] || 'Unnamed Operator'}
                      </h4>

                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 font-mono">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        <span>{persona['char-species'] || 'Species'} • {persona['char-archetype'] || persona['char-occu'] || 'Operator'}</span>
                      </div>

                      <div className="text-[10px] text-slate-500 font-mono">
                        {persona.updatedAt ? new Date(persona.updatedAt).toLocaleDateString() : 'Ready'}
                      </div>
                    </div>

                    {/* Footer Action Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-slate-800/70">
                      <select
                        value={assignments[docId] || ''}
                        onChange={(e) => handleFolderAssignment(docId, e.target.value || null)}
                        className="bg-slate-950 border border-slate-800 text-[9px] font-mono text-slate-400 hover:text-emerald-300 rounded px-1.5 py-0.5 focus:outline-none focus:border-emerald-400 max-w-[115px] truncate cursor-pointer"
                        title="Assign Folder"
                      >
                        <option value="">(Unfiled)</option>
                        {folders.map(f => (
                          <option key={f.id} value={f.id}>
                            📁 {f.name}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-1 shrink-0">
                        {sortBy === 'custom' && (
                          <div className="flex items-center gap-0.5 mr-1">
                            <button
                              onClick={() => handleMoveOrder(docId, 'up', processedPersonas)}
                              disabled={index === 0}
                              className="p-0.5 text-slate-500 hover:text-cyan-300 disabled:opacity-20 cursor-pointer"
                              title="Move Up"
                            >
                              <ArrowUp size={11} />
                            </button>
                            <button
                              onClick={() => handleMoveOrder(docId, 'down', processedPersonas)}
                              disabled={index === processedPersonas.length - 1}
                              className="p-0.5 text-slate-500 hover:text-cyan-300 disabled:opacity-20 cursor-pointer"
                              title="Move Down"
                            >
                              <ArrowDown size={11} />
                            </button>
                          </div>
                        )}
                        <button
                          onClick={() => handleOpenPersona(docId)}
                          className="px-2 py-1 bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open in Persona Folio"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>

                        <button
                          onClick={async (e) => {
                            e.stopPropagation();
                            const charName = persona['char-name'] || 'Unnamed Operator';
                            if (await confirmTypedDeletion(charName, 'operator persona')) {
                              AudioService.playTerminalBeep(900, 0.03);
                              if (folio.deleteRosterCharacter) {
                                folio.deleteRosterCharacter(persona || docId);
                              }
                            }
                          }}
                          className="p-1 bg-slate-900 hover:bg-red-950/80 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                          title="Delete Operator Persona"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
    </>
  );
}

export default CatalogFolioTab;
