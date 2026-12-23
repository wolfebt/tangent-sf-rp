import React from 'react';
import { getTypePillStyle, ELEMENT_TYPES } from '../elementSchemas';
import { AdeCortexSearchToggleButton } from '../../components/AdeCortexSearchFilterBar';
import { AdeGroupBySourceToggleButton } from '../../components/AdeSourceGroupSection';
import { LayoutGrid, List, Plus, Wand2, ChevronDown, BookOpen, Palette, Sparkles, Upload, FileCode2, FolderOpen, Download, Database, RefreshCw } from 'lucide-react';
import { AudioService } from '../../../../services/audioService';
import { downloadAimeAssetBundle } from '../../../../services/aimeAssetFileService.js';
import { showToast } from '../../../../context/ToastContext';

export function ElementForgeHeader({
  onBackToStory,
  hideSidebar,
  activeType,
  setActiveType,
  setSearchTerm,
  isSearchDrawerOpen,
  setIsSearchDrawerOpen,
  totalActiveFilterCount,
  groupBySource,
  handleToggleGroupBySource,
  handleSetViewMode,
  viewMode,
  handleCreateNew,
  actionsMenuRef,
  setIsActionsMenuOpen,
  isActionsMenuOpen,
  handleOpenBlueprints,
  setIsArtistHubOpen,
  setIsAimeFlyoutOpen,
  fileInputRef,
  setIsIngestionGuideOpen,
  isStoryReadOnly,
  setIsSourceAssignOpen,
  filteredElements,
  matchingDbmItems,
  elementsCatalog,
  setIsDbmImportOpen,
  handleRefreshAllDbmLinks,
  processImportFiles
}) {
  return (
    <>
        <div className="relative z-30 flex flex-wrap justify-between items-center mb-4 shrink-0 bg-slate-900/40 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-800/80 shadow-lg gap-3">
          <div className="flex items-center gap-3">
            {onBackToStory && !hideSidebar && (
              <button
                type="button"
                onClick={onBackToStory}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 rounded-xl text-xs font-bold uppercase transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                title="Return to Story Scenarios Canvas"
              >
                <span>←</span>
                <span>Story Canvas</span>
              </button>
            )}
            <select
              value={activeType}
              onChange={(e) => {
                setActiveType(e.target.value);
                setSearchTerm('');
              }}
              aria-label="Select Element Category"
              className={`text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wider border cursor-pointer outline-none ${getTypePillStyle(activeType)}`}
              title="Switch Element Category (or use the ELEMENT FORGE branches in the left studio rail)"
            >
              {ELEMENT_TYPES.map((type) => (
                <option key={type} value={type} className="bg-slate-950 text-slate-200 font-mono">
                  {type.toUpperCase()}
                </option>
              ))}
            </select>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 tracking-wider uppercase">
                {activeType} Elements
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 items-center">
            {/* Search & View Mode Switcher */}
            <div className="flex items-center gap-2 self-stretch sm:self-auto min-w-0 flex-wrap sm:flex-nowrap">
              <AdeCortexSearchToggleButton
                isOpen={isSearchDrawerOpen}
                onToggle={() => setIsSearchDrawerOpen((prev) => !prev)}
                activeFilterCount={totalActiveFilterCount}
                accent="amber"
                controlsId="forge-search-drawer"
              />

              <AdeGroupBySourceToggleButton
                isGrouped={groupBySource}
                onToggle={handleToggleGroupBySource}
                accent="amber"
              />

              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSetViewMode('card')}
                  aria-pressed={viewMode === 'card'}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === 'card' ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' : 'text-slate-500 hover:text-slate-300'}`}
                  title="Card Grid View"
                  aria-label="Card Grid View"
                >
                  <LayoutGrid size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSetViewMode('table')}
                  aria-pressed={viewMode === 'table'}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === 'table' ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' : 'text-slate-500 hover:text-slate-300'}`}
                  title="Table Directory View"
                  aria-label="Table Directory View"
                >
                  <List size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Standard Primary Create Button */}
            <button
              type="button"
              onClick={handleCreateNew}
              className="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(217,119,6,0.3)] hover:shadow-[0_0_25px_rgba(217,119,6,0.5)] transform hover:-translate-y-0.5 whitespace-nowrap border border-amber-500/50 flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Plus size={14} />
              <span>Create {activeType}</span>
            </button>

            {/* Consolidated Forge Actions Pulldown */}
            <div className="relative z-40" ref={actionsMenuRef}>
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1000, 0.02);
                  setIsActionsMenuOpen(prev => !prev);
                }}
                aria-haspopup="true"
                aria-expanded={isActionsMenuOpen}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-cyan-500/50 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                title="Forge Actions, Creative AI Tools, Ingestion & Canon Sync"
              >
                <Wand2 size={13} className="text-cyan-400" />
                <span className="uppercase text-slate-100 font-bold">Actions</span>
                <ChevronDown size={11} className={`text-slate-400 transition-transform duration-200 ${isActionsMenuOpen ? 'rotate-180 text-cyan-400' : ''}`} />
              </button>

              {isActionsMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 sm:w-72 max-h-[calc(100vh-14rem)] overflow-y-auto custom-scrollbar bg-[#0b101b]/98 backdrop-blur-2xl border border-cyan-500/50 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.95)] py-1.5 z-[100] text-xs font-mono divide-y divide-slate-800/80 animate-in fade-in slide-in-from-top-2 duration-150">
                  {/* Group 1: AI Studio & Blueprints */}
                  <div className="py-1">
                    <div className="px-3.5 py-1 text-[10px] uppercase font-bold text-cyan-400/80 tracking-wider">
                      AI Studio &amp; Blueprints
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsActionsMenuOpen(false);
                        handleOpenBlueprints();
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-cyan-200 flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen size={13} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-200 group-hover:text-cyan-300">Blueprints &amp; Guides</span>
                      </div>
                      <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-500/30">AIME</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsActionsMenuOpen(false);
                        setIsArtistHubOpen(true);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-purple-950/60 text-slate-200 hover:text-purple-200 flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2">
                        <Palette size={13} className="text-purple-400 group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-200 group-hover:text-purple-300">Artist Hub</span>
                      </div>
                      <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-purple-950/80 text-purple-400 border border-purple-500/30">Art</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsActionsMenuOpen(false);
                        setIsAimeFlyoutOpen(true);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-amber-950/60 text-slate-200 hover:text-amber-200 flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles size={13} className="text-amber-400 group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-200 group-hover:text-amber-300">AIME {activeType} Guidance</span>
                      </div>
                      <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-400 border border-amber-500/30">AI</span>
                    </button>
                  </div>

                  {/* Group 2: Portable Asset I/O */}
                  <div className="py-1">
                    <div className="px-3.5 py-1 text-[10px] uppercase font-bold text-cyan-400/80 tracking-wider">
                      Portable Asset I/O
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsActionsMenuOpen(false);
                        fileInputRef.current?.click();
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-slate-850 text-slate-200 hover:text-cyan-300 flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2">
                        <Upload size={13} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-200 group-hover:text-cyan-300">Import Assets</span>
                      </div>
                      <span className="text-[9px] text-slate-500 uppercase font-mono">.aime / .zip / .md</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsActionsMenuOpen(false);
                        setIsIngestionGuideOpen(true);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-slate-850 text-slate-200 hover:text-cyan-300 flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                      title="View complete 17-type ingestion format, field purposes, and downloadable templates"
                    >
                      <div className="flex items-center gap-2">
                        <FileCode2 size={13} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-200 group-hover:text-cyan-300">Ingestion Format &amp; Templates</span>
                      </div>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                        17 Types
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={isStoryReadOnly}
                      onClick={() => {
                        setIsActionsMenuOpen(false);
                        setIsSourceAssignOpen(true);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-amber-950/60 text-slate-200 hover:text-amber-300 flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed group"
                      title="Bulk assign a Source / Collection (e.g. Amara Collection) to Story Module elements"
                    >
                      <div className="flex items-center gap-2">
                        <FolderOpen size={13} className="text-amber-400 group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-200 group-hover:text-amber-300">Assign Source Collection</span>
                      </div>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-500/30">
                        Group
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={filteredElements.length === 0}
                      onClick={() => {
                        setIsActionsMenuOpen(false);
                        downloadAimeAssetBundle(filteredElements, `${activeType.toLowerCase()}_compendium`);
                        showToast({ type: 'success', text: `Exported ${filteredElements.length} ${activeType} elements to .aime bundle!` });
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-slate-850 text-slate-200 hover:text-amber-300 flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed group"
                      title={`Export all ${filteredElements.length} ${activeType} elements as portable .aime bundle`}
                    >
                      <div className="flex items-center gap-2">
                        <Download size={13} className="text-amber-400 group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-200 group-hover:text-amber-300">Export .aime Bundle</span>
                      </div>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700">
                        {filteredElements.length}
                      </span>
                    </button>
                  </div>

                  {/* Group 3: Omnicortex Canon DBM */}
                  {((matchingDbmItems && matchingDbmItems.length > 0) || (elementsCatalog || []).some(el => el.fields?.dbmRef || el.dbmRef || el.dbmId || el.fields?.dbmId)) && (
                    <div className="py-1">
                      <div className="px-3.5 py-1 text-[10px] uppercase font-bold text-cyan-400/80 tracking-wider">
                        Omnicortex Canon DBM
                      </div>

                      {matchingDbmItems && matchingDbmItems.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsActionsMenuOpen(false);
                            setIsDbmImportOpen(true);
                          }}
                          className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-cyan-300 flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                          title={`Import existing canonical ${activeType} entries from Omnicortex DBM`}
                        >
                          <div className="flex items-center gap-2">
                            <Database size={13} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                            <span className="font-bold text-slate-200 group-hover:text-cyan-300">DBM Sync</span>
                          </div>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                            {matchingDbmItems.length}
                          </span>
                        </button>
                      )}

                      {(elementsCatalog || []).some(el => el.fields?.dbmRef || el.dbmRef || el.dbmId || el.fields?.dbmId) && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsActionsMenuOpen(false);
                            handleRefreshAllDbmLinks();
                          }}
                          className="w-full text-left px-3.5 py-1.5 hover:bg-teal-950/60 text-slate-200 hover:text-teal-300 flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                          title="Refresh all DBM-linked elements with latest canon updates"
                        >
                          <div className="flex items-center gap-2">
                            <RefreshCw size={13} className="text-teal-400 group-hover:scale-110 transition-transform" />
                            <span className="font-bold text-slate-200 group-hover:text-teal-300">Refresh Canon</span>
                          </div>
                          <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-teal-950/80 text-teal-400 border border-teal-500/30">Sync</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Hidden input for asset import triggered via Actions Pulldown */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".persona,.property,.metaphysics,.item,.setting,.world,.species,.tech,.philosophy,.scene,.faction,.storyarc,.adventure,.encounter,.clue,.handout,.map,.universe,.custom,.aime,.json,.zip,.md,.markdown"
              className="hidden"
              onChange={async (e) => {
                if (e.target.files && e.target.files.length > 0) {
                  await processImportFiles(Array.from(e.target.files));
                }
                e.target.value = '';
              }}
            />
          </div>
        </div>
    </>
  );
}

export default ElementForgeHeader;
