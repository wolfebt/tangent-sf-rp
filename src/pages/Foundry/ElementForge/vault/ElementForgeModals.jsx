import React from 'react';
import { ArtistHubModal } from '../../../../components/StoryFoundry/ArtistHubModal';
import { showToast } from '../../../../context/ToastContext';
import { buildArtistConceptPatch } from '../../../../services/artistHubFramework';
import { persistAdeElement } from '../../../../utils/adeElementPersistence.js';
import { AimeGuidanceFlyout } from '../../../../components/StoryFoundry/AimeGuidanceFlyout';
import { DbmBulkPinModal } from '../components/DbmBulkPinModal';
import { IngestionFrameworkModal } from '../components/IngestionFrameworkModal';
import { SourceCollectionAssignModal } from '../components/SourceCollectionAssignModal';
import EditElementModal from '../EditElementModal';

export function ElementForgeModals({
  isArtistHubOpen,
  setIsArtistHubOpen,
  isStoryReadOnly,
  activeType,
  activePropertySubcategory,
  activePersonaSource,
  activeMetaphysicsSubcategory,
  searchTerm,
  elementsCatalog,
  updateSavedElement,
  saveEntry,
  saveCurrentToRoster,
  isAdmin,
  universeState,
  isAimeFlyoutOpen,
  setIsAimeFlyoutOpen,
  filteredElements,
  isDbmImportOpen,
  setIsDbmImportOpen,
  matchingDbmItems,
  dbmSearchTerm,
  setDbmSearchTerm,
  selectedDbmIds,
  setSelectedDbmIds,
  handleImportSelectedDbm,
  isIngestionGuideOpen,
  setIsIngestionGuideOpen,
  isSourceAssignOpen,
  setIsSourceAssignOpen,
  EMPTY_ARRAY,
  catalogFacets,
  handleApplySourceCollection,
  isEditModalOpen,
  setIsEditModalOpen,
  setSelectedElement,
  selectedElement,
  handleSave,
  handleDeleteAsset,
  deleteSavedElement,
  dbmDeleteEntry,
  modalInitialMode,
  modalInitialSeedTab,
  activeScenario
}) {
  return (
    <>
      {isArtistHubOpen && (
        <ArtistHubModal
          isOpen={isArtistHubOpen}
          onClose={() => setIsArtistHubOpen(false)}
          onApplyAsset={async (asset) => {
            if (isStoryReadOnly) {
              showToast?.({ type: 'warning', text: 'Read-only story: unlock or clone this project before applying Artist Hub art.' });
              return;
            }
            const seedSubcategory =
              activeType === 'Property'
                ? (activePropertySubcategory !== 'all' ? activePropertySubcategory : 'gear')
                : undefined;
            const seedPersonaTrack =
              activeType === 'Persona'
                ? (activePersonaSource !== 'all' ? activePersonaSource : 'story')
                : undefined;
            const seedMetaphysicsSub =
              activeType === 'Metaphysics'
                ? (activeMetaphysicsSubcategory !== 'all' ? activeMetaphysicsSubcategory : 'invocations')
                : undefined;
            const newId = `elem_${Date.now()}`;
            const title =
              asset?.sections?.subject?.trim()?.slice(0, 60) ||
              searchTerm?.trim() ||
              `${activeType} Concept`;
            const baseElem = {
              id: newId,
              title,
              type: activeType,
              ...(seedSubcategory ? { propertySubcategory: seedSubcategory } : {}),
              ...(seedPersonaTrack ? { personaSubcategory: seedPersonaTrack } : {}),
              ...(seedMetaphysicsSub ? { metaphysicsSubcategory: seedMetaphysicsSub } : {}),
              content: asset?.prompt || '',
              fields: {
                ...(seedSubcategory ? { propertySubcategory: seedSubcategory, itemCategory: seedSubcategory } : {}),
                ...(seedPersonaTrack ? { personaSubcategory: seedPersonaTrack } : {}),
                ...(seedMetaphysicsSub ? { metaphysicsSubcategory: seedMetaphysicsSub } : {})
              },
              createdAt: new Date().toISOString()
            };
            const nextElem = {
              ...baseElem,
              ...buildArtistConceptPatch(baseElem, asset, { fillContent: true })
            };
            const persisted = await persistAdeElement({
              element: nextElem,
              elementsCatalog,
              updateSavedElement,
              saveEntry,
              saveCurrentToRoster,
              showToast,
              isStoryReadOnly: Boolean(isStoryReadOnly),
              fromEditModal: false,
              isAdmin: Boolean(isAdmin),
              activeStoryId: universeState?.id || null
            });
            if (persisted) {
              showToast?.({
                type: 'success',
                text: `Saved Artist Hub concept "${title}" to ${activeType} Forge.`
              });
            }
          }}
          initialPrompt={searchTerm ? `${searchTerm}` : ''}
          elementContext={{ type: activeType }}
        />
      )}

      {/* AIME Guidance Flyout */}
      {isAimeFlyoutOpen && (
        <AimeGuidanceFlyout
          isOpen={isAimeFlyoutOpen}
          onClose={() => setIsAimeFlyoutOpen(false)}
          targetType={activeType === 'Persona' ? 'Persona' : 'Story'}
          contextData={{
            category: activeType,
            catalogCount: filteredElements.length,
            sampleTitles: filteredElements.slice(0, 5).map(e => e.title)
          }}
        />
      )}

      {/* Omnicortex DBM Bulk Pin Modal (Read-only copy into Story Module) */}
      <DbmBulkPinModal
        isOpen={isDbmImportOpen}
        onClose={() => setIsDbmImportOpen(false)}
        activeType={activeType}
        matchingDbmItems={matchingDbmItems}
        elementsCatalog={elementsCatalog}
        searchTerm={dbmSearchTerm}
        onChangeSearchTerm={setDbmSearchTerm}
        selectedIds={selectedDbmIds}
        onChangeSelectedIds={setSelectedDbmIds}
        isStoryReadOnly={isStoryReadOnly}
        onImportSelected={handleImportSelectedDbm}
      />

      {/* Ingestion Framework & Template Modal */}
      {isIngestionGuideOpen && (
        <IngestionFrameworkModal
          isOpen={isIngestionGuideOpen}
          onClose={() => setIsIngestionGuideOpen(false)}
          initialType={activeType}
        />
      )}

      {/* Bulk Source / Collection Assignment Modal */}
      <SourceCollectionAssignModal
        isOpen={isSourceAssignOpen}
        onClose={() => setIsSourceAssignOpen(false)}
        elementsCatalog={elementsCatalog || EMPTY_ARRAY}
        activeType={activeType}
        availableCollections={catalogFacets.sourceCollections || EMPTY_ARRAY}
        isStoryReadOnly={isStoryReadOnly}
        onApplyCollection={handleApplySourceCollection}
      />

      {/* Edit Modal (Dual-Mode Guided + Sheet Studio) */}
      {isEditModalOpen && (
        <EditElementModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedElement(null);
          }}
          element={selectedElement}
          onSave={handleSave}
          onDelete={(id) => (selectedElement ? handleDeleteAsset(selectedElement) : deleteSavedElement(id))}
          onDeleteCortex={
            isAdmin && typeof dbmDeleteEntry === 'function'
              ? (el) => dbmDeleteEntry(el?.dbmId || el?.fields?.dbmId || el?.fields?.dbmRef, el?.dbmCategory || el?.fields?.dbmCategory)
              : undefined
          }
          initialMode={modalInitialMode}
          initialSeedTab={modalInitialSeedTab}
          activeScenario={activeScenario}
        />
      )}
    </>
  );
}

export default ElementForgeModals;
