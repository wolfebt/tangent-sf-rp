/**
 * @file WeaverWorkspace.jsx
 * @description Consolidated Master Weaver Workspace for ADE Studio.
 * Focuses on narrative construction, granular interactive story play (Fable / Character.ai style),
 * dual-scope brainstorming, guidance gems, elements palette, and asset interconnection graph.
 *
 * Tabs:
 *   1. Write: Rich text manuscript canvas with paired AIME assistant, telemetry, and element drag-and-drop.
 *   2. Brainstorm: Dual-scope ideation + embedded Guidance Gems directive suite for Scenario & Elements.
 *   3. Elements: World elements palette with quick drag-and-drop or click-to-insert tokens to story prose.
 *   4. Graph: Asset interconnection graph showing relationships between elements with optional link notes.
 *   5. Play: Granular interactive story studio driven by Folio personas, decision matrix, and dice checks.
 */

import React, { useMemo, Suspense } from 'react';
import { lazyWithRetry } from '../../../utils/lazyWithRetry';
import {
  ArrowRight,
  PenTool,
  Lightbulb,
  Network,
  Box,
  Play
} from 'lucide-react';
import StoryWeaver from '../StoryModule/workspaces/StoryWeaver';
import { AudioService } from '../../../services/audioService';

const DynamicStoryWorkspace = lazyWithRetry(() => import('../../../components/dynamicStory/DynamicStoryWorkspace'));
import BrainstormTab from './tabs/BrainstormTab';
import ElementsTab, { stripElementMentionFromContent } from './tabs/ElementsTab';
import WeaverGraphTab from './tabs/WeaverGraphTab';
import { useStoryActions, useCampaignStorage } from '../../../context/CampaignContext';

