import React from 'react';
import { AudioService } from '../../../../../services/audioService';
import { FileText, ChevronDown, UserCheck, Terminal, ArrowRight, Wand2, MoreHorizontal, Copy, Download, Sparkles, Plus, Trash2, PanelLeftClose, PanelLeft, Columns, Clock, ShieldAlert } from 'lucide-react';
import WeaverSlashCommandMenu from './WeaverSlashCommandMenu';

export function WeaverContextBar({
  modePulldown,
  docDropdownRef,
  setIsDocDropdownOpen,
  isDocDropdownOpen,
  activePov,
  handlePovChange,
  povOptions,
  setIsEpistemicPanelOpen,
  isAiWorking,
  aiActionLabel,
  isStoryReadOnly,
  handleAiPairAuthor,
  handleExtractDeltas,
  linkedMap,
  isGeneratingTacticalProse,
  handleGenerateTacticalProse,
  handleCopy,
  copied,
  handleExportMarkdown,
  quillRef,
  content,
  setExtractInitialText,
  setIsExtractorModalOpen,
  handleOpenAddModal,
  activeNode,
  handleDeleteElement,
  toggleTreeExpanded,
  isTreeExpanded,
  setWeaverTab,
  weaverTab,
  setIsSplitView,
  isSplitView,
  setViewportSplit,
  viewportSplit,
  setIsSlashMenuOpen,
  isSlashMenuOpen,
  elementsCatalog,
  handleInsertSlashBlock,
  setIsRevisionDrawerOpen,
  setIsCanonPanelOpen,
  canonDiagnostics,
  words,
  readingTimeMinutes,
  collabStatus,
  stageHandoff
}) {
  return (
    <>
      <div className="relative z-30 px-3 py-1.5 border-b border-slate-800 bg-[#090e1a] flex items-center justify-between gap-2.5 shrink-0 flex-wrap text-xs font-mono">
        {/* Left: Mode Pulldown + Document Pulldown + Outliner Toggle + Canvas/Outline Switch */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Mode Pulldown (When provided by parent WeaverWorkspace) */}
          {modePulldown}

          {/* Document Pulldown (Consolidated POV, Epistemic Play, AI Assist, and Document Actions) */}
          <div className="relative" ref={docDropdownRef}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                AudioService.playTerminalBeep(1000, 0.02);
                setIsDocDropdownOpen(prev => !prev);
              }}
              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-700/80 hover:border-cyan-500/50 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
              title="Document settings, Point of View, Epistemic Play, AI Assist & actions"
            >
              <FileText size={13} className="text-cyan-400" />
              <span className="uppercase text-slate-100 font-bold">Document</span>
              <ChevronDown size={11} className={`text-slate-400 transition-transform duration-200 ${isDocDropdownOpen ? 'rotate-180 text-cyan-400' : ''}`} />
            </button>

            {isDocDropdownOpen && (
              <div className="absolute left-0 mt-1.5 w-72 bg-[#0b101b] border border-cyan-500/40 rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.95)] py-1.5 z-[130] text-xs font-mono divide-y divide-slate-800/80 animate-in fade-in slide-in-from-top-2 duration-150">
                {/* 1. Point of View */}
                <div className="p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-purple-400 tracking-wider">
                    <div className="flex items-center gap-1.5">
                      <UserCheck size={12} />
                      <span>Point of View</span>
                    </div>
                    {activePov && <span className="text-[9px] text-purple-300 font-normal truncate max-w-[110px]">{activePov}</span>}
                  </div>
                  <select
                    value={activePov}
                    onChange={e => handlePovChange(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 hover:border-purple-500/50 text-purple-200 text-xs rounded-lg px-2 py-1 outline-none cursor-pointer"
                  >
                    <option value="" className="bg-slate-950 text-slate-400">POV: 3rd Person Omniscient</option>
                    {povOptions.filter(o => o.type === 'folio').length > 0 && (
                      <optgroup label="Hero Operators (Folio)" className="bg-slate-950 text-purple-400 font-bold">
                        {povOptions.filter(o => o.type === 'folio').map(op => (
                          <option key={op.id} value={op.name} className="bg-slate-950 text-purple-200">
                            👤 {op.label}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    {povOptions.filter(o => o.type === 'story_persona').length > 0 && (
                      <optgroup label="Story Personas (NPCs)" className="bg-slate-950 text-emerald-400 font-bold">
                        {povOptions.filter(o => o.type === 'story_persona').map(p => (
                          <option key={p.id} value={p.name} className="bg-slate-950 text-emerald-200">
                            🎭 {p.label}
                          </option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                </div>

                {/* 2. Epistemic Play */}
                <div className="p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      setIsEpistemicPanelOpen(true);
                      AudioService.playTerminalBeep(1400, 0.03);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-emerald-950/60 rounded-xl text-slate-200 hover:text-emerald-300 flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Terminal size={13} className="text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-bold text-emerald-300">Epistemic Play</div>
                        <div className="text-[10px] text-slate-400">Terminal Hacking &amp; NPC Interrogation</div>
                      </div>
                    </div>
                    <ArrowRight size={11} className="text-slate-500" />
                  </button>
                </div>

                {/* 3. AI Assist */}
                <div className="p-1.5 space-y-0.5">
                  <div className="px-2.5 py-1 text-[10px] uppercase font-bold text-cyan-400/80 tracking-wider flex items-center gap-1.5">
                    <Wand2 size={11} className="text-cyan-400" />
                    <span>AI Authoring Assist</span>
                    {isAiWorking && <span className="text-[9px] text-cyan-300 animate-pulse ml-auto">{aiActionLabel || 'Generating...'}</span>}
                  </div>
                  <button
                    type="button"
                    disabled={isAiWorking || isStoryReadOnly}
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      handleAiPairAuthor('continue');
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 rounded-lg text-slate-200 hover:text-cyan-300 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>⚡</span>
                    <span>Continue Narrative</span>
                  </button>
                  <button
                    type="button"
                    disabled={isAiWorking || isStoryReadOnly}
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      handleAiPairAuthor('expand');
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 rounded-lg text-slate-200 hover:text-cyan-300 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>✨</span>
                    <span>Expand Details</span>
                  </button>
                  <button
                    type="button"
                    disabled={isAiWorking || isStoryReadOnly}
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      handleAiPairAuthor('polish');
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 rounded-lg text-slate-200 hover:text-cyan-300 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>🪄</span>
                    <span>Polish Prose</span>
                  </button>
                  <button
                    type="button"
                    disabled={isAiWorking || isStoryReadOnly}
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      handleAiPairAuthor('reactive_flavor');
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 rounded-lg text-cyan-300 hover:text-cyan-200 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>⚡</span>
                    <span>Reactive Flavor</span>
                  </button>
                  <button
                    type="button"
                    disabled={isAiWorking || isStoryReadOnly}
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      handleExtractDeltas();
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-amber-950/60 rounded-lg text-amber-300 hover:text-amber-200 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>📜</span>
                    <span>Deduce Deltas</span>
                  </button>
                  {linkedMap && (
                    <button
                      type="button"
                      disabled={isGeneratingTacticalProse || isStoryReadOnly}
                      onClick={() => {
                        setIsDocDropdownOpen(false);
                        handleGenerateTacticalProse();
                      }}
                      className="w-full text-left px-3 py-1.5 hover:bg-blue-950/60 rounded-lg text-blue-300 hover:text-blue-200 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      title="Synthesize atmospheric read-aloud description from linked battlemap features"
                    >
                      <span>🗺️</span>
                      <span>Synthesize Map Read-Aloud</span>
                    </button>
                  )}
                </div>

                {/* 4. Actions (... Menu) */}
                <div className="p-1.5 space-y-0.5">
                  <div className="px-2.5 py-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                    <MoreHorizontal size={11} className="text-slate-400" />
                    <span>Document Actions</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      handleCopy();
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 rounded-lg text-slate-200 flex items-center gap-2 cursor-pointer"
                  >
                    <Copy size={12} className="text-cyan-400" />
                    <span>{copied ? 'Copied!' : 'Copy Prose'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      handleExportMarkdown();
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 rounded-lg text-slate-200 flex items-center gap-2 cursor-pointer"
                  >
                    <Download size={12} className="text-amber-400" />
                    <span>Export Markdown (.md)</span>
                  </button>
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      setIsDocDropdownOpen(false);
                      if (isStoryReadOnly) return;
                      const quill = quillRef.current?.getEditor();
                      const range = quill?.getSelection();
                      const selected = range && range.length > 0 ? quill.getText(range.index, range.length) : '';
                      const plainFallback = content.replace(/<[^>]+>/g, '').trim().slice(0, 600);
                      setExtractInitialText((selected || plainFallback || '').trim());
                      setIsExtractorModalOpen(true);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-purple-950/60 rounded-lg text-purple-300 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles size={12} className="text-purple-400" />
                    <span>Extract Element from Prose</span>
                  </button>
                  {handleOpenAddModal && (
                    <button
                      type="button"
                      disabled={isStoryReadOnly}
                      onClick={() => {
                        setIsDocDropdownOpen(false);
                        if (isStoryReadOnly) return;
                        handleOpenAddModal(activeNode?.id);
                      }}
                      className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 rounded-lg text-cyan-300 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Plus size={12} />
                      <span>+ Sub-Scenario</span>
                    </button>
                  )}
                  {handleDeleteElement && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsDocDropdownOpen(false);
                        handleDeleteElement(activeNode?.id, activeNode?.title);
                      }}
                      className="w-full text-left px-3 py-1.5 hover:bg-red-950/60 rounded-lg text-red-400 hover:text-red-300 flex items-center gap-2 cursor-pointer"
                    >
                      <Trash2 size={12} />
                      <span>Delete Scenario...</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Outliner Sidebar Toggle (beside Canvas / Outline) */}
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(900, 0.02);
              toggleTreeExpanded();
            }}
            className={`px-2 py-1 rounded-xl border text-xs font-mono font-bold transition-all flex items-center gap-1 cursor-pointer shadow-sm ${
              isTreeExpanded
                ? 'bg-cyan-950/80 border-cyan-500/60 text-cyan-300 hover:bg-cyan-900/80 shadow-[0_0_8px_rgba(6,182,212,0.2)]'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-600'
            }`}
            title={isTreeExpanded ? "Collapse Outliner Tree ([)" : "Expand Outliner Tree ([)"}
          >
            {isTreeExpanded ? <PanelLeftClose size={13} className="text-cyan-400" /> : <PanelLeft size={13} className="text-slate-400" />}
            <span className="text-[10px] hidden sm:inline">OUTLINER</span>
          </button>

          {/* Canvas / Outline Switcher Pills */}
          <div className="flex items-center bg-slate-900/90 border border-slate-800 rounded-xl p-0.5 text-xs font-mono">
            {/* Canvas */}
            <button
              type="button"
              onClick={() => setWeaverTab('manuscript')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1 cursor-pointer ${
                weaverTab === 'manuscript'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Manuscript Canvas (Prose Drafting)"
            >
              <span>✍️</span>
              <span>Canvas</span>
            </button>

            {/* Outline */}
            <button
              type="button"
              onClick={() => setWeaverTab('outline')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1 cursor-pointer ${
                weaverTab === 'outline'
                  ? 'bg-purple-950 text-purple-300 border border-purple-500/50 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Story Outline & Tactical Beats"
            >
              <span>📋</span>
              <span>Outline</span>
            </button>

            {/* Split Map Toggle */}
            {setIsSplitView && (
              <button
                type="button"
                onClick={() => setIsSplitView(prev => !prev)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  isSplitView
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/60 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Split Stage: Side-by-side Manuscript + Tactical Stage"
              >
                <Columns size={12} />
                <span className="hidden sm:inline">Split Map</span>
              </button>
            )}

            {/* Split Ratio (When Split View is active) */}
            {isSplitView && setViewportSplit && (
              <div className="flex items-center gap-0.5 bg-slate-950 px-1 py-0.5 rounded-lg border border-emerald-500/40 text-[9px] font-bold ml-1">
                <button
                  type="button"
                  onClick={() => setViewportSplit('story_only')}
                  className={`px-1.5 py-0.5 rounded ${viewportSplit === 'story_only' ? 'bg-emerald-500/30 text-emerald-300 font-extrabold' : 'text-slate-400'}`}
                >
                  Story
                </button>
                <button
                  type="button"
                  onClick={() => setViewportSplit('side_by_side')}
                  className={`px-1.5 py-0.5 rounded ${viewportSplit === 'side_by_side' ? 'bg-emerald-500/30 text-emerald-300 font-extrabold' : 'text-slate-400'}`}
                >
                  50/50
                </button>
                <button
                  type="button"
                  onClick={() => setViewportSplit('canvas_only')}
                  className={`px-1.5 py-0.5 rounded ${viewportSplit === 'canvas_only' ? 'bg-emerald-500/30 text-emerald-300 font-extrabold' : 'text-slate-400'}`}
                >
                  Stage
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Words & Reading Time + Slash Block + Revision + Canon + CRDT + Stage Handoff */}
        <div className="flex items-center gap-2 shrink-0">
          {weaverTab === 'manuscript' && activeNode && (
            <>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsSlashMenuOpen((v) => !v)}
                  className="px-2 py-0.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  title="Insert Story Block (/command: Read-Aloud, GM Secret, Statblock, 2d10 Check)"
                >
                  <Plus size={11} />
                  <span>Block</span>
                </button>
                {isSlashMenuOpen && (
                  <div className="absolute right-0 mt-1.5 z-50">
                    <WeaverSlashCommandMenu
                      isOpen={isSlashMenuOpen}
                      onClose={() => setIsSlashMenuOpen(false)}
                      elementsCatalog={elementsCatalog}
                      onInsertBlockHtml={handleInsertSlashBlock}
                    />
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsRevisionDrawerOpen(true)}
                className="px-2 py-0.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                title="Open Manuscript Revision Snapshots & Diffs"
              >
                <Clock size={11} className="text-purple-400" />
                <span className="hidden xl:inline">History</span>
              </button>

              <button
                type="button"
                onClick={() => setIsCanonPanelOpen((v) => !v)}
                className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                  canonDiagnostics.length > 0
                    ? 'bg-amber-950/70 border-amber-500/50 text-amber-300'
                    : 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                }`}
                title="Tangent v6 Canon Rules Linter Diagnostics"
              >
                <ShieldAlert size={11} />
                <span>Canon: {canonDiagnostics.length}</span>
              </button>
            </>
          )}

          {/* Words & Reading Time */}
          <div className="hidden lg:flex items-center gap-2 text-[11px] text-slate-400">
            <span><strong className="text-slate-200">{words}</strong> words</span>
            <span>•</span>
            <span>~<strong className="text-slate-200">{readingTimeMinutes}</strong> min</span>
          </div>

          {/* CRDT Indicator */}
          <div 
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9.5px] font-mono tracking-tight border shrink-0 ${
              collabStatus.isConnected
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-900 border-slate-800 text-slate-300'
            }`}
            title={
              collabStatus.peerNames?.length > 0
                ? `Connected CRDT Peers: ${collabStatus.peerNames.join(', ')}`
                : 'CRDT Yjs P2P Prose Synchronization Status'
            }
          >
            <span className={`w-1.5 h-1.5 rounded-full ${collabStatus.isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-cyan-400'}`} />
            <span className="truncate max-w-[160px]">
              {collabStatus.isConnected
                ? collabStatus.peerNames?.length > 0
                  ? `Live CRDT · ${collabStatus.peerNames.slice(0, 2).join(', ')}${collabStatus.peerNames.length > 2 ? ` +${collabStatus.peerNames.length - 2}` : ''}`
                  : `Live CRDT · ${Math.max(1, collabStatus.peerCount || 1)} ${collabStatus.peerCount === 1 ? 'Peer' : 'Peers'}`
                : 'Solo Local'}
            </span>
          </div>

          {/* Stage Handoff (When passed from WeaverWorkspace) */}
          {stageHandoff}
        </div>
      </div>
    </>
  );
}

export default WeaverContextBar;
