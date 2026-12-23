/**
 * @file FoundryModalHost.jsx
 * @description Consolidated global modal host for StoryModule / ADE workspace.
 * Centralizes EditElementModal, SelectivePrintModal, ArtistHubModal, ModulePackageModal,
 * CronicleDeckModal, VttCompilerModal, FoundryLauncherModal, StoryFoundryGuideModal,
 * UserSettingsModal, and floating AIMEChatBox.
 */

import React, { Suspense } from 'react';
import { lazyWithRetry } from '../../../utils/lazyWithRetry';
import FoundryLauncherModal from '../../../components/StoryFoundry/FoundryLauncherModal';

const SelectivePrintModal = lazyWithRetry(() => import('../../../components/StoryFoundry/SelectivePrintModal'));
import { StoryFoundryGuideModal } from '../../../components/StoryFoundry/StoryFoundryGuideModal';
import { UserSettingsModal } from '../../../components/UserSettingsModal';
import AIMEChatBox from '../AIME/AIMEChatBox';
import { formatAimeProseToHtml } from '../AIME/aimeTextUtils';
import EditElementModal from '../ElementForge/EditElementModal';
import CronicleDeckModal from '../../../components/StoryFoundry/Cronicle/CronicleDeckModal';
import VttCompilerModal from '../../../components/StoryFoundry/VttCompilerModal';
import ModulePackageModal from '../../../components/StoryFoundry/ModulePackageModal';
import { ArtistHubModal } from '../../../components/StoryFoundry/ArtistHubModal';
import CommandPaletteModal from './CommandPaletteModal';
import NarrativeLayersModal from './NarrativeLayersModal';
import { generateScratchbookMarkdown } from './scratchbookService';
import { persistAdeElement } from '../../../utils/adeElementPersistence';
import { useAuth } from '../../../context/AuthContext';
import { buildArtistConceptPatch } from '../../../services/artistHubFramework';
import { hydrateModuleIntoCampaign } from '../../../services/modulePackageService';
import { buildUnifiedAdeCatalog } from '../../../utils/cortexAdeAssetBridge';
import { useAdeStore } from '../store/adeStore';
import CronicleDeltaBadge from '../../../components/StoryFoundry/Cronicle/CronicleDeltaBadge';
import { sanitizeScenarioForOperator, stripGmSecretHtmlBlocks } from '../../../utils/gmSecretSanitizer';