export default function WeaverWorkspace({
  activeNode,
  updateStory,
  activeTab = 'write',
  onSelectTab,
  onSwitchView,
  linkedMap,
  allAvailableMaps,
  setActiveScenarioId,
  isSplitView = false,
  setIsSplitView,
  viewportSplit = 'story_stage',
  setViewportSplit,
  handleOpenAddModal,
  handleDeleteElement,
  locationPath
}) {
  const { getActiveGemsText } = useStoryActions();
  const { isStoryReadOnly = false } = useCampaignStorage();

  // Normalize legacy tab names
  const currentTab = useMemo(() => {
    if (activeTab === 'manuscript' || activeTab === 'weaver' || activeTab === 'outline' || activeTab === 'genesis') return 'write';
    if (activeTab === 'gems') return 'brainstorm';
    if (activeTab === 'interactive') return 'play';
    return activeTab || 'write';
  }, [activeTab]);

  const renderStageHandoff = () => (
    onSwitchView ? (
      <button
        type="button"
        onClick={() => onSwitchView('stage', 'setup')}
        className="px-2.5 py-1 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-500/40 text-purple-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
        title="Compile and launch this scenario in Stage"
      >
        <span>Compile in Stage</span>
        <ArrowRight size={11} />
      </button>
    ) : null
  );

  return (
    <div className="flex-1 h-full w-full bg-[#080d16] flex flex-col overflow-hidden font-mono text-slate-100">
      {/* ── CLEAN IN-WORKSPACE WEAVER MODE BAR ── */}
      <div className="px-3 py-1.5 bg-[#090d16] border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div
          role="tablist"
          aria-label="Weaver Workspace Modes"
          className="flex items-center gap-1 bg-slate-950/90 border border-slate-800 rounded-xl p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={currentTab === 'write'}
            onClick={() => {
              AudioService.playTerminalBeep(1100, 0.02);
              onSelectTab?.('write');
            }}
            className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors ${
              currentTab === 'write'
                ? 'bg-cyan-950/90 text-cyan-200 border border-cyan-500/50 shadow-xs'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <PenTool size={11} />
            <span>Write</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={currentTab === 'brainstorm'}
            onClick={() => {
              AudioService.playTerminalBeep(1100, 0.02);
              onSelectTab?.('brainstorm');
            }}
            className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors ${
              currentTab === 'brainstorm'
                ? 'bg-amber-950/90 text-amber-200 border border-amber-500/50 shadow-xs'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Lightbulb size={11} />
            <span>Brainstorm</span>
          </button>
          {currentTab === 'play' && (
            <span className="px-2.5 py-1 rounded-lg text-[10.5px] font-bold uppercase tracking-wider flex items-center gap-1.5 bg-purple-950/90 text-purple-200 border border-purple-500/50">
              <Play size={11} />
              <span>Interactive Play</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {onSwitchView && (
            <>
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1120, 0.02);
                  onSwitchView('graph');
                }}
                className="px-2.5 py-1 rounded-lg bg-emerald-950/50 hover:bg-emerald-900/70 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
                title="Open Full-Viewport Graph Studio"
              >
                <Network size={11} />
                <span>Open Graph</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1120, 0.02);
                  onSwitchView('elements');
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-200 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
                title="Open Unified Element Forge Catalog"
              >
                <Box size={11} />
                <span className="hidden sm:inline">Element Forge</span>
              </button>
            </>
          )}
          {renderStageHandoff()}
        </div>
      </div>

      {/* ── TAB VIEWPORTS ── */}
      <div className="flex-1 flex overflow-hidden min-h-0 relative">
        {/* TAB 1: BRAINSTORM (Dual Scope: Story Scenario & World Elements + Guidance Gems) */}
        {currentTab === 'brainstorm' && (
          <BrainstormTab
            activeNode={activeNode}
            updateStory={updateStory}
          />
        )}

        {/* TAB 2: WRITE & AUTHOR (Text Canvas with AIME Co-Pilot & Drag-and-Drop) */}
        {currentTab === 'write' && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#090d16]">
              <StoryWeaver
              activeNode={activeNode}
              updateStory={updateStory}
              guidanceGems={typeof getActiveGemsText === 'function' ? getActiveGemsText() : ''}
              onSelectScenarioWorkspaceTab={onSelectTab}
              onSwitchView={onSwitchView}
              isSplitView={isSplitView}
              setIsSplitView={setIsSplitView}
              viewportSplit={viewportSplit}
              setViewportSplit={setViewportSplit}
              handleOpenAddModal={handleOpenAddModal}
              handleDeleteElement={handleDeleteElement}
              locationPath={locationPath}
              stageHandoff={renderStageHandoff()}
            />
          </div>
        )}

        {/* TAB 4: ELEMENTS (World Elements Palette with Drag-and-Drop to Prose & Link/Unlink Switch) */}
        {currentTab === 'elements' && (
          <ElementsTab
            activeNode={activeNode}
            onToggleElementLink={
              updateStory && activeNode?.id
                ? (elem, shouldLink) => {
                    if (isStoryReadOnly || !elem) return;
                    const elemIds = [elem.id, elem.moduleElementId].filter(Boolean);
                    const primaryId = elem.id || elem.moduleElementId;
                    if (!primaryId) return;

                    const existingLinked = Array.isArray(activeNode.linkedElements) ? activeNode.linkedElements : [];
                    const existingHub = Array.isArray(activeNode.assetHub) ? activeNode.assetHub : [];

                    if (shouldLink) {
                      const nextLinked = elemIds.some((id) => existingLinked.includes(id))
                        ? existingLinked
                        : [...existingLinked, primaryId];
                      const alreadyInHub = existingHub.some((entry) => {
                        const assetId = typeof entry === 'string' ? entry : entry?.assetId;
                        return assetId && elemIds.includes(assetId);
                      });
                      const nextHub = alreadyInHub
                        ? existingHub
                        : [
                            ...existingHub,
                            {
                              assetId: primaryId,
                              assetTitle: elem.title || elem.name || 'Untitled',
                              assetType: elem.type || 'Element',
                              importance: 'typical',
                              annotation: ''
                            }
                          ];
                      updateStory(activeNode.id, {
                        linkedElements: nextLinked,
                        assetHub: nextHub
                      });
                    } else {
                      const nextLinked = existingLinked.filter((id) => !elemIds.includes(id));
                      const nextHub = existingHub.filter((entry) => {
                        const assetId = typeof entry === 'string' ? entry : entry?.assetId;
                        return !assetId || !elemIds.includes(assetId);
                      });
                      const patch = {
                        linkedElements: nextLinked,
                        assetHub: nextHub
                      };
                      const currentContent = String(activeNode.content || '');
                      const strippedContent = stripElementMentionFromContent(currentContent, elem);
                      if (strippedContent !== currentContent) {
                        patch.content = strippedContent;
                      }
                      updateStory(activeNode.id, patch);
                    }
                  }
                : undefined
            }
          />
        )}

        {/* TAB 5: ASSET GRAPH (Interconnections with Optional Link Notes) */}
        {currentTab === 'graph' && (
          <WeaverGraphTab
            activeNode={activeNode}
            onSelectTab={onSelectTab}
            onSwitchView={onSwitchView}
          />
        )}

        {/* TAB 6: DYNAMIC STORY (Bicameral BASTION/AIME Engine) */}
        {currentTab === 'play' && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#080c14]">
            <Suspense fallback={<div className="flex-1 flex items-center justify-center text-purple-300 font-mono text-xs">Loading Dynamic Story Workspace...</div>}>
              <DynamicStoryWorkspace
                activeNode={activeNode}
                onSelectScenario={(id) => {
                  if (typeof setActiveScenarioId === 'function') setActiveScenarioId(id);
                }}
                onSwitchView={onSwitchView}
              />
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
}
