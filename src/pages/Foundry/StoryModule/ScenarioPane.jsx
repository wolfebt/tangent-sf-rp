/**
 * @file ScenarioPane.jsx
 * @description Master 3-Zone Glass-Cockpit Scenario Workspace for the Adventure Development Environment (ADE).
 * Orchestrates:
 *   - Zone 1 (Left Outliner Rail): ScenarioOutlinerRail (Scenarios hierarchy & World Elements dual-tab)
 *   - Zone 2 (Center Stage): ScenarioCanvasSwitch (Weaver, Tactical Stage, Split Stage, OSR Spread, Interactive)
 *   - Zone 3 (Right Cockpit Dock): ScenarioCockpitDockPanel (Inspector, Tactical, Elements, AIME)
 *   - Modals: AddElementModal, CreateScenarioModal, EditElementModal
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useStory } from '../../../context/CampaignContext';
import { useToast } from '../../../context/ToastContext';
import CreateScenarioModal from './CreateScenarioModal';
import { AddElementModal, getBreadcrumbPath, ScenarioOutlinerRail } from './ScenarioOutlinerTree';
import { ScenarioCockpitDockPanel } from './ScenarioCockpitDock';
import { useAdeStore } from '../store/adeStore';
import { useShallow } from 'zustand/react/shallow';
import { useWaypointEngine } from '../hooks/useWaypointEngine';
import { createBlankCanvas, getStarterMapsCollection } from '../../../components/VTT/stage/defaultMaps';
import { useEngineStore, selectAllFusedTokens } from '../../../engine/state/VolatileSharder.ts';
import { v4 as uuidv4 } from 'uuid';
import { useScenarioOperations } from './panels/useScenarioOperations';
import ScenarioCanvasSwitch from './panels/ScenarioCanvasSwitch';
import { normalizeElementType } from '../ElementForge/elementSchemas';

export default function ScenarioPane({ 
  onSwitchTab, 
  onSwitchView, 
  onOpenCatalog,
  scenarioWorkspaceTab: propWorkspaceTab,
  onSelectScenarioWorkspaceTab: propSetWorkspaceTab,
  isTreeExpanded = true,
  onToggleTreeExpanded,
  isRightDockOpen = true,
  onToggleRightDock,
  activeCockpitDeck = 'inspector',
  onSelectCockpitDeck,
  onOpenGems,
  onOpenPrintModal,
  onSelectScenario
}) {
  const { 
    universeState, 
    setUniverseState, 
    activeScenarioId, 
    setActiveScenarioId, 
    addStory, 
    updateStory, 
    deleteStory, 
    moveStory, 
    reorderRelativeScenario, 
    triggerStorySave, 
    addMap, 
    updateMap,
    activeMapId,
    setActiveMapId, 
    elementsCatalog, 
    mapsCatalog,
    updateSavedElement,
    deleteSavedElement,
    applyCronicleDelta,
    cronicle,
    isStoryReadOnly = false
  } = useStory();

  const rawSelectScenario = onSelectScenario || setActiveScenarioId;
  const effectiveSelectScenario = (id) => {
    if (rawSelectScenario) rawSelectScenario(id);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      useAdeStore.getState().setIsTreeExpanded(false);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      useAdeStore.getState().setIsTreeExpanded(false);
      useAdeStore.getState().setIsRightDockOpen(false);
    }
  }, []);

  // Mutual exclusion between left Outliner and right Cockpit Dock on < 1024px viewports
  const prevTreeRef = useRef(isTreeExpanded);
  const prevDockRef = useRef(isRightDockOpen);
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      if (isTreeExpanded && !prevTreeRef.current && isRightDockOpen) {
        useAdeStore.getState().setIsRightDockOpen(false);
      } else if (isRightDockOpen && !prevDockRef.current && isTreeExpanded) {
        useAdeStore.getState().setIsTreeExpanded(false);
      }
    }
    prevTreeRef.current = isTreeExpanded;
    prevDockRef.current = isRightDockOpen;
  }, [isTreeExpanded, isRightDockOpen]);

  const { toast } = useToast();

  // Internal modal & content state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScenarioModalOpen, setIsScenarioModalOpen] = useState(false);
  const [modalParentId, setModalParentId] = useState(null);
  const [localContent, setLocalContent] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [outlinerTab, setOutlinerTab] = useState('scenarios');
  const [outlinerElementTypeFilter, setOutlinerElementTypeFilter] = useState('All');
  const [elementSearch, setElementSearch] = useState('');
  const [selectedElementTypeFilter, setSelectedElementTypeFilter] = useState('Persona');

  const mapFileInputRef = useRef(null);

  // Zustand Store selectors via useShallow
  const {
    storeWorkspaceTab,
    setStoreWorkspaceTab,
    storeCockpitDeck,
    setStoreCockpitDeck,
    isSplitView,
    setIsSplitView,
    perspectiveMode,
    studioMode,
    setEditingModalElement,
    setModal
  } = useAdeStore(
    useShallow((state) => ({
      storeWorkspaceTab: state.storyWorkspaceTab,
      setStoreWorkspaceTab: state.setStoryWorkspaceTab,
      storeCockpitDeck: state.activeCockpitDeck,
      setStoreCockpitDeck: state.setActiveCockpitDeck,
      isSplitView: state.isSplitView,
      setIsSplitView: state.setIsSplitView,
      perspectiveMode: state.perspectiveMode,
      studioMode: state.studioMode,
      setEditingModalElement: state.setEditingElement,
      setModal: state.setModal
    }))
  );

  const setIsEditElementModalOpen = (val) => setModal('editElement', val);

  const rawDockTab = activeCockpitDeck || storeCockpitDeck || 'inspector';
  const dockTab = rawDockTab === 'elements' ? 'inspector' : rawDockTab;
  const setDockTab = (tab) => {
    setStoreCockpitDeck(tab);
    if (onSelectCockpitDeck) onSelectCockpitDeck(tab);
  };

  const rawWorkspaceTab = propWorkspaceTab || storeWorkspaceTab;
  const scenarioWorkspaceTab = (rawWorkspaceTab === 'canvas' || rawWorkspaceTab === 'manuscript')
    ? 'weaver'
    : (rawWorkspaceTab === 'control-panel' ? 'tactical' : (rawWorkspaceTab === 'map' || rawWorkspaceTab === 'stage' ? 'stage' : rawWorkspaceTab));
  const isInteractivePlay = scenarioWorkspaceTab === 'play' || scenarioWorkspaceTab === 'interactive';
  const setScenarioWorkspaceTab = (tab) => {
    setStoreWorkspaceTab(tab);
    if (propSetWorkspaceTab) propSetWorkspaceTab(tab);
  };

  // Unified Map Catalog access (project maps authoritative over catalog)
  const allAvailableMaps = useMemo(() => {
    const projectMaps = universeState?.maps || [];
    const catalogOnly = (mapsCatalog || []).filter(cm => !projectMaps.some(pm => pm.id === cm.id));
    return [...projectMaps, ...catalogOnly];
  }, [mapsCatalog, universeState?.maps]);

  const seededStoryIdsRef = useRef(new Set());

  // Bootstrap starter maps once per empty story (unless read-only)
  useEffect(() => {
    if (isStoryReadOnly || !universeState?.id) return;
    if (Array.isArray(universeState.maps) && universeState.maps.length > 0) {
      seededStoryIdsRef.current.add(universeState.id);
      return;
    }
    if (seededStoryIdsRef.current.has(universeState.id)) return;
    if ((!universeState.maps || universeState.maps.length === 0) && (!mapsCatalog || mapsCatalog.length === 0)) {
      seededStoryIdsRef.current.add(universeState.id);
      const starters = getStarterMapsCollection();
      setUniverseState(prev => ({
        ...prev,
        maps: starters
      }));
      if (starters.length > 0 && setActiveMapId && !activeMapId) {
        setActiveMapId(starters[0].id);
      }
    }
  }, [universeState, mapsCatalog, isStoryReadOnly, setUniverseState, setActiveMapId, activeMapId]);

  // Locate active node
  let activeNode = null;
  const findNode = (nodes) => {
    for (let n of nodes) {
      if (n.id === activeScenarioId) {
        activeNode = n;
        return;
      }
      if (n.children) findNode(n.children);
    }
  };
  if (activeScenarioId && universeState?.scenarios) findNode(universeState.scenarios);

  useEffect(() => {
    if (!activeScenarioId && universeState?.scenarios?.length > 0) {
      setActiveScenarioId(universeState.scenarios[0].id);
    }
  }, [activeScenarioId, universeState?.scenarios, setActiveScenarioId]);

  const locationPath = activeNode ? getBreadcrumbPath(universeState.scenarios, activeNode.id) : null;
  const linkedMap = activeNode?.mapId ? (allAvailableMaps.find(m => m.id === activeNode.mapId) || null) : null;

  // Sync activeMapId when linkedMap is present
  useEffect(() => {
    if (activeNode?.mapId && setActiveMapId && activeMapId !== activeNode.mapId) {
      setActiveMapId(activeNode.mapId);
    }
  }, [activeNode?.mapId, setActiveMapId, activeMapId]);

  // Live Token Tracking for Waypoint Detection in Stage
  const liveTokens = useEngineStore(selectAllFusedTokens);

  // Flat scenarios list for waypoint target routing
  const flatScenarios = useMemo(() => {
    const list = [];
    const recurse = (nodes) => {
      for (const n of nodes) {
        list.push(n);
        if (n.children && n.children.length > 0) recurse(n.children);
      }
    };
    if (universeState?.scenarios) recurse(universeState.scenarios);
    return list;
  }, [universeState?.scenarios]);

  // Bi-directional Waypoint Engine for Tactical Stage
  const {
    waypointPromptData,
    setWaypointPromptData,
    executeWaypointTrigger,
    handleConfirmWaypointBeat,
    handleToggleAutoTrigger
  } = useWaypointEngine({
    activeMap: linkedMap,
    updateMap: typeof updateMap === 'function'
      ? updateMap
      : (mapId, updates) => {
          if (isStoryReadOnly) return;
          if (universeState?.maps?.some(m => m.id === mapId)) {
            setUniverseState(prev => ({
              ...prev,
              maps: (prev.maps || []).map(m => m.id === mapId ? { ...m, ...updates } : m)
            }));
          }
        },
    activeScenario: activeNode,
    flatScenarios,
    setActiveScenarioId,
    storyContext: { universeState, activeScenario: activeNode, linkedMap, cronicle },
    applyCronicleDelta,
    openFloatingAimeWithPrompt: (promptText) => {
      const store = useAdeStore.getState();
      if (promptText && typeof promptText === 'string' && promptText.trim()) {
        store.setPendingAimePrefillPrompt?.(promptText);
      }
      store.setModal('floatingAime', true);
      if (promptText && typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('aime-prefill-prompt', { detail: { prompt: promptText } }));
      }
    },
    studioMode,
    enableProximityInDev: scenarioWorkspaceTab === 'stage',
    isStoryReadOnly,
    liveTokens
  });

  // Extract scenario operations
  const {
    handleTitleChange,
    handleAddElement,
    handleDeleteElement,
    handleInsertMention,
    handleToggleLinkElement
  } = useScenarioOperations({
    activeScenarioId,
    activeNode,
    updateStory,
    deleteStory,
    addStory,
    setActiveScenarioId,
    localContent,
    setLocalContent,
    isStoryReadOnly,
    elementsCatalog
  });

  const handleOpenAddModal = (targetParentId = null) => {
    setModalParentId(targetParentId);
    if (outlinerTab === 'scenarios') {
      setIsScenarioModalOpen(true);
    } else {
      setIsModalOpen(true);
    }
  };

  const handleMapFileImport = (e) => {
    if (isStoryReadOnly) {
      toast({ type: 'warning', text: 'Read-only story: unlock or clone this project before modifying maps.' });
      e.target.value = '';
      return;
    }
    const file = e.target.files[0];
    if (!file || !activeNode) return;

    if (file.name.endsWith('.json')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          let mapToLoad = data.type === "TangentMap" && data.map ? data.map : (data.id && data.title ? data : null);
          if (mapToLoad) {
            const mapId = mapToLoad.id || uuidv4();
            const newMap = { ...mapToLoad, id: mapId };
            addMap(newMap);
            updateStory(activeNode.id, { mapId });
            setActiveMapId(mapId);
          }
        } catch (err) {
          console.error(err);
          toast({ type: 'error', text: 'Failed to parse map JSON file.' });
        }
      };
      reader.readAsText(file);
    } else if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target.result;
        const newMap = {
          id: uuidv4(),
          title: `${activeNode.title || 'Map'} (Image)`,
          gridMode: 'hex',
          gridType: 'hex',
          lines: [],
          tokens: [],
          terrains: [],
          objects: [
            {
              id: uuidv4(),
              shape: 'rect',
              color: '#3b82f6',
              label: file.name,
              x: 400,
              y: 300,
              width: 800,
              height: 600,
              imageUrl: imageUrl
            }
          ],
          texts: [],
          fog: []
        };
        addMap(newMap);
        updateStory(activeNode.id, { mapId: newMap.id });
        setActiveMapId(newMap.id);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateNewMapForElement = () => {
    if (isStoryReadOnly) {
      toast({ type: 'warning', text: 'Read-only story: unlock or clone this project before modifying maps.' });
      return;
    }
    if (!activeNode) return;
    const newMap = createBlankCanvas({
      title: `${activeNode.title || 'Untitled'} Encounter Sector`,
      gridType: 'hex'
    });
    addMap(newMap);
    updateStory(activeNode.id, { mapId: newMap.id });
    setActiveMapId(newMap.id);
  };

  // Filtered elements catalog for In-Situ dock
  const filteredCatalog = useMemo(() => {
    return (elementsCatalog || []).filter(elem => {
      const matchesSearch = !elementSearch ||
        (elem.title || '').toLowerCase().includes(elementSearch.toLowerCase()) ||
        (elem.type || '').toLowerCase().includes(elementSearch.toLowerCase());
      const matchesType = selectedElementTypeFilter === 'All' || normalizeElementType(elem.type) === normalizeElementType(selectedElementTypeFilter);
      return matchesSearch && matchesType;
    });
  }, [elementsCatalog, elementSearch, selectedElementTypeFilter]);

  // Filtered elements for Left Outliner Rail
  const filteredOutlinerElements = useMemo(() => {
    return (elementsCatalog || []).filter(elem => {
      const matchesSearch = !searchFilter ||
        (elem.title || '').toLowerCase().includes(searchFilter.toLowerCase()) ||
        (elem.type || '').toLowerCase().includes(searchFilter.toLowerCase());
      const matchesType = outlinerElementTypeFilter === 'All' || normalizeElementType(elem.type) === normalizeElementType(outlinerElementTypeFilter);
      return matchesSearch && matchesType;
    });
  }, [elementsCatalog, searchFilter, outlinerElementTypeFilter]);

  return (
    <div className="h-full w-full tangent-grid-bg flex overflow-hidden relative font-mono" onBlur={triggerStorySave}>
      {/* Hidden Map File Input */}
      <input
        type="file"
        accept=".json,image/*"
        ref={mapFileInputRef}
        className="hidden"
        onChange={handleMapFileImport}
      />

      <AddElementModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddElement} 
        defaultParentId={modalParentId}
      />

      <CreateScenarioModal
        isOpen={isScenarioModalOpen}
        onClose={() => setIsScenarioModalOpen(false)}
        defaultParentId={modalParentId}
        onScenarioCreated={(node) => {
          if (setActiveScenarioId) setActiveScenarioId(node.id);
        }}
      />

      {/* Mobile / Small-Tablet Drawer Backdrop */}
      {scenarioWorkspaceTab !== 'stage' && (isTreeExpanded || (!isInteractivePlay && isRightDockOpen)) && (
        <div
          className="lg:hidden absolute inset-0 bg-black/65 backdrop-blur-xs z-20 transition-opacity"
          onClick={() => {
            useAdeStore.getState().setIsTreeExpanded(false);
            useAdeStore.getState().setIsRightDockOpen(false);
          }}
        />
      )}

      {/* ── ZONE 1: DUAL-MODE OUTLINER RAIL (Left Column: Scenarios & World Elements) ── */}
      {scenarioWorkspaceTab !== 'stage' && (
        <ScenarioOutlinerRail
          isTreeExpanded={isTreeExpanded}
          outlinerTab={outlinerTab}
          setOutlinerTab={setOutlinerTab}
          elementsCatalog={elementsCatalog}
          activeScenarioId={activeScenarioId}
          setActiveScenarioId={effectiveSelectScenario}
          handleOpenAddModal={handleOpenAddModal}
          setEditingModalElement={setEditingModalElement}
          setIsEditElementModalOpen={setIsEditElementModalOpen}
          outlinerElementTypeFilter={outlinerElementTypeFilter}
          setOutlinerElementTypeFilter={setOutlinerElementTypeFilter}
          searchFilter={searchFilter}
          setSearchFilter={setSearchFilter}
          scenarios={universeState.scenarios}
          handleDeleteElement={handleDeleteElement}
          moveStory={moveStory}
          reorderRelativeScenario={reorderRelativeScenario}
          filteredOutlinerElements={filteredOutlinerElements}
          activeNode={activeNode}
          handleInsertMention={handleInsertMention}
          handleToggleLinkElement={handleToggleLinkElement}
          onSwitchView={onSwitchView}
          updateSavedElement={updateSavedElement}
          addStory={addStory}
          isStoryReadOnly={isStoryReadOnly}
          perspectiveMode={perspectiveMode}
        />
      )}

      {/* ── ZONE 2: PRIMARY CREATIVE STAGE (Center Column) ── */}
      <ScenarioCanvasSwitch
        activeNode={activeNode}
        scenarioWorkspaceTab={scenarioWorkspaceTab}
        setScenarioWorkspaceTab={setScenarioWorkspaceTab}
        isSplitView={isSplitView}
        setIsSplitView={setIsSplitView}
        perspectiveMode={perspectiveMode}
        locationPath={locationPath}
        handleTitleChange={handleTitleChange}
        handleOpenAddModal={handleOpenAddModal}
        handleDeleteElement={handleDeleteElement}
        isRightDockOpen={isRightDockOpen}
        onToggleRightDock={onToggleRightDock}
        updateStory={updateStory}
        universeState={universeState}
        setActiveScenarioId={effectiveSelectScenario}
        linkedMap={linkedMap}
        allAvailableMaps={allAvailableMaps}
        setActiveMapId={setActiveMapId}
        addMap={addMap}
        handleCreateNewMapForElement={handleCreateNewMapForElement}
        onSwitchView={onSwitchView}
        waypointPromptData={waypointPromptData}
        executeWaypointTrigger={executeWaypointTrigger}
        handleConfirmWaypointBeat={handleConfirmWaypointBeat}
        handleToggleAutoTrigger={handleToggleAutoTrigger}
        setWaypointPromptData={setWaypointPromptData}
      />

      {/* ── ZONE 3: MASTER COCKPIT DOCK (Right Column) ── */}
      {scenarioWorkspaceTab !== 'stage' && !isInteractivePlay && (
        <ScenarioCockpitDockPanel
          isRightDockOpen={isRightDockOpen}
          onToggleRightDock={onToggleRightDock}
          dockTab={dockTab}
          setDockTab={setDockTab}
          activeNode={activeNode}
          updateStory={updateStory}
          handleDeleteElement={handleDeleteElement}
          deleteSavedElement={deleteSavedElement}
          elementsCatalog={elementsCatalog}
          handleToggleLinkElement={handleToggleLinkElement}
          linkedMap={linkedMap}
          allAvailableMaps={allAvailableMaps}
          setActiveMapId={setActiveMapId}
          setScenarioWorkspaceTab={setScenarioWorkspaceTab}
          mapFileInputRef={mapFileInputRef}
          handleCreateNewMapForElement={handleCreateNewMapForElement}
          elementSearch={elementSearch}
          setElementSearch={setElementSearch}
          selectedElementTypeFilter={selectedElementTypeFilter}
          setSelectedElementTypeFilter={setSelectedElementTypeFilter}
          filteredCatalog={filteredCatalog}
          handleInsertMention={handleInsertMention}
          setEditingModalElement={setEditingModalElement}
          setIsEditElementModalOpen={setIsEditElementModalOpen}
          onSwitchView={onSwitchView}
          universeState={universeState}
        />
      )}
    </div>
  );
}
