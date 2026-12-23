import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useStory } from '../../context/CampaignContext';
import { useDBMSync } from '../../context/DBMContext';
import { useFolioIdentity } from '../../context/FolioContext';
import { useAuth } from '../../context/AuthContext';
import { persistAdeElement } from '../../utils/adeElementPersistence';
import { exportElementJSON, exportElementMarkdown, exportElementPDF } from '../../pages/Foundry/StoryModule/exportUtils';
import EditElementModal from '../../pages/Foundry/ElementForge/EditElementModal';
import { ELEMENT_TYPES, normalizeElementType } from '../../pages/Foundry/ElementForge/elementSchemas';
import { attachCreatorTag } from '../../utils/creatorUtils';
import { generateTempHandle } from '../../utils/personaValidationUtils';
import { confirmTypedDeletion } from '../../utils/confirmationUtils';
import { useToast } from '../../context/ToastContext';
import { hydrateModuleIntoCampaign } from '../../services/modulePackageService';
import { createDefaultCronicleState } from '../../services/cronicleService';
import { useAdeStore } from '../../pages/Foundry/store/adeStore';

const FoundryLauncherModal = ({ isOpen, onClose, initialTab = 'stories' }) => {
  const perspectiveMode = useAdeStore((s) => s.perspectiveMode || 'architect');
  const isOperatorSafe = perspectiveMode === 'operator';
  const { toast } = useToast();
  const { saveEntry } = useDBMSync() || {};
  const { saveCurrentToRoster } = useFolioIdentity() || {};
  const { currentUser = null, isAdmin = false, loginWithGoogle } = useAuth() || {};
  const isGuest = !currentUser;
  const {
    storyCatalog,
    elementsCatalog,
    openStory,
    createNewStory,
    deleteStoryProject,
    deleteSavedElement,
    updateSavedElement,
    addStory,
    updateStory,
    universeState,
    setUniverseState,
    setActiveScenarioId,
    setActiveMapId,
    setIsDirty,
    isStoryReadOnly = false,
    setIsStoryReadOnly,
    setGalleryModifiers,
    saveDynamicStorySession,
    updateCreativeState,
    updateCronicle,
    handleSaveLocal,
    confirmIfDirty,
    toggleStoryVisibility,
    loadPublicStories,
    publicStoryCatalog,
    clonePublicStory,
    mapsCatalog,
    deleteSavedMap,
    addMap,
    updateMap
  } = useStory();

  const [activeTab, setActiveTab] = useState(initialTab); // 'stories' | 'elements' | 'maps'
  const [storySourceTab, setStorySourceTab] = useState(isGuest ? 'public_community' : 'my_stories'); // 'my_stories' | 'public_community'

  useEffect(() => {
    if (isGuest && storySourceTab !== 'public_community') {
      setStorySourceTab('public_community');
      loadPublicStories?.();
    }
  }, [isGuest, storySourceTab, loadPublicStories]);
  
  // Element Editing State
  const [selectedCatalogElementId, setSelectedCatalogElementId] = useState('');
  const [editingElement, setEditingElement] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Create Story Modal state
  const [isCreatingStory, setIsCreatingStory] = useState(false);
  const [newStoryTitle, setNewStoryTitle] = useState('');
  const [newStoryDesc, setNewStoryDesc] = useState('');

  // Tab 1: Story Catalog Search & Sort State
  const [storySearch, setStorySearch] = useState('');
  const [storySortBy, setStorySortBy] = useState('recent'); // 'recent' | 'name_asc' | 'name_desc' | 'elements' | 'maps'
  const [storyViewMode, setStoryViewMode] = useState('card'); // 'card' | 'table'

  // Tab 2: Elements Catalog Search, Filter & Sort State
  const [elementSearch, setElementSearch] = useState('');
  const [elementTypeFilter, setElementTypeFilter] = useState('All');
  const [elementSortBy, setElementSortBy] = useState('recent'); // 'recent' | 'title_asc' | 'title_desc' | 'type' | 'author'
  const [openElementMenuId, setOpenElementMenuId] = useState(null);

  // Tab 3: Maps Catalog Search & Sort State
  const [mapSearch, setMapSearch] = useState('');
  const [mapSortBy, setMapSortBy] = useState('recent'); // 'recent' | 'title_asc' | 'title_desc' | 'type'
  const [openMapMenuId, setOpenMapMenuId] = useState(null);

  const fileInputRef = useRef(null);

  const handleStorySourceSwitch = (tab) => {
    setStorySourceTab(tab);
    if (tab === 'public_community' && loadPublicStories) {
      loadPublicStories();
    }
  };

  const handleCopyShareLink = (storyId) => {
    const url = `${window.location.origin}/story-foundry?storyId=${storyId}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        toast({ type: 'success', title: 'LINK COPIED', text: 'Public Story Link copied to clipboard.' });
      }).catch(() => {
        toast({ type: 'info', title: 'STORY LINK', text: url, autoDismissMs: 12000 });
      });
    } else {
      toast({ type: 'info', title: 'STORY LINK', text: url, autoDismissMs: 12000 });
    }
  };

  const handleCreateNewElement = (typeStr = 'Scene') => {
    const rawElem = {
      id: `elem_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      title: `New ${typeStr}`,
      type: typeStr,
      content: `<p>New ${typeStr} element notes...</p>`,
      fields: {},
      customFields: [],
      updatedAt: new Date().toISOString()
    };
    const newElem = attachCreatorTag(rawElem, localStorage.getItem('userHandle'));
    setEditingElement(newElem);
    setIsEditModalOpen(true);
  };

  const handleSaveEditElement = async (updatedElem, options = {}) => {
    const tagged = attachCreatorTag(updatedElem, localStorage.getItem('userHandle'));
    const res = await persistAdeElement({
      element: tagged,
      elementsCatalog,
      updateSavedElement,
      saveEntry,
      saveCurrentToRoster,
      showToast: (payload) => toast(typeof payload === 'string' ? { type: 'info', text: payload } : payload),
      isStoryReadOnly: Boolean(isStoryReadOnly),
      fromEditModal: true,
      isAdmin: Boolean(isAdmin),
      activeStoryId: universeState?.id || null
    });
    if (!res) return null;
    if (options?.closeAfter !== false) {
      setIsEditModalOpen(false);
      setEditingElement(null);
    }
    return res;
  };

  // Helper to count total elements recursively in a story project
  const countElements = (nodes) => {
    if (!Array.isArray(nodes)) return 0;
    let total = nodes.length;
    nodes.forEach(n => {
      if (n.children) total += countElements(n.children);
    });
    return total;
  };

  // Filtered & Sorted Story Projects
  const processedStories = useMemo(() => {
    const activeList = storySourceTab === 'my_stories' ? storyCatalog : publicStoryCatalog;
    let list = [...activeList];

    // Search filter
    if (storySearch.trim()) {
      const q = storySearch.toLowerCase().trim();
      list = list.filter(story => 
        (story.projectName && story.projectName.toLowerCase().includes(q)) ||
        (story.description && story.description.toLowerCase().includes(q)) ||
        (story.authorHandle && story.authorHandle.toLowerCase().includes(q)) ||
        (story.creatorHandle && story.creatorHandle.toLowerCase().includes(q))
      );
    }

    // Sort
    list.sort((a, b) => {
      if (storySortBy === 'recent') {
        return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
      }
      if (storySortBy === 'name_asc') {
        return (a.projectName || '').localeCompare(b.projectName || '');
      }
      if (storySortBy === 'name_desc') {
        return (b.projectName || '').localeCompare(a.projectName || '');
      }
      if (storySortBy === 'elements') {
        return countElements(b.scenarios) - countElements(a.scenarios);
      }
      if (storySortBy === 'maps') {
        return (b.maps?.length || 0) - (a.maps?.length || 0);
      }
      return 0;
    });

    return list;
  }, [storyCatalog, publicStoryCatalog, storySourceTab, storySearch, storySortBy]);

  // Filtered & Sorted Elements
  const processedElements = useMemo(() => {
    let list = [...elementsCatalog];

    // Type filter
    if (elementTypeFilter !== 'All') {
      const normalizedFilter = normalizeElementType(elementTypeFilter);
      list = list.filter(elem => normalizeElementType(elem.type || 'Custom') === normalizedFilter);
    }

    // Search filter
    if (elementSearch.trim()) {
      const q = elementSearch.toLowerCase().trim();
      list = list.filter(elem => 
        (elem.title && elem.title.toLowerCase().includes(q)) ||
        (elem.type && elem.type.toLowerCase().includes(q)) ||
        (elem.content && elem.content.toLowerCase().includes(q)) ||
        (elem.authorHandle && elem.authorHandle.toLowerCase().includes(q)) ||
        (elem.creatorHandle && elem.creatorHandle.toLowerCase().includes(q))
      );
    }

    // Sort
    list.sort((a, b) => {
      if (elementSortBy === 'recent') {
        return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
      }
      if (elementSortBy === 'title_asc') {
        return (a.title || '').localeCompare(b.title || '');
      }
      if (elementSortBy === 'title_desc') {
        return (b.title || '').localeCompare(a.title || '');
      }
      if (elementSortBy === 'type') {
        return (a.type || '').localeCompare(b.type || '');
      }
      if (elementSortBy === 'author') {
        return (a.authorHandle || a.creatorHandle || '').localeCompare(b.authorHandle || b.creatorHandle || '');
      }
      return 0;
    });

    return list;
  }, [elementsCatalog, elementTypeFilter, elementSearch, elementSortBy]);

  // Filtered & Sorted Maps
  const processedMaps = useMemo(() => {
    let list = [...(mapsCatalog || [])];

    if (mapSearch.trim()) {
      const q = mapSearch.toLowerCase().trim();
      list = list.filter(m => 
        (m.title && m.title.toLowerCase().includes(q)) ||
        (m.type && m.type.toLowerCase().includes(q)) ||
        (m.authorHandle && m.authorHandle.toLowerCase().includes(q)) ||
        (m.creatorHandle && m.creatorHandle.toLowerCase().includes(q))
      );
    }

    list.sort((a, b) => {
      if (mapSortBy === 'recent') {
        return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
      }
      if (mapSortBy === 'title_asc') {
        return (a.title || '').localeCompare(b.title || '');
      }
      if (mapSortBy === 'title_desc') {
        return (b.title || '').localeCompare(a.title || '');
      }
      if (mapSortBy === 'type') {
        return (a.type || '').localeCompare(b.type || '');
      }
      return 0;
    });

    return list;
  }, [mapsCatalog, mapSearch, mapSortBy]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onEsc = (e) => {
      if (e.key !== 'Escape') return;
      if (isEditModalOpen) return;
      e.preventDefault();
      if (isCreatingStory) {
        setIsCreatingStory(false);
      } else {
        onClose?.();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, isCreatingStory, isEditModalOpen, onClose]);

  if (!isOpen) return null;

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!newStoryTitle.trim()) {
      toast({ type: 'warning', text: 'Please enter a valid Story Project name.' });
      return;
    }
    createNewStory(newStoryTitle.trim(), newStoryDesc.trim());
    setNewStoryTitle('');
    setNewStoryDesc('');
    setIsCreatingStory(false);
    onClose();
  };

  const handleDeleteStory = async (e, story) => {
    if (e) e.stopPropagation();
    const targetName = story?.projectName || 'Untitled Story';
    if (await confirmTypedDeletion(targetName, 'story module project')) {
      if (story?.id && deleteStoryProject) {
        await deleteStoryProject(story.id);
        toast({ type: 'info', title: 'STORY DELETED', text: `Deleted story module "${targetName}".` });
      }
    }
  };

  const handleImportElementToWorkingStory = (elem) => {
    if (!elem) return;
    if (isStoryReadOnly) {
      toast({ type: 'warning', text: 'Current story is read-only. Create or clone an editable story before importing elements.' });
      return;
    }
    const importedNode = {
      ...elem,
      id: `elem_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      title: elem.title || `Untitled ${elem.type || 'Element'}`,
      children: elem.children || []
    };
    addStory(importedNode);
    toast({ type: 'success', text: `Imported element "${importedNode.title}" into active story workspace.` });
  };

  const handleImportMapToWorkingStory = (mapElem) => {
    if (!mapElem) return;
    if (isStoryReadOnly) {
      toast({ type: 'warning', text: 'Current story is read-only. Create or clone an editable story before importing maps.' });
      return;
    }
    const importedNode = {
      ...mapElem,
      id: `map_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      title: mapElem.title || `Untitled Map`
    };
    addMap(importedNode);
    toast({ type: 'success', text: `Imported map "${importedNode.title}" into active story workspace.` });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const data = JSON.parse(event.target.result);
        const isModulePackage = Boolean(
          data &&
          (data.packageVersion ||
            data.manifest ||
            data.type === 'TangentModulePackage' ||
            data.format === 'tangent-adventure-module')
        );

        if (isModulePackage) {
          if (isStoryReadOnly) {
            toast({
              type: 'warning',
              text: 'Current story is read-only. Create or open an editable story before importing a module package.'
            });
            return;
          }
          const summary = hydrateModuleIntoCampaign(data, {
            addMap,
            updateMap,
            addStory,
            updateStory,
            updateCreativeState,
            updateCronicle,
            existingMaps: universeState?.maps || [],
            existingScenarios: universeState?.scenarios || [],
            existingElements: elementsCatalog || [],
            addSavedElement: (el) => {
              const eid = el?.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
              return updateSavedElement?.(eid, { ...el, id: eid });
            },
            setActiveMapId,
            setActiveScenarioId,
            setGalleryModifiers,
            saveDynamicStorySession
          });
          setIsStoryReadOnly?.(false);
          setIsDirty?.(true);
          const pkgTitle = data.manifest?.title || data.projectName || data.title || file.name.replace('.json', '');
          toast({
            type: 'success',
            text: `Imported module "${pkgTitle}" (${summary?.scenariosImported || 0} scenarios, ${summary?.mapsImported || 0} maps).`
          });
          onClose();
          return;
        }

        if (
          data &&
          (data.type === 'TangentUniverse' ||
            data.type === 'TangentStoryProject' ||
            data.type === 'TangentStory' ||
            data.type === 'TangentCampaign' ||
            data.scenarios ||
            data.stories)
        ) {
          if (isStoryReadOnly) {
            toast({
              type: 'warning',
              text: 'Current story is read-only. Create or open an editable story before importing a story file.'
            });
            return;
          }
          const loaded = data.data || data;
          const loadedScenarios = Array.isArray(loaded.scenarios || loaded.stories)
            ? (loaded.scenarios || loaded.stories)
            : [];
          const loadedMaps = Array.isArray(loaded.maps) ? loaded.maps : [];
          const importedName = loaded.projectName || loaded.title || file.name.replace('.json', '');
          const custom = loaded.customAssets || {};

          if (typeof setUniverseState === 'function') {
            setUniverseState({
              id: loaded.id || `proj_${Date.now()}`,
              projectName: importedName,
              description: loaded.description || '',
              scenarios: loadedScenarios,
              maps: loadedMaps,
              customAssets: {
                terrains: Array.isArray(custom.terrains) ? custom.terrains : [],
                objects: Array.isArray(custom.objects) ? custom.objects : [],
                chunks: Array.isArray(custom.chunks) ? custom.chunks : []
              },
              creativeState: loaded.creativeState || {
                gems: [],
                storyCards: [],
                storyOutline: '',
                sceneBeats: '',
                storyDraft: '',
                linkedElements: []
              },
              cronicle: loaded.cronicle || createDefaultCronicleState(importedName),
              galleryModifiers: Array.isArray(loaded.galleryModifiers) ? loaded.galleryModifiers : [],
              scripts: Array.isArray(loaded.scripts) ? loaded.scripts : [],
              isPublic: Boolean(loaded.isPublic),
              updatedAt: loaded.updatedAt || new Date().toISOString()
            });
            if (Array.isArray(loaded.elements) && typeof updateSavedElement === 'function') {
              for (const el of loaded.elements) {
                if (!el) continue;
                const eid = el.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
                await updateSavedElement(eid, { ...el, id: eid });
              }
            }
            if (loadedMaps[0]?.id) setActiveMapId?.(loadedMaps[0].id);
            if (loadedScenarios[0]?.id) setActiveScenarioId?.(loadedScenarios[0].id);
            setIsStoryReadOnly?.(false);
            setIsDirty?.(true);
            toast({
              type: 'success',
              text: `Imported "${importedName}" (${loadedScenarios.length} scenarios, ${loadedMaps.length} maps).`
            });
            onClose();
          } else {
            const newStory = createNewStory(importedName, 'Imported story file');
            toast({ type: 'success', text: `Successfully imported and opened "${newStory.projectName}".` });
            onClose();
          }
        } else {
          toast({ type: 'error', text: 'Unrecognized story file format.' });
        }
      } catch (err) {
        toast({ type: 'error', text: 'Failed to parse JSON story file.' });
      }
    };
    reader.readAsText(file);
    if (e.target) {
      e.target.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4 md:p-6 pt-6 sm:pt-10 md:pt-12 pb-8 overflow-y-auto select-none font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="bg-[#161b22] border-2 border-cyan-400/80 rounded-2xl w-full max-w-6xl xl:max-w-7xl max-h-[88vh] sm:max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(6,182,212,0.3)] overflow-hidden text-slate-200">
        
        {/* Top Header & Tab Switcher */}
        <div className="px-5 py-3 bg-[#0d1117] border-b border-[#0D5C63]/60 flex flex-wrap justify-between items-center gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-600 to-amber-600 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(34,211,238,0.3)]">
              🏛️
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-cyan-300">
                ADE Studio Launcher & Catalog
              </h2>
              <p className="text-[10px] sm:text-[11px] text-slate-400 font-mono">
                Manage story project files & standalone story element libraries
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex bg-[#161b22] p-1 rounded-xl border border-[#0D5C63]/80 shadow-inner">
            <button
              className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                activeTab === 'stories'
                  ? 'bg-cyan-950 text-[#22d3ee] border border-[#22d3ee]/60 shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
              onClick={() => setActiveTab('stories')}
            >
              📖 Story Files Catalog ({storyCatalog.length})
            </button>
            <button
              className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                activeTab === 'elements'
                  ? 'bg-amber-950 text-amber-300 border border-amber-500/60 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
              onClick={() => setActiveTab('elements')}
            >
              🏛️ Elements Catalog ({elementsCatalog.length})
            </button>
            <button
              className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                activeTab === 'maps'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/60 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
              onClick={() => setActiveTab('maps')}
            >
              🗺️ Maps Catalog ({(mapsCatalog || []).length})
            </button>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl font-bold px-2.5 py-0.5 rounded-lg hover:bg-slate-800 transition-colors leading-none"
            title="Close Catalog Launcher"
          >
            &times;
          </button>
        </div>

        {/* Tab 1: Current Story Files Catalog */}
        {activeTab === 'stories' && (
          <div className="flex-1 flex flex-col overflow-hidden p-3 sm:p-4 space-y-3">
            
            {/* Sub-tabs: My Stories vs Public Community Stories & View Layout Switcher */}
            <div className="flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2">
                {!isGuest && (
                  <button
                    onClick={() => handleStorySourceSwitch('my_stories')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                      storySourceTab === 'my_stories'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    <span>📖</span> My Stories ({storyCatalog.length})
                  </button>
                )}
                <button
                  onClick={() => handleStorySourceSwitch('public_community')}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                    storySourceTab === 'public_community'
                      ? 'bg-amber-950 text-amber-300 border border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <span>🌐</span> Public Community Stories ({publicStoryCatalog.length})
                </button>
              </div>

              <div className="flex items-center gap-1 text-xs">
                <span className="text-[10px] text-slate-400 uppercase font-mono mr-1">Layout:</span>
                <button
                  onClick={() => setStoryViewMode('card')}
                  className={`px-2.5 py-1 rounded font-bold uppercase text-[10px] transition-colors cursor-pointer ${
                    storyViewMode === 'card'
                      ? 'bg-cyan-600 text-white border border-cyan-400'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  Cards
                </button>
                <button
                  onClick={() => setStoryViewMode('table')}
                  className={`px-2.5 py-1 rounded font-bold uppercase text-[10px] transition-colors cursor-pointer ${
                    storyViewMode === 'table'
                      ? 'bg-cyan-600 text-white border border-cyan-400'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  List
                </button>
              </div>
            </div>

            {/* Search, Sort & Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 shrink-0">
              
              {/* Search Bar */}
              <div className="flex-1 min-w-[200px] relative">
                <span className="absolute left-2.5 top-2 text-xs text-slate-500">🔍</span>
                <input
                  type="text"
                  value={storySearch}
                  onChange={(e) => setStorySearch(e.target.value)}
                  placeholder={storySourceTab === 'my_stories' ? "Search my story projects..." : "Search public stories by name, author..."}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-700/80 rounded-lg text-xs font-semibold text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Sort:</span>
                <select
                  value={storySortBy}
                  onChange={(e) => setStorySortBy(e.target.value)}
                  className="bg-slate-950 border border-slate-700 text-xs font-bold text-cyan-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 cursor-pointer"
                >
                  <option value="recent">Recently Updated</option>
                  <option value="name_asc">Name (A ➔ Z)</option>
                  <option value="name_desc">Name (Z ➔ A)</option>
                  <option value="elements">Most Elements</option>
                  <option value="maps">Most Maps</option>
                </select>
              </div>

              {/* Actions */}
              {isGuest ? (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-amber-300">
                    Read-only guest view
                  </span>
                  {loginWithGoogle && (
                    <button
                      type="button"
                      onClick={() => loginWithGoogle()}
                      className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                    >
                      Sign In to Create or Clone Stories
                    </button>
                  )}
                </div>
              ) : (
              <div className="flex flex-wrap items-center gap-2">
                {/* Pull-down List of Elements */}
                <div className="flex items-center gap-1 bg-slate-950/90 p-1 rounded-lg border border-amber-500/40">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider pl-1">
                    Element:
                  </span>
                  <select
                    value={selectedCatalogElementId}
                    onChange={(e) => setSelectedCatalogElementId(e.target.value)}
                    className="bg-slate-900 border border-slate-700 text-[11px] font-bold text-[#22d3ee] rounded px-2 py-0.5 focus:outline-none focus:border-cyan-400 cursor-pointer max-w-[170px] truncate"
                  >
                    <option value="">-- Select Element --</option>
                    {elementsCatalog.length > 0 && (
                      <optgroup label="📚 Saved Elements Library">
                        {elementsCatalog.map(e => (
                          <option key={e.id} value={`saved:${e.id}`}>
                            {e.title || 'Untitled'} ({e.type || 'Element'})
                          </option>
                        ))}
                      </optgroup>
                    )}
                    <optgroup label="✨ Blank Element Types">
                      {ELEMENT_TYPES.map(t => (
                        <option key={t} value={`blank:${t}`}>
                          New Blank {t}
                        </option>
                      ))}
                    </optgroup>
                  </select>

                  <button
                    onClick={() => {
                      if (!selectedCatalogElementId) {
                        handleCreateNewElement('Scenario');
                        return;
                      }
                      if (selectedCatalogElementId.startsWith('saved:')) {
                        const id = selectedCatalogElementId.replace('saved:', '');
                        const found = elementsCatalog.find(e => e.id === id);
                        if (found) {
                          setEditingElement(found);
                          setIsEditModalOpen(true);
                        }
                      } else if (selectedCatalogElementId.startsWith('blank:')) {
                        const typeStr = selectedCatalogElementId.replace('blank:', '');
                        handleCreateNewElement(typeStr);
                      }
                    }}
                    className="px-2 py-0.5 bg-amber-950 hover:bg-amber-900 border border-amber-500/70 text-amber-300 text-[11px] font-bold uppercase tracking-wider rounded transition-all flex items-center gap-1 shadow-sm cursor-pointer"
                    title="Edit selected element or create new blank element"
                  >
                    <span>✏️</span> {selectedCatalogElementId ? 'Edit' : '+ New'}
                  </button>

                  {selectedCatalogElementId && (
                    <button
                      onClick={() => {
                        if (selectedCatalogElementId.startsWith('saved:')) {
                          const id = selectedCatalogElementId.replace('saved:', '');
                          const found = elementsCatalog.find(e => e.id === id);
                          if (found) handleImportElementToWorkingStory(found);
                        } else if (selectedCatalogElementId.startsWith('blank:')) {
                          const typeStr = selectedCatalogElementId.replace('blank:', '');
                          const newBlank = {
                            id: `elem_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
                            title: `New ${typeStr}`,
                            type: typeStr,
                            children: []
                          };
                          addStory(newBlank);
                          toast({ type: 'success', text: `Imported blank "${newBlank.title}" into active story workspace.` });
                        }
                      }}
                      className="px-2 py-0.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/70 text-cyan-300 text-[11px] font-bold uppercase tracking-wider rounded transition-all flex items-center gap-1 shadow-sm cursor-pointer"
                      title="Import selected element into active story workspace"
                    >
                      <span>📥</span> Import
                    </button>
                  )}
                </div>

                <button
                  onClick={() => {
                    confirmIfDirty(() => setIsCreatingStory(true));
                  }}
                  className="px-3 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/70 text-cyan-300 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all shadow-[0_0_10px_rgba(34,211,238,0.2)] flex items-center gap-1.5 cursor-pointer"
                >
                  <span>✨</span> + New Project
                </button>
                <button
                  onClick={() => {
                    confirmIfDirty(() => fileInputRef.current?.click());
                  }}
                  className="px-3 py-1.5 bg-[#161b22] hover:bg-slate-800 border border-slate-700 text-slate-200 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>📥</span> Import File
                </button>
                <input
                  type="file"
                  accept=".json"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={handleFileUpload}
                />
              </div>
              )}
            </div>

            {/* Story Catalog Grid / List */}
            <div className="flex-1 overflow-y-auto pr-1">
              {processedStories.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-12 text-center text-slate-400 border-2 border-dashed border-slate-800 rounded-2xl">
                  <span className="text-4xl mb-3">📖</span>
                  <p className="text-sm font-bold uppercase text-slate-300 tracking-wider">No Story Projects Found</p>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm">
                    {storySearch ? 'No projects match your current search query.' : (storySourceTab === 'my_stories' ? 'Create a new story project or import a story file to get started.' : 'No public community stories have been shared yet.')}
                  </p>
                  {!isGuest && storySourceTab === 'my_stories' && (
                    <button
                      onClick={() => {
                        confirmIfDirty(() => setIsCreatingStory(true));
                      }}
                      className="mt-4 px-4 py-2 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/60 text-cyan-300 text-xs font-bold uppercase rounded-lg cursor-pointer"
                    >
                      + Create First Story Project
                    </button>
                  )}
                </div>
              ) : storyViewMode === 'card' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
                  {processedStories.map(story => {
                    const isActive = universeState.id === story.id;
                    const elemCount = countElements(story.scenarios);
                    const mapCount = story.maps?.length || 0;

                    return (
                      <div
                        key={story.id}
                        className={`bg-slate-900/90 hover:bg-slate-900 rounded-xl p-3 border flex flex-col justify-between transition-all shadow-md hover:shadow-cyan-950/40 group relative ${
                          isActive 
                            ? 'border-cyan-400/90 shadow-[0_0_15px_rgba(34,211,238,0.25)] bg-gradient-to-b from-cyan-950/40 to-slate-950' 
                            : 'border-slate-800 hover:border-cyan-500/50'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1.5 mb-2 flex-wrap">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                                isActive
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                                  : 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                              }`}>
                                {isActive ? 'Active Story' : 'Story'}
                              </span>
                              {storySourceTab === 'my_stories' ? (
                                <button
                                  onClick={() => toggleStoryVisibility && toggleStoryVisibility(story.id, !story.isPublic)}
                                  className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                                    story.isPublic
                                      ? 'bg-cyan-950 text-cyan-300 border-cyan-500/60 hover:bg-cyan-900'
                                      : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200'
                                  }`}
                                  title="Toggle Public Story Visibility"
                                >
                                  {story.isPublic ? '🌐 Public' : '🔒 Private'}
                                </button>
                              ) : (
                                <span className="px-2 py-0.5 bg-amber-950/80 text-amber-300 border border-amber-600/50 rounded text-[9px] font-mono font-bold truncate max-w-[130px]">
                                  ✍️ @{story.authorHandle || story.creatorHandle || (story.authorUid ? generateTempHandle(story.authorUid) : 'Community')}
                                </span>
                              )}
                            </div>

                            {storySourceTab === 'my_stories' && story.isPublic && (
                              <button
                                onClick={() => handleCopyShareLink(story.id)}
                                className="px-2 py-0.5 bg-cyan-900/60 hover:bg-cyan-800 text-cyan-200 border border-cyan-500/40 rounded text-[9px] font-mono font-bold uppercase transition-colors cursor-pointer"
                                title="Copy Public Link"
                              >
                                🔗 Share
                              </button>
                            )}
                          </div>

                          <h3 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 truncate mb-1" title={story.projectName}>
                            {story.projectName || 'Untitled Story'}
                          </h3>
                          
                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3 min-h-[2rem]">
                            {story.description || 'No description provided.'}
                          </p>

                          <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-slate-400 p-2 bg-slate-950/80 rounded-lg border border-slate-800/80 mb-3">
                            <div className="flex items-center gap-1">
                              <span>🧩</span>
                              <span className="text-amber-400 font-bold">{elemCount}</span>
                              <span className="text-slate-500 text-[10px]">elems</span>
                            </div>
                            <span className="text-slate-700">•</span>
                            <div className="flex items-center gap-1">
                              <span>🗺️</span>
                              <span className="text-cyan-400 font-bold">{mapCount}</span>
                              <span className="text-slate-500 text-[10px]">maps</span>
                            </div>
                            {story.updatedAt && (
                              <>
                                <span className="text-slate-700">•</span>
                                <span className="text-[10px] text-slate-500 ml-auto">
                                  {new Date(story.updatedAt).toLocaleDateString()}
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                          <div className="flex items-center gap-1">
                            {!isGuest && (
                              <button
                                onClick={() => clonePublicStory(story)}
                                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded text-[10px] font-bold uppercase transition-colors cursor-pointer"
                                title="Duplicate / Clone story project"
                              >
                                Clone
                              </button>
                            )}
                            {!isGuest && storySourceTab === 'my_stories' && (
                              <button
                                onClick={(e) => handleDeleteStory(e, story)}
                                className="px-2 py-1 bg-rose-950/60 hover:bg-rose-900 text-rose-300 hover:text-white border border-rose-500/40 rounded text-[10px] font-bold uppercase transition-colors cursor-pointer"
                                title="Delete story module project"
                              >
                                Delete
                              </button>
                            )}
                          </div>

                          {storySourceTab === 'my_stories' ? (
                            <button
                              onClick={() => {
                                if (isActive) {
                                  onClose();
                                } else {
                                  confirmIfDirty(() => {
                                    openStory(story.id);
                                    onClose();
                                  });
                                }
                              }}
                              className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider shadow transition-colors flex items-center gap-1 cursor-pointer ${
                                isActive
                                  ? 'bg-amber-600 hover:bg-amber-500 text-white'
                                  : 'bg-cyan-600 hover:bg-cyan-500 text-white'
                              }`}
                            >
                              {isActive ? '▶️ Active' : '📂 Open'}
                            </button>
                          ) : (
                            <button
                              onClick={async () => {
                                if (typeof confirmIfDirty === 'function' && !(await confirmIfDirty())) return;
                                openStory(story.id);
                                onClose();
                              }}
                              className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold uppercase shadow transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              👁️ View Story
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-950/80">
                  <table className="w-full text-left text-xs font-sans border-collapse">
                    <thead>
                      <tr className="bg-slate-900 border-b border-slate-800 text-[10px] font-mono font-bold uppercase text-slate-400">
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">Project Title & Description</th>
                        <th className="py-2.5 px-3">Author</th>
                        <th className="py-2.5 px-3">Contents</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {processedStories.map(story => {
                        const isActive = universeState.id === story.id;
                        const elemCount = countElements(story.scenarios);
                        const mapCount = story.maps?.length || 0;

                        return (
                          <tr key={story.id} className="hover:bg-slate-900/60 transition-colors">
                            <td className="py-2.5 px-3 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                                  isActive
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                                    : 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                                }`}>
                                  {isActive ? 'Active' : 'Story'}
                                </span>
                                {storySourceTab === 'my_stories' && (
                                  <button
                                    onClick={() => toggleStoryVisibility && toggleStoryVisibility(story.id, !story.isPublic)}
                                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase border transition-colors cursor-pointer ${
                                      story.isPublic
                                        ? 'bg-cyan-950 text-cyan-300 border-cyan-500/60'
                                        : 'bg-slate-900 text-slate-400 border-slate-700'
                                    }`}
                                  >
                                    {story.isPublic ? '🌐 Public' : '🔒 Private'}
                                  </button>
                                )}
                              </div>
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-bold text-slate-100 hover:text-cyan-300 truncate max-w-xs" title={story.projectName}>
                                {story.projectName || 'Untitled Story'}
                              </div>
                              <div className="text-[11px] text-slate-400 line-clamp-1 max-w-md">
                                {story.description || 'No description provided.'}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap font-mono text-xs text-slate-300">
                              @{story.authorHandle || story.creatorHandle || (story.authorUid ? generateTempHandle(story.authorUid) : 'Community')}
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap font-mono text-xs text-slate-400">
                              <span className="text-amber-400 font-bold">{elemCount}</span> elems • <span className="text-cyan-400 font-bold">{mapCount}</span> maps
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                {!isGuest && (
                                  <button
                                    onClick={() => clonePublicStory(story)}
                                    className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[10px] font-bold uppercase cursor-pointer"
                                    title="Clone story project"
                                  >
                                    Clone
                                  </button>
                                )}
                                {!isGuest && storySourceTab === 'my_stories' && (
                                  <button
                                    onClick={(e) => handleDeleteStory(e, story)}
                                    className="px-2 py-1 bg-rose-950/60 hover:bg-rose-900 text-rose-300 hover:text-white border border-rose-500/40 rounded text-[10px] font-bold uppercase cursor-pointer"
                                    title="Delete story module project"
                                  >
                                    Delete
                                  </button>
                                )}
                                <button
                                  onClick={async () => {
                                    if (typeof confirmIfDirty === 'function' && !(await confirmIfDirty())) return;
                                    openStory(story.id);
                                    onClose();
                                  }}
                                  className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold uppercase cursor-pointer"
                                >
                                  {isActive ? 'Active' : 'Open'}
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: All Saved Elements Catalog */}
        {activeTab === 'elements' && (
          <div className="flex-1 flex flex-col overflow-hidden p-3 sm:p-4 space-y-3">
            
            {/* Search, Filter & Sort Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 shrink-0">
              
              {/* Search */}
              <div className="flex-1 min-w-[180px] relative">
                <span className="absolute left-2.5 top-2 text-xs text-slate-500">🔍</span>
                <input
                  type="text"
                  value={elementSearch}
                  onChange={(e) => setElementSearch(e.target.value)}
                  placeholder="Search saved elements by title, content, or author..."
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-700/80 rounded-lg text-xs font-semibold text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Type Filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Type:</span>
                <select
                  value={elementTypeFilter}
                  onChange={(e) => setElementTypeFilter(e.target.value)}
                  className="bg-slate-950 border border-slate-700 text-xs font-bold text-amber-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="All">All Element Types</option>
                  {ELEMENT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Sort:</span>
                <select
                  value={elementSortBy}
                  onChange={(e) => setElementSortBy(e.target.value)}
                  className="bg-slate-950 border border-slate-700 text-xs font-bold text-amber-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="recent">Recently Saved</option>
                  <option value="title_asc">Title (A ➔ Z)</option>
                  <option value="title_desc">Title (Z ➔ A)</option>
                  <option value="type">Element Type</option>
                  <option value="author">Author</option>
                </select>
              </div>
            </div>

            {/* Elements Catalog Grid */}
            <div className="flex-1 overflow-y-auto pr-1">
              {processedElements.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-12 text-center text-slate-400 border-2 border-dashed border-slate-800 rounded-2xl">
                  <span className="text-4xl mb-3">🏛️</span>
                  <p className="text-sm font-bold uppercase text-slate-300 tracking-wider">No Saved Story Elements Found</p>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm">
                    {elementSearch || elementTypeFilter !== 'All' 
                      ? 'No elements match your active search or type filter.' 
                      : 'Saving story projects automatically archives all contained elements independently here!'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
                  {processedElements.map(elem => (
                    <div
                      key={elem.id}
                      className="bg-slate-900/90 hover:bg-slate-900 rounded-lg p-2.5 border border-slate-800 hover:border-amber-500/50 flex items-center justify-between gap-2.5 transition-all shadow-md group relative"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-800 text-amber-400 shrink-0">
                              {elem.type || 'Element'}
                            </span>
                            <span className="text-[9px] text-slate-500 font-mono truncate" title={elem.authorHandle || 'Catalog'}>
                              @{elem.authorHandle || elem.creatorHandle || (elem.authorUid ? generateTempHandle(elem.authorUid) : 'Catalog')}
                            </span>
                          </div>

                          {/* Menu Dropdown Trigger */}
                          <div className="relative">
                            <button
                              onClick={() => setOpenElementMenuId(openElementMenuId === elem.id ? null : elem.id)}
                              className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition-colors text-xs font-bold"
                              title="Element Actions Menu"
                            >
                              ⋮
                            </button>

                            {openElementMenuId === elem.id && (
                              <>
                                <div
                                  className="fixed inset-0 z-20"
                                  onClick={() => setOpenElementMenuId(null)}
                                />
                                <div className="absolute right-0 top-full mt-1 z-30 bg-[#0d1117] border border-slate-700 rounded-lg shadow-2xl py-1 min-w-[160px] text-[11px] font-semibold text-slate-200">
                                  <button
                                    onClick={() => {
                                      setOpenElementMenuId(null);
                                      handleImportElementToWorkingStory(elem);
                                    }}
                                    className="w-full text-left px-3 py-1.5 hover:bg-amber-950/60 hover:text-amber-300 flex items-center gap-2 transition-colors"
                                  >
                                    <span>📥</span> Import to Story
                                  </button>
                                  <button
                                    onClick={() => {
                                      setOpenElementMenuId(null);
                                      exportElementJSON(elem, universeState);
                                    }}
                                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 hover:text-cyan-300 flex items-center gap-2 transition-colors"
                                  >
                                    <span>📤</span> Export JSON
                                  </button>
                                  <button
                                    onClick={() => {
                                      setOpenElementMenuId(null);
                                      exportElementMarkdown(elem, universeState, { operatorSafe: isOperatorSafe });
                                    }}
                                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 hover:text-cyan-300 flex items-center gap-2 transition-colors"
                                  >
                                    <span>📄</span> Export Markdown (.md)
                                  </button>
                                  <button
                                    onClick={() => {
                                      setOpenElementMenuId(null);
                                      exportElementPDF(elem, universeState, { operatorSafe: isOperatorSafe });
                                    }}
                                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 hover:text-cyan-300 flex items-center gap-2 transition-colors"
                                  >
                                    <span>🖨️</span> Export PDF
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        <h3 className="text-xs font-bold text-slate-100 group-hover:text-amber-300 truncate mb-0.5" title={elem.title}>
                          {elem.title || `Untitled ${elem.type || 'Element'}`}
                        </h3>

                        {elem.parentPath ? (
                          <div className="text-[9px] font-mono text-cyan-400 truncate">
                            📂 {elem.parentPath}
                          </div>
                        ) : elem.content ? (
                          <p className="text-[11px] text-slate-400 line-clamp-1 leading-tight">
                            {elem.content.replace(/<[^>]+>/g, '')}
                          </p>
                        ) : null}
                      </div>

                      {/* Small Square Edit Button on Right Side */}
                      <button
                        onClick={() => {
                          setEditingElement(elem);
                          setIsEditModalOpen(true);
                        }}
                        className="w-10 h-10 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/60 text-cyan-300 rounded-lg text-xs font-bold shrink-0 transition-colors shadow-sm flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                        title="Edit Element Fields & Content"
                      >
                        <span className="text-xs leading-none">✏️</span>
                        <span className="text-[8px] font-bold uppercase tracking-tighter leading-none">EDIT</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: All Saved Maps Catalog */}
        {activeTab === 'maps' && (
          <div className="flex-1 flex flex-col overflow-hidden p-3 sm:p-4 space-y-3">
            
            {/* Search & Sort Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 shrink-0">
              
              {/* Search */}
              <div className="flex-1 min-w-[180px] relative">
                <span className="absolute left-2.5 top-2 text-xs text-slate-500">🔍</span>
                <input
                  type="text"
                  value={mapSearch}
                  onChange={(e) => setMapSearch(e.target.value)}
                  placeholder="Search saved maps by title or author..."
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-700/80 rounded-lg text-xs font-semibold text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Sort:</span>
                <select
                  value={mapSortBy}
                  onChange={(e) => setMapSortBy(e.target.value)}
                  className="bg-slate-950 border border-slate-700 text-xs font-bold text-emerald-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="recent">Recently Saved</option>
                  <option value="title_asc">Title (A ➔ Z)</option>
                  <option value="title_desc">Title (Z ➔ A)</option>
                  <option value="type">Map Type</option>
                </select>
              </div>
            </div>

            {/* Maps Catalog Grid */}
            <div className="flex-1 overflow-y-auto pr-1">
              {processedMaps.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-12 text-center text-slate-400 border-2 border-dashed border-slate-800 rounded-2xl">
                  <span className="text-4xl mb-3">🗺️</span>
                  <p className="text-sm font-bold uppercase text-slate-300 tracking-wider">No Saved Maps Found</p>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm">
                    {mapSearch 
                      ? 'No maps match your active search.' 
                      : 'Saving story projects automatically archives all contained maps independently here!'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
                  {processedMaps.map(mapElem => (
                    <div
                      key={mapElem.id}
                      className="bg-slate-900/90 hover:bg-slate-900 rounded-lg p-2.5 border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between gap-2.5 transition-all shadow-md group relative"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-800 text-emerald-400 shrink-0">
                              {mapElem.type || 'Sector'}
                            </span>
                            <span className="text-[9px] text-slate-500 font-mono truncate" title={mapElem.authorHandle || 'Catalog'}>
                              @{mapElem.authorHandle || mapElem.creatorHandle || (mapElem.authorUid ? generateTempHandle(mapElem.authorUid) : 'Catalog')}
                            </span>
                          </div>

                          {/* Menu Dropdown Trigger */}
                          <div className="relative">
                            <button
                              onClick={() => setOpenMapMenuId(openMapMenuId === mapElem.id ? null : mapElem.id)}
                              className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-emerald-300 hover:bg-slate-800 transition-colors text-xs font-bold"
                              title="Map Actions Menu"
                            >
                              ⋮
                            </button>

                            {openMapMenuId === mapElem.id && (
                              <>
                                <div
                                  className="fixed inset-0 z-20"
                                  onClick={() => setOpenMapMenuId(null)}
                                />
                                <div className="absolute right-0 top-full mt-1 z-30 bg-[#0d1117] border border-slate-700 rounded-lg shadow-2xl py-1 min-w-[160px] text-[11px] font-semibold text-slate-200">
                                  <button
                                    onClick={() => {
                                      setOpenMapMenuId(null);
                                      handleImportMapToWorkingStory(mapElem);
                                    }}
                                    className="w-full text-left px-3 py-1.5 hover:bg-emerald-950/60 hover:text-emerald-300 flex items-center gap-2 transition-colors"
                                  >
                                    <span>📥</span> Import to Story
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        <h3 className="text-xs font-bold text-slate-100 group-hover:text-emerald-300 truncate mb-0.5" title={mapElem.title}>
                          {mapElem.title || 'Untitled Map'}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Create New Story Dialog Overlay */}
        {isCreatingStory && (
          <div
            className="fixed inset-0 z-[250] flex items-start justify-center bg-black/85 backdrop-blur-md p-4 pt-16 pb-12 overflow-y-auto select-none font-sans"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsCreatingStory(false);
            }}
          >
            <div className="bg-[#161b22] border border-cyan-500/60 rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <span className="text-xl">✨</span>
                <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                  Create New Story Project
                </h3>
              </div>

              <form onSubmit={handleCreateSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Story Project Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={newStoryTitle}
                    onChange={(e) => setNewStoryTitle(e.target.value)}
                    placeholder="e.g. Beyond the Rim Chronicles"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs font-semibold text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Description / Premise (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={newStoryDesc}
                    onChange={(e) => setNewStoryDesc(e.target.value)}
                    placeholder="Brief summary of your campaign or narrative module..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCreatingStory(false)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold uppercase rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/70 text-cyan-300 text-xs font-bold uppercase tracking-wider rounded-lg shadow-md"
                  >
                    Create & Open
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {/* Edit Individual Element Modal */}
        <EditElementModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingElement(null);
          }}
          element={editingElement}
          onSave={handleSaveEditElement}
          onDelete={(id) => {
            if (isStoryReadOnly) return false;
            return deleteSavedElement?.(id);
          }}
        />
      </div>
    </div>
  );
};

export default FoundryLauncherModal;
