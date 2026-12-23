import { useCallback, useEffect } from 'react';
import { attachCreatorTag } from '../../utils/creatorUtils';
import { showToast } from '../ToastContext';
import { moveNodeInTree, reorderNodeSiblings, reorderRelativeNode } from '../../utils/scenarioTreeEngine.js';
import { DEFAULT_CREATIVE_STATE, formatExportFilename } from './campaignConstants';

export function useCampaignScenariosSlice(shared) {
  const {
    universeState,
    setUniverseState,
    universeStateRef,
    activeScenarioId,
    setActiveScenarioId,
    setIsDirty,
    isStoryReadOnlyRef,
    currentUserRef,
    treeHistoryRef
  } = shared;

  const scenarios = universeState?.scenarios;
  const creativeState = universeState?.creativeState;
  const dynamicStorySessions = universeState?.dynamicStorySessions;

  // Sync tree history on first universeState load
  useEffect(() => {
    if (Array.isArray(scenarios) && scenarios.length > 0) {
      if (treeHistoryRef.current.present.length === 0) {
        treeHistoryRef.current.reset(scenarios);
      }
    }
  }, [scenarios, treeHistoryRef]);

  const handleSaveStory = useCallback(() => {
    const curr = universeStateRef.current;
    const storyData = { type: "TangentStoryModule", version: "2.0", scenarios: curr?.scenarios || [] };
    const blob = new Blob([JSON.stringify(storyData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = formatExportFilename(curr?.projectName, 'story', 'json');
    a.click();
    URL.revokeObjectURL(url);
  }, [universeStateRef]);

  const handleLoadStory = useCallback((file) => {
    if (isStoryReadOnlyRef.current || !file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      if (isStoryReadOnlyRef.current) return;
      try {
        const data = JSON.parse(event.target.result);
        let loadedStories = [];
        if (data.type === "TangentStoryModule" || data.type === "TangentScenarioModule") {
          loadedStories = data.scenarios || data.stories || [];
        } else if (Array.isArray(data)) {
          loadedStories = data;
        } else if (data.scenarios || data.stories) {
          loadedStories = data.scenarios || data.stories;
        }

        if (loadedStories.length > 0) {
          treeHistoryRef.current?.reset(loadedStories);
          setUniverseState(prev => ({ ...prev, scenarios: loadedStories }));
          setActiveScenarioId(loadedStories[0].id);
        } else {
          showToast({ type: 'warning', text: "No stories found in file." });
        }
      } catch (error) {
        console.error("Failed to load story file:", error);
        showToast({ type: 'error', text: "Invalid story file." });
      }
    };
    reader.readAsText(file);
  }, [isStoryReadOnlyRef, treeHistoryRef, setUniverseState, setActiveScenarioId]);

  const addScenario = useCallback((rawScenario, parentId = null) => {
    if (isStoryReadOnlyRef.current) return;
    const newScenario = attachCreatorTag(rawScenario, localStorage.getItem('userHandle'), currentUserRef.current);
    setIsDirty(true);
    setUniverseState(prev => {
      if (!parentId) return { ...prev, scenarios: [...prev.scenarios, newScenario] };
      const insertRecursive = (nodes) =>
        nodes.map(node => {
          if (node.id === parentId) return { ...node, children: [...(node.children || []), newScenario] };
          if (node.children && node.children.length > 0) return { ...node, children: insertRecursive(node.children) };
          return node;
        });
      return { ...prev, scenarios: insertRecursive(prev.scenarios) };
    });
    setActiveScenarioId(newScenario.id);
  }, [isStoryReadOnlyRef, currentUserRef, setIsDirty, setUniverseState, setActiveScenarioId]);

  const updateScenario = useCallback((id, updates) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const updateRecursive = (nodes) =>
        nodes.map(node => {
          if (node.id === id) return { ...node, ...updates };
          if (node.children && node.children.length > 0) return { ...node, children: updateRecursive(node.children) };
          return node;
        });
      return { ...prev, scenarios: updateRecursive(prev.scenarios) };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const deleteScenario = useCallback((id) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const deleteRecursive = (nodes) =>
        nodes.filter(node => node.id !== id).map(node => ({
          ...node,
          children: node.children ? deleteRecursive(node.children) : []
        }));
      return { ...prev, scenarios: deleteRecursive(prev.scenarios) };
    });
    setActiveScenarioId(prev => (prev === id ? null : prev));
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState, setActiveScenarioId]);

  const undoScenarioTree = useCallback(() => {
    if (isStoryReadOnlyRef.current) return;
    if (!treeHistoryRef.current.canUndo) {
      showToast('No undo history available for scenario hierarchy.', 'info');
      return;
    }
    const previous = treeHistoryRef.current.undo();
    if (previous) {
      setUniverseState(prev => ({ ...prev, scenarios: previous }));
      showToast('Undid scenario hierarchy change.', 'success');
    }
  }, [isStoryReadOnlyRef, treeHistoryRef, setUniverseState]);

  const redoScenarioTree = useCallback(() => {
    if (isStoryReadOnlyRef.current) return;
    if (!treeHistoryRef.current.canRedo) {
      showToast('No redo history available for scenario hierarchy.', 'info');
      return;
    }
    const next = treeHistoryRef.current.redo();
    if (next) {
      setUniverseState(prev => ({ ...prev, scenarios: next }));
      showToast('Redid scenario hierarchy change.', 'success');
    }
  }, [isStoryReadOnlyRef, treeHistoryRef, setUniverseState]);

  const moveScenario = useCallback((nodeId, targetParentId) => {
    if (isStoryReadOnlyRef.current || nodeId === targetParentId) return;
    setUniverseState(prev => {
      treeHistoryRef.current.push(prev.scenarios);
      return { ...prev, scenarios: moveNodeInTree(prev.scenarios, nodeId, targetParentId) };
    });
  }, [isStoryReadOnlyRef, setUniverseState, treeHistoryRef]);

  const reorderScenario = useCallback((nodeId, direction) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => {
      treeHistoryRef.current.push(prev.scenarios);
      return { ...prev, scenarios: reorderNodeSiblings(prev.scenarios, nodeId, direction) };
    });
  }, [isStoryReadOnlyRef, setUniverseState, treeHistoryRef]);

  const reorderRelativeScenario = useCallback((draggedId, targetId, pos) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => {
      treeHistoryRef.current.push(prev.scenarios);
      return { ...prev, scenarios: reorderRelativeNode(prev.scenarios, draggedId, targetId, pos) };
    });
  }, [isStoryReadOnlyRef, setUniverseState, treeHistoryRef]);

  const saveDynamicStorySession = useCallback((session) => {
    if (isStoryReadOnlyRef.current || !session || !session.id) return;
    const nowIso = new Date().toISOString();
    const nextSession = { ...session, dbmSyncStatus: 'standalone', updatedAt: session.updatedAt || nowIso };
    setUniverseState(prev => {
      const existing = prev.dynamicStorySessions && typeof prev.dynamicStorySessions === 'object'
        ? prev.dynamicStorySessions
        : {};
      return {
        ...prev,
        dynamicStorySessions: { ...existing, [nextSession.id]: nextSession },
        updatedAt: nowIso
      };
    });
    setIsDirty(true);
  }, [isStoryReadOnlyRef, setUniverseState, setIsDirty]);

  const deleteDynamicStorySession = useCallback((sessionId) => {
    if (isStoryReadOnlyRef.current || !sessionId) return;
    const nowIso = new Date().toISOString();
    setUniverseState(prev => {
      const existing = prev.dynamicStorySessions && typeof prev.dynamicStorySessions === 'object'
        ? prev.dynamicStorySessions
        : {};
      if (!(sessionId in existing)) return prev;
      const next = { ...existing };
      delete next[sessionId];
      return { ...prev, dynamicStorySessions: next, updatedAt: nowIso };
    });
    setIsDirty(true);
  }, [isStoryReadOnlyRef, setUniverseState, setIsDirty]);

  const updateCreativeState = useCallback((updates) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => ({
      ...prev,
      creativeState: { ...(prev.creativeState || { ...DEFAULT_CREATIVE_STATE }), ...updates }
    }));
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const updateGems = useCallback((gems) => updateCreativeState({ gems }), [updateCreativeState]);
  const updateStoryCards = useCallback((storyCards) => updateCreativeState({ storyCards }), [updateCreativeState]);
  const updateOutline = useCallback((storyOutline) => updateCreativeState({ storyOutline }), [updateCreativeState]);
  const updateSceneBeats = useCallback((sceneBeats) => updateCreativeState({ sceneBeats }), [updateCreativeState]);
  const updateDraft = useCallback((storyDraft) => updateCreativeState({ storyDraft }), [updateCreativeState]);
  const updateLinkedElements = useCallback((linkedElements) => updateCreativeState({ linkedElements }), [updateCreativeState]);
  const getActiveGemsText = useCallback(() => universeStateRef.current?.creativeState?.gems?.join(', ') || '', [universeStateRef]);

  return {
    scenarios,
    creativeState,
    dynamicStorySessions,
    activeScenarioId,
    canUndoScenarioTree: treeHistoryRef.current.canUndo,
    canRedoScenarioTree: treeHistoryRef.current.canRedo,
    actions: {
      handleSaveStory,
      handleLoadStory,
      handleSaveScenario: handleSaveStory,
      handleLoadScenario: handleLoadStory,
      addStory: addScenario,
      addScenario,
      updateStory: updateScenario,
      updateScenario,
      deleteStory: deleteScenario,
      deleteScenario,
      moveStory: moveScenario,
      moveScenario,
      reorderStory: reorderScenario,
      reorderScenario,
      reorderRelativeScenario,
      undoScenarioTree,
      redoScenarioTree,
      saveDynamicStorySession,
      deleteDynamicStorySession,
      updateCreativeState,
      updateGems,
      updateStoryCards,
      updateOutline,
      updateSceneBeats,
      updateDraft,
      updateLinkedElements,
      getActiveGemsText
    }
  };
}