export default function FoundryModalHost({
  modals = {},
  setModal,
  cronicleInitialMode,
  editingModalElement,
  setEditingModalElement,
  elementEditorMode,
  elementEditorInitialSeed,
  activeNode,
  activeMap,
  universeState,
  layerStack = null,
  storyCatalog = [],
  publicStoryCatalog = [],
  allElementsCatalog = [],
  elementsCatalog = [],
  dbData = {},
  folioRoster = [],
  publicPersonas = [],
  cronicle,
  getActiveGemsText,
  updateSavedElement,
  deleteSavedElement,
  saveEntry,
  deleteEntry,
  saveCurrentToRoster,
  isAdmin: propIsAdmin,
  showToast,
  addMap,
  updateMap,
  addStory,
  updateStory,
  setActiveMapId,
  setActiveScenarioId,
  setGalleryModifiers,
  saveStageManifest,
  saveDynamicStorySession,
  updateCreativeState,
  updateCronicle,
  updateStoryLayers,
  setParentStory,
  mountParallelLayer,
  unmountParallelLayer,
  toggleParallelLayerActive,
  mountChildLayer,
  unmountChildLayer,
  createChildStory,
  openStory,
  acceptPendingDelta,
  acceptAllPendingDeltas,
  rejectPendingDelta,
  clearPendingDeltas,
  onSwitchView,
  onToggleSplitView,
  isStoryReadOnly = false
}) {
  const { isAdmin: authIsAdmin = false } = useAuth() || {};
  const isAdmin = Boolean(propIsAdmin ?? authIsAdmin);
  const perspectiveMode = useAdeStore((s) => s.perspectiveMode);
  const isOperatorMode = perspectiveMode === 'operator';
  const isCatalogOpen = Boolean(modals.catalog);
  const isPrintModalOpen = Boolean(modals.print);
  const isArtistHubOpen = Boolean(modals.artistHub);
  const isGuideOpen = Boolean(modals.guide);
  const isSettingsOpen = Boolean(modals.settings);
  const isCronicleOpen = Boolean(modals.cronicle);
  const isCompilerOpen = Boolean(modals.compiler);
  const isEditElementModalOpen = Boolean(modals.editElement);
  const isFloatingAimeOpen = Boolean(modals.floatingAime);
  const isModuleExportOpen = Boolean(modals.moduleExport);
  const isModuleImportOpen = Boolean(modals.moduleImport);
  const isCommandPaletteOpen = Boolean(modals.commandPalette);
  const isLayersModalOpen = Boolean(modals.layers);

  const unifiedCatalogForExport = React.useMemo(() => {
    if (!isModuleExportOpen && !isModuleImportOpen) return elementsCatalog;
    return buildUnifiedAdeCatalog({
      elementsCatalog,
      dbData,
      folioRoster,
      publicPersonas
    });
  }, [isModuleExportOpen, isModuleImportOpen, elementsCatalog, dbData, folioRoster, publicPersonas]);

  React.useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setModal?.('commandPalette', !isCommandPaletteOpen);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [isCommandPaletteOpen, setModal]);

  React.useEffect(() => {
    const handleCloseFloatingAime = () => setModal?.('floatingAime', false);
    window.addEventListener('close-floating-aime', handleCloseFloatingAime);
    return () => window.removeEventListener('close-floating-aime', handleCloseFloatingAime);
  }, [setModal]);

  React.useEffect(() => {
    if (isFloatingAimeOpen) {
      window.dispatchEvent(new CustomEvent('close-bastion-drawer'));
    }
  }, [isFloatingAimeOpen]);

  const handleInsertFloatingAimeText = (rawText) => {
    if (isStoryReadOnly) {
      showToast?.({ type: 'warning', text: 'Read-only mode active: unlock editing to insert prose.' });
      return;
    }
    if (!activeNode?.id || typeof updateStory !== 'function') {
      showToast?.({ type: 'warning', text: 'Select a scenario node before inserting prose.' });
      return;
    }
    const htmlChunk = formatAimeProseToHtml(rawText);
    if (!htmlChunk) return;
    const nextContent = `${activeNode.content || ''}${htmlChunk}`;
    updateStory(activeNode.id, { content: nextContent });
    showToast?.({ type: 'success', text: `Inserted AIME prose into "${activeNode.title || 'Scenario'}"` });
  };

  return (
    <>
      {isFloatingAimeOpen && (() => {
        const safeActiveNode = isOperatorMode && activeNode
          ? sanitizeScenarioForOperator(activeNode)
          : activeNode;
        const safeCatalog = isOperatorMode
          ? (elementsCatalog || []).filter((el) => el && !el.isHidden && !el.isGmOnly && el.fields?.playerVisible !== false)
          : (elementsCatalog || []);
        const rawCronicle = universeState?.cronicle || cronicle || null;
        const safeCronicle = isOperatorMode && rawCronicle
          ? {
              ...rawCronicle,
              gmNotes: undefined,
              secrets: undefined,
              gmSecrets: undefined,
              architectNotes: undefined,
              entries: Array.isArray(rawCronicle.entries)
                ? rawCronicle.entries.filter((e) => e && !e.isHidden && !e.isGmOnly)
                : rawCronicle.entries,
              pendingDeltas: Array.isArray(rawCronicle.pendingDeltas)
                ? rawCronicle.pendingDeltas.filter((d) => d && !d.isHidden && !d.isGmOnly)
                : rawCronicle.pendingDeltas
            }
          : rawCronicle;
        const safeUniverseForScratchbook = isOperatorMode && universeState
          ? {
              ...universeState,
              scenarios: (universeState.scenarios || [])
                .filter((s) => s && !s.isHidden && !s.isGmOnly)
                .map(sanitizeScenarioForOperator)
            }
          : universeState;
        const rawScratchbook = generateScratchbookMarkdown(safeUniverseForScratchbook, safeCatalog);
        const safeScratchbook = isOperatorMode ? stripGmSecretHtmlBlocks(rawScratchbook) : rawScratchbook;

        return (
          <AIMEChatBox
            onClose={() => setModal('floatingAime', false)}
            activeNode={safeActiveNode}
            onInsertText={handleInsertFloatingAimeText}
            contextData={{
              universeState: safeUniverseForScratchbook,
              projectName: universeState?.projectName || 'Tangent Universe',
              activeNode: safeActiveNode
                ? {
                    id: safeActiveNode.id,
                    title: safeActiveNode.title,
                    type: safeActiveNode.type,
                    content: safeActiveNode.content,
                    fields: safeActiveNode.fields
                  }
                : null,
              guidanceGems: typeof getActiveGemsText === 'function' ? getActiveGemsText() : '',
              outline: universeState?.creativeState?.storyOutline || '',
              sceneBeats: universeState?.creativeState?.sceneBeats || '',
              draft: universeState?.creativeState?.storyDraft || '',
              customCatalog: safeCatalog,
              scratchbook: safeScratchbook,
              cronicle: safeCronicle,
              operatorSafe: isOperatorMode,
              excludeGmSecrets: isOperatorMode
            }}
          />
        );
      })()}

      {isEditElementModalOpen && (
        <EditElementModal
          isOpen={isEditElementModalOpen}
          onClose={() => {
            setModal('editElement', false);
            setEditingModalElement(null);
          }}
          element={editingModalElement}
          initialMode={elementEditorMode}
          initialSeedTab={elementEditorInitialSeed || 'spark'}
          activeScenario={activeNode}
          onSave={async (savedElem, options = {}) => {
            const res = await persistAdeElement({
              element: savedElem,
              elementsCatalog,
              updateSavedElement,
              saveEntry,
              saveCurrentToRoster,
              showToast,
              isStoryReadOnly: Boolean(isStoryReadOnly),
              fromEditModal: true,
              isAdmin,
              activeStoryId: universeState?.id || null
            });
            if (!res) return null;
            if (options?.closeAfter !== false) {
              setModal('editElement', false);
              setEditingModalElement(null);
            }
            return res;
          }}
          onDelete={async (elementId) => {
            if (isStoryReadOnly) {
              showToast?.({ type: 'warning', text: 'Read-only mode active: unlock editing to remove elements.' });
              return false;
            }
            if (typeof deleteSavedElement === 'function' && elementId) {
              const ok = await deleteSavedElement(elementId);
              if (ok === false) return false;
            }
            setModal('editElement', false);
            setEditingModalElement(null);
            return true;
          }}
          onDeleteCortex={
            isAdmin && typeof deleteEntry === 'function'
              ? (el) => deleteEntry(el?.dbmId || el?.fields?.dbmId || el?.fields?.dbmRef, el?.dbmCategory || el?.fields?.dbmCategory)
              : undefined
          }
        />
      )}

      {isCatalogOpen && (
        <FoundryLauncherModal
          isOpen={isCatalogOpen}
          onClose={() => setModal('catalog', false)}
          initialTab="stories"
        />
      )}

      {isPrintModalOpen && (
        <Suspense fallback={null}>
          <SelectivePrintModal
            isOpen={isPrintModalOpen}
            onClose={() => setModal('print', false)}
            universeState={universeState}
            elementsCatalog={elementsCatalog}
            activeScenario={activeNode}
            activeMap={activeMap}
            defaultOperatorSafeMode={perspectiveMode === 'operator'}
          />
        </Suspense>
      )}

      {isGuideOpen && (
        <StoryFoundryGuideModal
          isOpen={isGuideOpen}
          onClose={() => setModal('guide', false)}
        />
      )}

      {isSettingsOpen && (
        <UserSettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setModal('settings', false)}
        />
      )}

      {isCronicleOpen && (
        <CronicleDeckModal
          isOpen={isCronicleOpen}
          onClose={() => setModal('cronicle', false)}
          initialMode={cronicleInitialMode}
        />
      )}

      {isCompilerOpen && (
        <VttCompilerModal
          isOpen={isCompilerOpen}
          onClose={() => setModal('compiler', false)}
          activeScenario={activeNode}
        />
      )}

      {isArtistHubOpen && (
        <ArtistHubModal
          isOpen={isArtistHubOpen}
          onClose={() => setModal('artistHub', false)}
          onApplyAsset={(asset) => {
            if (isStoryReadOnly) {
              showToast?.({ type: 'warning', text: 'Read-only mode active: unlock editing to apply Artist Hub art.' });
              return;
            }
            if (editingModalElement?.id) {
              updateSavedElement?.(editingModalElement.id, {
                ...editingModalElement,
                ...buildArtistConceptPatch(editingModalElement, asset)
              });
              showToast?.({
                type: 'success',
                text: `Applied Artist Hub concept to "${editingModalElement.title || 'element'}".`
              });
              return;
            }
            if (activeNode?.id) {
              updateStory?.(activeNode.id, buildArtistConceptPatch(activeNode, asset, { fillContent: true }));
              showToast?.({
                type: 'success',
                text: `Applied Artist Hub concept to "${activeNode.title || 'story node'}".`
              });
              return;
            }
            if (asset?.prompt) {
              navigator?.clipboard?.writeText?.(asset.prompt)?.catch?.(() => {});
            }
            showToast?.({
              type: 'info',
              text: 'Artist Hub concept copied to clipboard (select a story node or element to attach directly).'
            });
          }}
          initialPrompt={
            editingModalElement?.title
              ? `${editingModalElement.title} (${editingModalElement.type || 'Element'})`
              : activeNode?.title
              ? `${activeNode.title}`
              : ''
          }
          elementContext={editingModalElement || activeNode || null}
        />
      )}

      {(isModuleExportOpen || isModuleImportOpen) && (
        <ModulePackageModal
          isOpen={isModuleExportOpen || isModuleImportOpen}
          onClose={() => {
            setModal('moduleExport', false);
            setModal('moduleImport', false);
          }}
          initialMode={isModuleExportOpen ? 'export' : 'import'}
          universeState={universeState}
          elementsCatalog={elementsCatalog}
          unifiedCatalog={unifiedCatalogForExport}
          onImportPackage={(pkg) => {
            if (isStoryReadOnly) {
              showToast?.({ type: 'warning', text: 'Read-only story: clone project to import module packages.' });
              return;
            }
            if (pkg) {
              hydrateModuleIntoCampaign(pkg, {
                addMap,
                updateMap,
                addStory,
                updateStory,
                updateCreativeState,
                updateCronicle,
                updateStoryLayers,
                existingMaps: universeState?.maps || [],
                existingScenarios: universeState?.scenarios || [],
                existingElements: elementsCatalog || [],
                addSavedElement: (el) => {
                  const elemId = el?.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
                  return updateSavedElement(elemId, { ...el, id: elemId });
                },
                setActiveMapId,
                setActiveScenarioId,
                setGalleryModifiers,
                saveStageManifest,
                saveDynamicStorySession
              });
            }
          }}
        />
      )}

      {isCommandPaletteOpen && (
        <CommandPaletteModal
          isOpen={isCommandPaletteOpen}
          onClose={() => setModal('commandPalette', false)}
          universeState={universeState}
          elementsCatalog={elementsCatalog}
          isStoryReadOnly={isStoryReadOnly}
          onSelectScenario={(scId) => setActiveScenarioId?.(scId)}
          onEditElement={(el) => useAdeStore.getState().openGuidedElementCreator({ element: el, mode: 'sheet' })}
          onOpenNewElement={() => useAdeStore.getState().openGuidedElementCreator({ mode: 'guided' })}
          onSelectMap={(mapId) => setActiveMapId?.(mapId)}
          onSwitchView={onSwitchView}
          onToggleSplitView={onToggleSplitView}
          onOpenModal={(key) => setModal(key, true)}
        />
      )}

      {isLayersModalOpen && (
        <NarrativeLayersModal
          isOpen={isLayersModalOpen}
          onClose={() => setModal('layers', false)}
          universeState={universeState}
          layerStack={layerStack}
          storyCatalog={storyCatalog}
          publicStoryCatalog={publicStoryCatalog}
          allElementsCatalog={allElementsCatalog}
          isStoryReadOnly={Boolean(isStoryReadOnly)}
          onUpdateStoryLayers={updateStoryLayers}
          onSetParentStory={setParentStory}
          onMountParallelLayer={mountParallelLayer}
          onUnmountParallelLayer={unmountParallelLayer}
          onToggleParallelLayerActive={toggleParallelLayerActive}
          onMountChildLayer={mountChildLayer}
          onUnmountChildLayer={unmountChildLayer}
          onCreateChildStory={createChildStory}
          onOpenStory={openStory}
        />
      )}

      {!isStoryReadOnly && (cronicle?.pendingDeltas?.length > 0) && (
        <CronicleDeltaBadge
          pendingDeltas={cronicle.pendingDeltas}
          onAcceptDelta={acceptPendingDelta}
          onAcceptAll={acceptAllPendingDeltas}
          onRejectDelta={rejectPendingDelta}
          onClearAll={clearPendingDeltas}
          onOpenCronicleModal={() => setModal('cronicle', true)}
        />
      )}
    </>
  );
}
