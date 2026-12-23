import React from 'react';
import StoryElementExtractorModal from '../../StoryElementExtractorModal';
import AimeGuidanceFlyout from '../../../../../components/StoryFoundry/AimeGuidanceFlyout';
import EditElementModal from '../../../ElementForge/EditElementModal';
import ArchitectIdeationModal from '../ArchitectIdeationModal';
import EpistemicPlayPanel from '../EpistemicPlayPanel';
import RevisionHistoryDrawer from './RevisionHistoryDrawer';

export function WeaverModalsHost({
  isExtractorModalOpen,
  setIsExtractorModalOpen,
  extractInitialText,
  activeNode,
  showToast,
  isAimeGuidanceOpen,
  setIsAimeGuidanceOpen,
  handleContentChange,
  content,
  editingWikiElement,
  setEditingWikiElement,
  handleSaveWikiElement,
  handleDeleteWikiElement,
  isIdeationModalOpen,
  setIsIdeationModalOpen,
  selectedIdeationType,
  characterData,
  handleCommitArchitectNode,
  isEpistemicPanelOpen,
  setIsEpistemicPanelOpen,
  elementsCatalog,
  isStoryReadOnly,
  handleInsertEpistemicToProse,
  isRevisionDrawerOpen,
  setIsRevisionDrawerOpen,
  handleCreateRevisionSnapshot,
  handleRestoreRevisionSnapshot
}) {
  return (
    <>
      <StoryElementExtractorModal
        isOpen={isExtractorModalOpen}
        onClose={() => setIsExtractorModalOpen(false)}
        initialText={extractInitialText}
        activeNode={activeNode}
        onCreated={(newElem) => {
          showToast(`✓ Component "${newElem.title}" registered to Omnicortex & Story!`);
        }}
      />

      {/* AIME Guidance Flyout for Story & Scenario Components */}
      {isAimeGuidanceOpen && (
        <AimeGuidanceFlyout
          isOpen={isAimeGuidanceOpen}
          onClose={() => setIsAimeGuidanceOpen(false)}
          targetType="Story"
          contextData={activeNode}
          onApplyGuidance={(suggestion) => {
            handleContentChange((content ? content + '<br/><br/>' : '') + `<p>${suggestion.replace(/\n\n/g, '</p><p>')}</p>`);
            showToast('✓ AIME guidance appended to Manuscript');
          }}
        />
      )}

      {/* In-Situ Element Forge Modal within Story Weaver Book */}
      {editingWikiElement && (
        <EditElementModal
          isOpen={!!editingWikiElement}
          onClose={() => setEditingWikiElement(null)}
          element={editingWikiElement}
          onSave={handleSaveWikiElement}
          onDelete={handleDeleteWikiElement}
        />
      )}

      {/* Architect Ideation Modal (Human-Guided Climax/Resolution & Sensory Flavor Layer) */}
      {isIdeationModalOpen && (
        <ArchitectIdeationModal
          isOpen={isIdeationModalOpen}
          onClose={() => setIsIdeationModalOpen(false)}
          activeNode={activeNode}
          initialNodeType={selectedIdeationType}
          folioCharacter={characterData}
          onCommitNode={handleCommitArchitectNode}
        />
      )}

      {/* Epistemic Play Panel (Terminal Hacking & Free-Form Interrogation) */}
      {isEpistemicPanelOpen && (
        <EpistemicPlayPanel
          isOpen={isEpistemicPanelOpen}
          onClose={() => setIsEpistemicPanelOpen(false)}
          activeOperative={characterData}
          activeNode={activeNode}
          elementsCatalog={elementsCatalog || []}
          isStoryReadOnly={isStoryReadOnly}
          onInsertToProse={handleInsertEpistemicToProse}
        />
      )}

      <RevisionHistoryDrawer
        isOpen={isRevisionDrawerOpen}
        onClose={() => setIsRevisionDrawerOpen(false)}
        revisions={activeNode?.revisions || []}
        currentContent={content}
        isStoryReadOnly={isStoryReadOnly}
        onCreateSnapshot={handleCreateRevisionSnapshot}
        onRestoreSnapshot={handleRestoreRevisionSnapshot}
      />
    </>
  );
}

export default WeaverModalsHost;
