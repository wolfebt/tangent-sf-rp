import React from 'react';
import { inferPropertySubcategory, inferMetaphysicsSubcategory } from '../elementSchemas';
import { isElementLinkedUsingIndex } from '../../hooks/useUnifiedAdeCatalog';
import { getElementSourceCollection } from '../../Weaver/tabs/elementsCatalogFilters';
import { ElementCardActions } from '../components/ElementCardActions';
import { AdeSourceGroupSection } from '../../components/AdeSourceGroupSection';

export function ElementForgeCatalogView({
  activeScenarioLinkIndex,
  handleEdit,
  isStoryReadOnly,
  updateStory,
  activeScenario,
  handleToggleScenarioLink,
  handleTogglePinToModule,
  handleOpenFolioAsset,
  handleOpenCodexAsset,
  handlePullDbmAsset,
  handleExportAimeAsset,
  handleExportMarkdownAsset,
  handleDeleteDraftAsset,
  activeType,
  filteredElements,
  handleCreateNew,
  handleOpenBlueprints,
  groupBySource,
  groupedElements,
  setCollapsedGroups,
  collapsedGroups,
  groupLimits,
  PAGE_BATCH_SIZE,
  toggleGroupCollapse,
  viewMode,
  setGroupLimits,
  visibleElements,
  visibleLimit,
  loadMoreRef,
  setVisibleLimit
}) {
  return (
    <>
          {(() => {
            const renderForgeCard = (el, idx) => {
              const subLabel =
                el.type === 'Property'
                  ? (el.propertySubcategory || inferPropertySubcategory(el)).toUpperCase()
                  : el.type === 'Metaphysics'
                  ? (el.metaphysicsSubcategory || inferMetaphysicsSubcategory(el)).toUpperCase()
                  : el.type === 'Persona'
                  ? (el.isFolioPersona ? 'FOLIO' : el.dbmCategory === 'modular_characters' ? 'MCM' : 'STORY')
                  : (el.dbmCategory ? el.dbmCategory.toUpperCase() : '');
              const previewPitch = el.fields?.oneLinePitch || el.fields?.summary || el.previewText || '';
              const linkedToScenario = isElementLinkedUsingIndex(el, activeScenarioLinkIndex);
              const sourceCollection = getElementSourceCollection(el);

              return (
                <div
                  key={el.id}
                  className={`bg-slate-900/80 border rounded-2xl p-5 hover:border-amber-500/50 hover:bg-slate-800/80 hover:shadow-[0_8px_24px_rgba(245,158,11,0.1)] transition-colors duration-150 flex flex-col justify-between group cursor-pointer ${
                    linkedToScenario ? 'border-cyan-500/50' : 'border-slate-700/50'
                  } ${idx >= 12 ? 'ade-card-deferred' : ''}`}
                  onClick={() => handleEdit(el)}
                >
                  <div>
                    <h3 className="text-base font-extrabold text-slate-100 group-hover:text-amber-400 transition-colors tracking-wide break-words leading-snug mb-1.5">
                      {el.title || el.name || 'Untitled'}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                      {subLabel && (
                        <span className="text-[8.5px] font-mono px-1.5 py-0.5 rounded bg-slate-950/90 text-amber-300 border border-slate-700/80 uppercase font-bold">
                          {subLabel}
                        </span>
                      )}
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border shrink-0 ${
                        el.isFolioPersona
                          ? 'bg-purple-950/80 text-purple-200 border-purple-500/50 shadow-sm'
                          : (el.isCortexAsset || el.fields?.dbmRef || el.dbmRef || el.dbmId || el.fields?.dbmId || el.dbmSyncStatus === 'synced')
                          ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50 shadow-sm'
                          : (el.dbmSyncStatus === 'local_override' || el.layerSyncStatus === 'local_override')
                          ? 'bg-amber-950/60 text-amber-300 border-amber-500/40'
                          : 'bg-slate-900 text-slate-400 border-slate-700'
                      }`}>
                        {el.isFolioPersona
                          ? '🪪 Folio'
                          : (el.isCortexAsset || el.fields?.dbmRef || el.dbmRef || el.dbmId || el.fields?.dbmId || el.dbmSyncStatus === 'synced')
                          ? '⚡ Cortex'
                          : (el.dbmSyncStatus === 'local_override' || el.layerSyncStatus === 'local_override')
                          ? '▲ Override'
                          : '○ Module'}
                      </span>
                      {sourceCollection && (
                        <span className="text-[8.5px] font-mono px-1.5 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-500/40 font-bold">
                          {sourceCollection}
                        </span>
                      )}
                      {el.layerDirection && el.layerDirection !== 'self' && (
                        <span
                          className={`text-[8.5px] font-mono px-1.5 py-0.5 rounded-full border uppercase font-bold ${
                            el.layerDirection === 'up'
                              ? 'bg-sky-950/70 text-sky-300 border-sky-500/40'
                              : el.layerDirection === 'side'
                              ? 'bg-fuchsia-950/70 text-fuchsia-300 border-fuchsia-500/40'
                              : 'bg-amber-950/70 text-amber-300 border-amber-500/40'
                          }`}
                          title={`Inherited from ${el.sourceLayerTitle || 'mounted layer'}`}
                        >
                          {el.layerDirection.toUpperCase()} · {el.sourceLayerTitle || el.sourceLayerScale || 'Layer'}
                        </span>
                      )}
                    </div>

                    {previewPitch && (
                      <p className="text-xs text-slate-400 line-clamp-2 mb-3">
                        {previewPitch}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-slate-700/50 mt-3 shrink-0">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold font-mono truncate max-w-[115px]">
                      {el.isPinnedToModule ? '📌 In Module' : el.isFolioPersona ? 'Folio Roster' : el.isCortexAsset ? 'OmniCortex' : el.isInheritedReadOnly ? (el.sourceLayerTitle || 'Layer Asset') : 'Module Draft'}
                    </span>
                    <ElementCardActions
                      el={el}
                      variant="card"
                      isStoryReadOnly={isStoryReadOnly}
                      isLinkedToScenario={linkedToScenario}
                      onToggleScenarioLink={typeof updateStory === 'function' && activeScenario?.id ? handleToggleScenarioLink : undefined}
                      onTogglePin={handleTogglePinToModule}
                      onOpenFolio={handleOpenFolioAsset}
                      onOpenCodex={handleOpenCodexAsset}
                      onPullFromDbm={handlePullDbmAsset}
                      onExportAime={handleExportAimeAsset}
                      onExportMarkdown={handleExportMarkdownAsset}
                      onDeleteDraft={handleDeleteDraftAsset}
                      onEdit={handleEdit}
                    />
                  </div>
                </div>
              );
            };

            const renderForgeTable = (items) => (
              <div className="bg-[#121722]/90 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs text-slate-300">
                    <thead className="bg-slate-950/80 border-b border-slate-800 text-[10px] uppercase text-slate-400 tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Asset Name</th>
                        <th className="py-3 px-4">Subcategory</th>
                        <th className="py-3 px-4">Summary / Pitch</th>
                        <th className="py-3 px-4">Source</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {items.map((el, idx) => {
                        const subLabel =
                          el.type === 'Property'
                            ? (el.propertySubcategory || inferPropertySubcategory(el)).toUpperCase()
                            : el.type === 'Metaphysics'
                            ? (el.metaphysicsSubcategory || inferMetaphysicsSubcategory(el)).toUpperCase()
                            : el.type === 'Persona'
                            ? (el.isFolioPersona ? 'FOLIO' : el.dbmCategory === 'modular_characters' ? 'MCM' : 'STORY')
                            : (el.dbmCategory ? el.dbmCategory.toUpperCase() : (el.type || activeType).toUpperCase());
                        const previewPitch = el.fields?.oneLinePitch || el.fields?.summary || el.previewText || '';
                        const linkedToScenario = isElementLinkedUsingIndex(el, activeScenarioLinkIndex);
                        const sourceCollection = getElementSourceCollection(el);

                        return (
                          <tr
                            key={el.id}
                            onClick={() => handleEdit(el)}
                            className={`hover:bg-slate-800/40 transition-colors cursor-pointer group ${idx >= 16 ? 'ade-row-deferred' : ''}`}
                          >
                            <td className="py-3 px-4 font-bold text-white uppercase group-hover:text-amber-300 transition-colors min-w-[180px]">
                              <div className="flex items-start gap-2">
                                {el.isPinnedToModule && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" title="Pinned in Active Story Module" />
                                )}
                                <span className="break-words whitespace-normal leading-snug">{el.title || el.name || 'Untitled'}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-950/90 text-amber-300 border border-slate-700/80 uppercase font-bold">
                                {subLabel || activeType}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-400 max-w-md">
                              <div className="line-clamp-1 text-[11px]">
                                {previewPitch || '—'}
                              </div>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border shrink-0 ${
                                el.isFolioPersona
                                  ? 'bg-purple-950/80 text-purple-200 border-purple-500/50 shadow-sm'
                                  : (el.isCortexAsset || el.fields?.dbmRef || el.dbmRef || el.dbmId || el.fields?.dbmId || el.dbmSyncStatus === 'synced')
                                  ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50 shadow-sm'
                                  : (el.dbmSyncStatus === 'local_override' || el.layerSyncStatus === 'local_override')
                                  ? 'bg-amber-950/60 text-amber-300 border-amber-500/40'
                                  : 'bg-slate-900 text-slate-400 border-slate-700'
                              }`}>
                                {el.isFolioPersona
                                  ? '🪪 Folio'
                                  : (el.isCortexAsset || el.fields?.dbmRef || el.dbmRef || el.dbmId || el.fields?.dbmId || el.dbmSyncStatus === 'synced')
                                  ? '⚡ Cortex'
                                  : (el.dbmSyncStatus === 'local_override' || el.layerSyncStatus === 'local_override')
                                  ? '▲ Override'
                                  : '○ Module'}
                              </span>
                              {sourceCollection && (
                                <span className="ml-1 text-[8.5px] font-mono px-1.5 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-500/40 font-bold">
                                  {sourceCollection}
                                </span>
                              )}
                              {el.layerDirection && el.layerDirection !== 'self' && (
                                <span
                                  className={`ml-1 text-[8.5px] font-mono px-1.5 py-0.5 rounded-full border uppercase font-bold ${
                                    el.layerDirection === 'up'
                                      ? 'bg-sky-950/70 text-sky-300 border-sky-500/40'
                                      : el.layerDirection === 'side'
                                      ? 'bg-fuchsia-950/70 text-fuchsia-300 border-fuchsia-500/40'
                                      : 'bg-amber-950/70 text-amber-300 border-amber-500/40'
                                  }`}
                                  title={`Inherited from ${el.sourceLayerTitle || 'mounted layer'}`}
                                >
                                  {el.layerDirection.toUpperCase()}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap text-[10px] text-slate-400 uppercase tracking-wider">
                              {el.isPinnedToModule ? '📌 In Module' : el.isFolioPersona ? 'Folio Roster' : el.isCortexAsset ? 'OmniCortex' : el.isInheritedReadOnly ? (el.sourceLayerTitle || 'Layer Asset') : 'Module Draft'}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                              <ElementCardActions
                                el={el}
                                variant="table"
                                isStoryReadOnly={isStoryReadOnly}
                                isLinkedToScenario={linkedToScenario}
                                onToggleScenarioLink={typeof updateStory === 'function' && activeScenario?.id ? handleToggleScenarioLink : undefined}
                                onTogglePin={handleTogglePinToModule}
                                onOpenFolio={handleOpenFolioAsset}
                                onOpenCodex={handleOpenCodexAsset}
                                onPullFromDbm={handlePullDbmAsset}
                                onExportAime={handleExportAimeAsset}
                                onExportMarkdown={handleExportMarkdownAsset}
                                onDeleteDraft={handleDeleteDraftAsset}
                                onEdit={handleEdit}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );

            if (filteredElements.length === 0) {
              return (
                <div className="flex flex-col items-center justify-center py-16 text-slate-500">
                  <div className="text-4xl mb-4 opacity-50">📂</div>
                  <p className="text-sm">No {activeType} elements found.</p>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={handleCreateNew}
                      className="text-cyan-400 hover:text-cyan-300 underline text-xs font-bold cursor-pointer"
                    >
                      Launch Guided Forge
                    </button>
                    <span className="text-slate-600">•</span>
                    <button
                      onClick={handleOpenBlueprints}
                      className="text-amber-400 hover:text-amber-300 underline text-xs font-bold cursor-pointer"
                    >
                      Seed from Blueprints &amp; Guides
                    </button>
                  </div>
                </div>
              );
            }

            if (groupBySource) {
              return (
                <div className="space-y-4 pb-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400">
                    <span>
                      Grouped into <strong className="text-amber-300">{groupedElements.length}</strong> source group{groupedElements.length === 1 ? '' : 's'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCollapsedGroups({})}
                        className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 uppercase font-bold cursor-pointer"
                      >
                        Expand All
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = {};
                          for (const grp of groupedElements) next[grp.id] = true;
                          setCollapsedGroups(next);
                        }}
                        className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 uppercase font-bold cursor-pointer"
                      >
                        Collapse All
                      </button>
                    </div>
                  </div>

                  {groupedElements.map((grp) => {
                    const isCollapsed = Boolean(collapsedGroups[grp.id]);
                    const limit = groupLimits[grp.id] || PAGE_BATCH_SIZE;
                    const visibleGrpItems = grp.items.length > limit ? grp.items.slice(0, limit) : grp.items;

                    return (
                      <AdeSourceGroupSection
                        key={grp.id}
                        group={grp}
                        isCollapsed={isCollapsed}
                        onToggleCollapse={() => toggleGroupCollapse(grp.id)}
                      >
                        {viewMode === 'card' ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 auto-rows-max">
                            {visibleGrpItems.map((el, idx) => renderForgeCard(el, idx))}
                          </div>
                        ) : (
                          renderForgeTable(visibleGrpItems)
                        )}
                        {grp.items.length > limit && (
                          <div className="flex justify-center pt-4">
                            <button
                              type="button"
                              onClick={() =>
                                setGroupLimits((prev) => ({
                                  ...prev,
                                  [grp.id]: Math.min((prev[grp.id] || PAGE_BATCH_SIZE) + PAGE_BATCH_SIZE, grp.items.length)
                                }))
                              }
                              className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 text-xs font-mono font-bold text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
                            >
                              Show More in {grp.label} ({grp.items.length - visibleGrpItems.length} remaining)
                            </button>
                          </div>
                        )}
                      </AdeSourceGroupSection>
                    );
                  })}
                </div>
              );
            }

            return (
              <>
                {viewMode === 'card' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-max pb-6">
                    {visibleElements.map((el, idx) => renderForgeCard(el, idx))}
                  </div>
                ) : (
                  <div className="mb-6">
                    {renderForgeTable(visibleElements)}
                  </div>
                )}

                {visibleLimit < filteredElements.length && (
                  <div ref={loadMoreRef} className="flex justify-center pb-8 pt-2">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((prev) => Math.min(prev + PAGE_BATCH_SIZE, filteredElements.length))}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 text-xs font-mono font-bold text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      Show More ({filteredElements.length - visibleElements.length} remaining)
                    </button>
                  </div>
                )}
              </>
            );
          })()}
    </>
  );
}

export default ElementForgeCatalogView;
