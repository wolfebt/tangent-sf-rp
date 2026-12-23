import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Users, 
  Globe, 
  Brain, 
  Copy, 
  Download, 
  Upload, 
  Check, 
  X, 
  Sparkles,
  FileText,
  Boxes,
  FileCode,
  Clock,
  Edit3,
  Activity
} from 'lucide-react';
import { useStory } from '../../../context/CampaignContext';
import { useDBMCatalog } from '../../../context/DBMContext';
import { useFolioIdentity, useFolioInventory } from '../../../context/FolioContext';
import { buildUnifiedAdeCatalog, buildUnifiedPersonaList, buildVttUnitFromPersona } from '../../../utils/cortexAdeAssetBridge';
import { AudioService } from '../../../services/audioService';
import { formatCronicleContextForAIME } from '../../../services/cronicleService';
import { generateStoryScratchbook, findElementsUsed } from '../../../pages/Foundry/StoryModule/scratchbookService';
import { useToast } from '../../../context/ToastContext';
import { useAdeStore } from '../../../pages/Foundry/store/adeStore';
import {
  findLinkedFolioPersona,
  detectCronicleFolioDrift,
  mergeFolioIntoCroniclePersona,
  buildFolioPatchFromCroniclePersona
} from '../../../utils/cronicleFolioSync';

// Extracted Sub-Tabs
import CronicleWorkingMemoryTab from './tabs/CronicleWorkingMemoryTab';
import CroniclePersonasTab from './tabs/CroniclePersonasTab';
import CronicleWorldTab from './tabs/CronicleWorldTab';
import CronicleTimelineTab from './tabs/CronicleTimelineTab';
import CronicleDeltaReviewTab from './tabs/CronicleDeltaReviewTab';
import CronicleWorkingCopiesTab from './tabs/CronicleWorkingCopiesTab';
import CronicleScratchbookDocTab from './tabs/CronicleScratchbookDocTab';
import CronicleCalendarTab from './tabs/CronicleCalendarTab';

export default function CronicleDeckModal({ 
  isOpen, 
  onClose, 
  initialMode = 'living_memory',
  initialTab = null,
  beats = [] 
}) {
  const { toast } = useToast();
  const {
    universeState,
    elementsCatalog = [],
    mapsCatalog = [],
    cronicle,
    updateCronicle,
    updateWorkingMemory,
    applyCronicleDelta,
    acceptPendingDelta,
    rejectPendingDelta,
    acceptAllPendingDeltas,
    clearPendingDeltas,
    cloneElementToCronicle,
    updateCreativeState,
    triggerStorySave,
    isStoryReadOnly = false
  } = useStory();
  const perspectiveMode = useAdeStore((s) => s.perspectiveMode || 'architect');
  const isOperatorMode = perspectiveMode === 'operator';
  const { dbData } = useDBMCatalog() || { dbData: {} };
  const { personaRoster = [], updateRosterPersonaFields } = useFolioIdentity() || {};
  const { publicCatalog = [] } = useFolioInventory() || {};

  const unifiedCatalog = useMemo(() => {
    if (!isOpen) return [];
    return buildUnifiedAdeCatalog({
      elementsCatalog,
      dbData,
      folioRoster: personaRoster,
      publicPersonas: publicCatalog
    });
  }, [isOpen, elementsCatalog, dbData, personaRoster, publicCatalog]);

  const unifiedPersonaList = useMemo(() => {
    if (!isOpen) return [];
    return buildUnifiedPersonaList({
      elementsCatalog,
      dbData,
      folioRoster: personaRoster,
      publicPersonas: publicCatalog
    });
  }, [isOpen, elementsCatalog, dbData, personaRoster, publicCatalog]);

  // Unified Cronicle sub-tabs:
  // 'working_memory' | 'deltas' | 'personas' | 'world' | 'timeline' | 'working_copies' | 'scratchbook_doc'
  const [memoryTab, setMemoryTab] = useState('working_memory');

  // Synchronize initial tab if passed or modal re-opens
  useEffect(() => {
    if (initialTab) {
      if (initialTab === 'scratchbook_notes') {
        setMemoryTab('working_memory');
      } else if (initialTab === 'aggregated_elements') {
        setMemoryTab('working_copies');
      } else {
        setMemoryTab(initialTab);
      }
    } else if (initialMode === 'scratchbook') {
      setMemoryTab('scratchbook_doc');
    } else {
      setMemoryTab('working_memory');
    }
  }, [initialMode, initialTab, isOpen]);

  // Working Memory State
  const workingMemory = cronicle?.workingMemory || {
    activeLocationId: null,
    activePersonaIds: [],
    immediateObjective: '',
    unresolvedConflicts: '',
    ephemeralNotes: ''
  };

  const pendingDeltas = cronicle?.pendingDeltas || [];

  // Local helper states for creating new items
  const [newTimelineTitle, setNewTimelineTitle] = useState('');
  const [newTimelineSummary, setNewTimelineSummary] = useState('');
  const [newTimelineEntities, setNewTimelineEntities] = useState('');

  const [newPersonaName, setNewPersonaName] = useState('');
  const [newPersonaRole, setNewPersonaRole] = useState('');

  const [newLocationName, setNewLocationName] = useState('');
  const [newLocationState, setNewLocationState] = useState('thriving');
  const [newLocationFaction, setNewLocationFaction] = useState('');

  // Selected element for Working Copy Protocol
  const [selectedElementToClone, setSelectedElementToClone] = useState('');

  // Trait input buffers per persona/location
  const [traitInputs, setTraitInputs] = useState({});
  const [inventoryInputs, setInventoryInputs] = useState({});
  const [hazardInputs, setHazardInputs] = useState({});

  // ── SCRATCHBOOK & DIRECTIVES STATE ──
  const initialStoredNotes = universeState?.creativeState?.scratchbookNotes || universeState?.scratchbookNotes || universeState?.developmentNotes || '';
  const [scratchNotes, setScratchNotes] = useState(initialStoredNotes);
  const [isNotesSaved, setIsNotesSaved] = useState(false);
  const [copiedDoc, setCopiedDoc] = useState(false);
  const [docSearchQuery, setDocSearchQuery] = useState('');

  // Aggregated Elements filters
  const [elementSearch, setElementSearch] = useState('');
  const [elementTypeFilter, setElementTypeFilter] = useState('ALL');
  const [clonedFeedback, setClonedFeedback] = useState({});

  const prevStoryIdRef = useRef(universeState?.id);
  const wasOpenRef = useRef(isOpen);

  // Sync stored notes only on active story switch or modal re-open (without clobbering active typing)
  useEffect(() => {
    const storyChanged = universeState?.id !== prevStoryIdRef.current;
    const justOpened = isOpen && !wasOpenRef.current;
    if (storyChanged || justOpened) {
      const currentStoredNotes = universeState?.creativeState?.scratchbookNotes || universeState?.scratchbookNotes || universeState?.developmentNotes || '';
      setScratchNotes(currentStoredNotes);
      setIsNotesSaved(false);
    }
    prevStoryIdRef.current = universeState?.id;
    wasOpenRef.current = isOpen;
  }, [universeState?.id, isOpen, universeState?.creativeState?.scratchbookNotes, universeState?.scratchbookNotes, universeState?.developmentNotes]);

  const personas = cronicle?.personas || {};
  const locations = cronicle?.locations || {};
  const timeline = cronicle?.timeline || [];
  const workingCopies = cronicle?.workingCopies || {};

  // Find all elements used across scenarios and project hierarchy
  const elementsUsed = useMemo(() => {
    if (!isOpen) return [];
    return findElementsUsed(universeState, elementsCatalog, { operatorSafe: isOperatorMode });
  }, [isOpen, universeState, elementsCatalog, isOperatorMode]);

  // Dynamically compile the full Scratchbook Markdown
  const compiledScratchbookMarkdown = useMemo(() => {
    if (!isOpen) return '';
    return generateStoryScratchbook({
      universeState,
      elementsCatalog,
      mapsCatalog,
      customNotes: scratchNotes,
      beatsLedger: beats,
      operatorSafe: isOperatorMode
    });
  }, [isOpen, universeState, elementsCatalog, mapsCatalog, scratchNotes, beats, isOperatorMode]);

  // Computed Context Injection Preview for Living Memory
  const contextPreview = useMemo(() => {
    if (!isOpen) return '';
    return formatCronicleContextForAIME(cronicle, { operatorSafe: isOperatorMode });
  }, [isOpen, cronicle, isOperatorMode]);

  // ── SCRATCHBOOK ACTIONS ──
  const handleSaveScratchNotes = () => {
    if (isStoryReadOnly) return;
    AudioService.playTerminalBeep(1100, 0.06);
    if (updateCreativeState) {
      updateCreativeState({ scratchbookNotes: scratchNotes });
    }
    if (triggerStorySave) {
      triggerStorySave();
    }
    setIsNotesSaved(true);
    setTimeout(() => setIsNotesSaved(false), 2200);
  };

  const handleCopyScratchbookMarkdown = () => {
    navigator.clipboard.writeText(compiledScratchbookMarkdown);
    AudioService.playTerminalBeep(1200, 0.05);
    setCopiedDoc(true);
    setTimeout(() => setCopiedDoc(false), 2000);
  };

  const handleDownloadScratchbook = () => {
    AudioService.playTerminalBeep(1400, 0.08);
    const cleanTitle = (universeState?.projectName || 'Tangent_Story')
      .replace(/[^a-zA-Z0-9_-]/g, '_');
    const filename = `${cleanTitle}_SCRATCHBOOK.md`;
    const blob = new Blob([compiledScratchbookMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleInsertSnippet = (snippet) => {
    AudioService.playTerminalBeep(900, 0.03);
    setScratchNotes(prev => {
      const spacing = prev.trim() ? '\n\n' : '';
      return `${prev}${spacing}${snippet}`;
    });
  };

  const handleCloneAggregatedElement = (element) => {
    if (isStoryReadOnly) {
      toast?.({ type: 'warning', text: 'Read-only project: clone this module to import elements into Cronicle.' });
      return;
    }
    if (!element) return;
    AudioService.playTerminalBeep(1300, 0.06);
    cloneElementToCronicle(element);
    setClonedFeedback(prev => ({ ...prev, [element.id]: true }));
    setTimeout(() => {
      setClonedFeedback(prev => ({ ...prev, [element.id]: false }));
    }, 2500);
  };

  // ── LIVING MEMORY: PERSONA HANDLERS ──
  const handleCreatePersona = (e) => {
    e.preventDefault();
    if (isStoryReadOnly) {
      toast?.({ type: 'warning', text: 'Read-only project: clone this module to add Cronicle personas.' });
      return;
    }
    if (!newPersonaName.trim()) return;
    AudioService.playTerminalBeep(1200, 0.04);
    const prefix = cronicle?.storyPrefix || 'story';
    const id = `${prefix}_${newPersonaName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Math.random().toString(36).substring(2, 5)}`;
    
    const newPersona = {
      id,
      name: newPersonaName.trim(),
      role: newPersonaRole.trim() || 'Operator',
      current_status: 'active',
      base_physical_stats: { str: 2, dex: 2, int: 2, hp: 30, maxHp: 30 },
      active_inventory: [],
      relationship_matrix: {},
      dynamic_psychological_traits: [],
      acquired_physical_traits: []
    };

    updateCronicle({
      personas: {
        ...personas,
        [id]: newPersona
      }
    });

    setNewPersonaName('');
    setNewPersonaRole('');
  };

  const handlePullUnifiedPersona = (personaElem) => {
    if (isStoryReadOnly) {
      toast?.({ type: 'warning', text: 'Read-only project: clone this module to pull personas into Cronicle.' });
      return;
    }
    if (!personaElem) return;
    AudioService.playTerminalBeep(1250, 0.05);
    const vttUnit = personaElem.vttUnitData || buildVttUnitFromPersona(personaElem, { uniqueInstance: false });
    const prefix = cronicle?.storyPrefix || 'story';
    const baseName = personaElem.title || personaElem.name || 'Operative';
    const id = `${prefix}_${baseName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Math.random().toString(36).substring(2, 5)}`;

    const newPersona = {
      id,
      sourcePersonaId: personaElem.id,
      sourceLabel: personaElem.sourceLabel || (personaElem.isMcmPersona ? 'MCM' : 'FOLIO'),
      autoSyncFolio: !personaElem.isMcmPersona,
      lastFolioSyncAt: personaElem.personaData?.updatedAt || new Date().toISOString(),
      name: baseName,
      role: personaElem.fields?.['char-occu'] || personaElem.fields?.mcmRole || personaElem.fields?.['char-role'] || 'Operator',
      current_status: 'active',
      base_physical_stats: {
        str: vttUnit.attributes?.str ?? 2,
        dex: vttUnit.attributes?.agi ?? 2,
        int: vttUnit.attributes?.int ?? 2,
        hp: vttUnit.hp_max ?? 30,
        maxHp: vttUnit.hp_max ?? 30,
        vitality: vttUnit.vit_max ?? 30,
        defenseDC: vttUnit.defense_dc ?? 12,
        attackBonus: vttUnit.attack_bonus ?? 3
      },
      active_inventory: [
        ...(vttUnit.weapons || []).map((w) => w.name || w.title || w),
        ...(vttUnit.gear || []).map((g) => g.name || g.title || g)
      ].filter(Boolean),
      relationship_matrix: {},
      dynamic_psychological_traits: [
        personaElem.fields?.['char-motive'],
        personaElem.fields?.theLie
      ].filter(Boolean),
      acquired_physical_traits: (vttUnit.features || []).map((f) => f.name || f.title || f).filter(Boolean),
      personaData: personaElem.personaData,
      vttUnitData: vttUnit
    };

    updateCronicle({
      personas: {
        ...personas,
        [id]: newPersona
      }
    });
  };

  const lastAutoSyncSignatureRef = useRef('');

  const linkedFolioMap = useMemo(() => {
    const map = {};
    Object.values(personas || {}).forEach((cp) => {
      const folioPersona = findLinkedFolioPersona(cp, personaRoster);
      if (folioPersona) {
        const drift = detectCronicleFolioDrift(cp, folioPersona);
        map[cp.id] = {
          folioPersona,
          hasDrift: drift.hasDrift,
          changedFields: drift.changedFields
        };
      }
    });
    return map;
  }, [personas, personaRoster]);

  useEffect(() => {
    if (!isOpen || isStoryReadOnly) return;
    const driftedEntries = Object.values(personas || {})
      .filter((cp) => cp && cp.autoSyncFolio !== false && linkedFolioMap[cp.id]?.hasDrift)
      .map((cp) => ({
        cp,
        folioPersona: linkedFolioMap[cp.id].folioPersona,
        sig: `${cp.id}:${linkedFolioMap[cp.id].folioPersona.updatedAt || ''}:${linkedFolioMap[cp.id].changedFields.join(',')}`
      }));

    if (driftedEntries.length === 0) return;
    const batchSig = driftedEntries.map((e) => e.sig).sort().join('|');
    if (batchSig === lastAutoSyncSignatureRef.current) return;
    lastAutoSyncSignatureRef.current = batchSig;

    const nextPersonas = { ...personas };
    driftedEntries.forEach(({ cp, folioPersona }) => {
      nextPersonas[cp.id] = mergeFolioIntoCroniclePersona(cp, folioPersona);
    });
    updateCronicle({ personas: nextPersonas });
  }, [isOpen, isStoryReadOnly, personas, linkedFolioMap, updateCronicle]);

  const handleSyncPersonaFromFolio = (croniclePersonaId) => {
    if (isStoryReadOnly) return;
    const cp = personas[croniclePersonaId];
    const link = linkedFolioMap[croniclePersonaId];
    if (!cp || !link?.folioPersona) return;
    AudioService.playTerminalBeep(1200, 0.04);
    const merged = mergeFolioIntoCroniclePersona(cp, link.folioPersona);
    updateCronicle({
      personas: {
        ...personas,
        [croniclePersonaId]: merged
      }
    });
    toast?.({ type: 'success', text: `Synced "${merged.name}" stats from live Folio roster.` });
  };

  const handlePushPersonaToFolio = (croniclePersonaId) => {
    if (isStoryReadOnly) return;
    const cp = personas[croniclePersonaId];
    const link = linkedFolioMap[croniclePersonaId];
    if (!cp || !link?.folioPersona) return;
    const folioId = link.folioPersona['character-doc-id'] || link.folioPersona.id;
    const patch = buildFolioPatchFromCroniclePersona(cp, link.folioPersona);
    if (!folioId || !patch || typeof updateRosterPersonaFields !== 'function') return;
    const ok = updateRosterPersonaFields(folioId, patch);
    if (ok) {
      AudioService.playTerminalBeep(1280, 0.04);
      toast?.({ type: 'success', text: `Pushed "${cp.name}" Chronicle status & notes to Folio.` });
    }
  };

  const handleDeletePersona = (personaId) => {
    if (isStoryReadOnly) return;
    AudioService.playCombatHit(false);
    const nextPersonas = { ...personas };
    delete nextPersonas[personaId];
    updateCronicle({ personas: nextPersonas });
  };

  const handleAddPersonaTrait = (personaId, type = 'physical') => {
    if (isStoryReadOnly) return;
    const val = (traitInputs[`${personaId}_${type}`] || '').trim();
    if (!val) return;
    AudioService.playTerminalBeep(1100, 0.03);
    applyCronicleDelta({
      id: `man_${Date.now()}`,
      entityId: personaId,
      action: 'add_trait',
      target: type,
      value: val
    });
    setTraitInputs(prev => ({ ...prev, [`${personaId}_${type}`]: '' }));
  };

  const handleRemovePersonaTrait = (personaId, traitValue, type = 'physical') => {
    if (isStoryReadOnly) return;
    applyCronicleDelta({
      id: `man_${Date.now()}`,
      entityId: personaId,
      action: 'remove_trait',
      target: type,
      value: traitValue
    });
  };

  const handleAddInventoryItem = (personaId) => {
    if (isStoryReadOnly) return;
    const val = (inventoryInputs[personaId] || '').trim();
    if (!val) return;
    AudioService.playTerminalBeep(1100, 0.03);
    applyCronicleDelta({
      id: `man_${Date.now()}`,
      entityId: personaId,
      action: 'add_item',
      value: val
    });
    setInventoryInputs(prev => ({ ...prev, [personaId]: '' }));
  };

  const handleRemoveInventoryItem = (personaId, item) => {
    if (isStoryReadOnly) return;
    applyCronicleDelta({
      id: `man_${Date.now()}`,
      entityId: personaId,
      action: 'remove_item',
      value: item
    });
  };

  const handleUpdateRelationship = (personaId, targetId, targetScore) => {
    if (isStoryReadOnly) return;
    const parsedScore = parseInt(targetScore, 10);
    applyCronicleDelta({
      id: `man_${Date.now()}`,
      entityId: personaId,
      action: 'update_relationship',
      mode: 'set',
      target: targetId,
      value: Number.isNaN(parsedScore) ? 0 : parsedScore
    });
  };

  // ── LIVING MEMORY: LOCATION HANDLERS ──
  const handleCreateLocation = (e) => {
    e.preventDefault();
    if (isStoryReadOnly) return;
    if (!newLocationName.trim()) return;
    AudioService.playTerminalBeep(1200, 0.04);
    const prefix = cronicle?.storyPrefix || 'story';
    const id = `${prefix}_${newLocationName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Math.random().toString(36).substring(2, 5)}`;

    const newLoc = {
      id,
      name: newLocationName.trim(),
      current_geospatial_state: newLocationState,
      faction_control: newLocationFaction.trim() || 'Independent',
      environmental_hazards: [],
      occupant_lists: [],
      tactical_gm_notes: ''
    };

    updateCronicle({
      locations: {
        ...locations,
        [id]: newLoc
      }
    });

    setNewLocationName('');
    setNewLocationFaction('');
  };

  const handleDeleteLocation = (locationId) => {
    if (isStoryReadOnly) return;
    AudioService.playCombatHit(false);
    const nextLocs = { ...locations };
    delete nextLocs[locationId];
    updateCronicle({ locations: nextLocs });
  };

  const handleAddHazard = (locationId) => {
    if (isStoryReadOnly) return;
    const val = (hazardInputs[locationId] || '').trim();
    if (!val) return;
    AudioService.playTerminalBeep(1100, 0.03);
    applyCronicleDelta({
      id: `man_${Date.now()}`,
      entityId: locationId,
      action: 'add_hazard',
      value: val
    });
    setHazardInputs(prev => ({ ...prev, [locationId]: '' }));
  };

  const handleRemoveHazard = (locationId, hazard) => {
    if (isStoryReadOnly) return;
    applyCronicleDelta({
      id: `man_${Date.now()}`,
      entityId: locationId,
      action: 'remove_hazard',
      value: hazard
    });
  };

  // ── LIVING MEMORY: TIMELINE HANDLERS ──
  const handleAddTimelineEvent = (e) => {
    e.preventDefault();
    if (isStoryReadOnly) return;
    if (!newTimelineTitle.trim()) return;
    AudioService.playTerminalBeep(1200, 0.04);

    const entities = newTimelineEntities
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    applyCronicleDelta({
      id: `man_${Date.now()}`,
      action: 'add_timeline_event',
      sceneTitle: newTimelineTitle.trim(),
      value: newTimelineSummary.trim() || 'Narrative milestone established.',
      involved_entities: entities
    });

    setNewTimelineTitle('');
    setNewTimelineSummary('');
    setNewTimelineEntities('');
  };

  const handleDeleteTimelineEvent = (eventId) => {
    if (isStoryReadOnly) return;
    AudioService.playCombatHit(false);
    updateCronicle({
      timeline: timeline.filter(t => t.id !== eventId)
    });
  };

  // ── LIVING MEMORY: WORKING COPY PROTOCOL ──
  const handleCloneSelectedElement = () => {
    if (isStoryReadOnly) {
      toast?.({ type: 'warning', text: 'Read-only story: cloning working copies into Cronicle is disabled.' });
      return;
    }
    if (!selectedElementToClone) return;
    const target = unifiedCatalog.find(e => e.id === selectedElementToClone);
    if (target) {
      AudioService.playTerminalBeep(1300, 0.06);
      cloneElementToCronicle(target);
      setSelectedElementToClone('');
    }
  };

  const handleDeleteWorkingCopy = (copyId) => {
    if (isStoryReadOnly) {
      toast?.({ type: 'warning', text: 'Read-only story: deleting working copies is disabled.' });
      return;
    }
    AudioService.playCombatHit(false);
    const nextCopies = { ...workingCopies };
    delete nextCopies[copyId];
    const nextPersonas = { ...personas };
    delete nextPersonas[copyId];
    const nextLocations = { ...locations };
    delete nextLocations[copyId];
    updateCronicle({
      workingCopies: nextCopies,
      personas: nextPersonas,
      locations: nextLocations
    });
  };

  // ── EXPORT / IMPORT HANDLERS ──
  const handleExportJSON = () => {
    AudioService.playTerminalBeep(1400, 0.06);
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(cronicle, null, 2));
    const a = document.createElement('a');
    a.setAttribute("href", dataStr);
    a.setAttribute("download", `${cronicle?.storyPrefix || 'story'}_CRONICLE.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleImportJSON = (e) => {
    if (isStoryReadOnly) {
      toast?.({ type: 'warning', text: 'Read-only story: importing Cronicle state is disabled.' });
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (imported && (imported.personas || imported.locations || imported.timeline)) {
          updateCronicle(imported);
          AudioService.playTerminalBeep(1400, 0.1);
          toast({ type: 'success', text: "CRONICLE state successfully imported!" });
        } else {
          toast({ type: 'error', text: "Invalid CRONICLE JSON format." });
        }
      } catch (err) {
        toast({ type: 'error', text: "Failed to parse JSON file." });
      }
    };
    reader.readAsText(file);
  };

  // Filtered elements used
  const filteredElements = !isOpen ? [] : elementsUsed.filter(el => {
    if (elementTypeFilter !== 'ALL' && (el.type || 'Custom').toLowerCase() !== elementTypeFilter.toLowerCase()) {
      return false;
    }
    if (!elementSearch) return true;
    const q = elementSearch.toLowerCase();
    return (
      (el.title && el.title.toLowerCase().includes(q)) ||
      (el.type && el.type.toLowerCase().includes(q)) ||
      (el.summary && el.summary.toLowerCase().includes(q)) ||
      (Array.isArray(el.usedIn) && el.usedIn.some(s => s.toLowerCase().includes(q)))
    );
  });

  // Unique element types for filtering pills
  const availableElementTypes = useMemo(() => {
    if (!isOpen) return [];
    const set = new Set();
    elementsUsed.forEach(e => {
      if (e.type) set.add(e.type);
    });
    return Array.from(set).sort();
  }, [isOpen, elementsUsed]);

  // Highlighted or filtered markdown display
  const displayedMarkdown = useMemo(() => {
    if (!isOpen) return '';
    if (!docSearchQuery.trim()) return compiledScratchbookMarkdown;
    const q = docSearchQuery.trim().toLowerCase();
    const lines = String(compiledScratchbookMarkdown || '').split('\n');
    const filtered = lines.filter(line => line.trim().startsWith('#') || line.toLowerCase().includes(q));
    return filtered.length > 0 ? filtered.join('\n') : `No Scratchbook entries matching "${docSearchQuery.trim()}".`;
  }, [isOpen, compiledScratchbookMarkdown, docSearchQuery]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[220] flex items-start sm:items-center justify-center p-2 sm:p-4 pt-8 sm:pt-14 pb-8 overflow-y-auto bg-black/85 backdrop-blur-md font-sans select-none animate-in fade-in duration-150"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="bg-[#0b0f19] border-2 border-cyan-400/80 w-full max-w-7xl my-auto max-h-[calc(100vh-4rem)] sm:max-h-[92vh] h-[92vh] rounded-2xl shadow-[0_0_60px_rgba(6,182,212,0.35)] flex flex-col overflow-hidden text-slate-200">
        
        {/* ── TOP HEADER BAR ── */}
        <div className="px-5 py-3 bg-[#080c14] border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-purple-600 to-cyan-500 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(245,158,11,0.35)] shrink-0">
              📜
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-amber-300 font-mono">
                  CRONICLE: Living Memory &amp; Campaign Dossier
                </h2>
                <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/40 text-[10px] font-mono font-bold text-cyan-300 uppercase">
                  Story Prefix: {cronicle?.storyPrefix || 'story'}
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-400 font-mono">
                Single Source of Truth • Living Memory • Working Copies • Architect Directives &amp; Compiled Dossier
              </p>
            </div>
          </div>

          {/* Quick Actions & Close */}
          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={handleCopyScratchbookMarkdown}
              className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Copy complete compiled Cronicle Markdown to clipboard"
            >
              {copiedDoc ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} className="text-amber-400" />}
              <span className="hidden sm:inline">{copiedDoc ? 'Copied!' : 'Copy MD'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadScratchbook}
              className="px-2.5 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 hover:text-white rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Download compiled Cronicle as a Markdown (.md) file"
            >
              <Download size={12} />
              <span className="hidden sm:inline">Download .MD</span>
            </button>

            <button
              type="button"
              onClick={handleExportJSON}
              className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Export Cronicle state JSON"
            >
              <FileCode size={12} className="text-purple-400" />
              <span className="hidden md:inline">JSON</span>
            </button>

            <label className={`px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm ${
              isStoryReadOnly ? 'opacity-40 cursor-not-allowed text-slate-500' : 'hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer'
            }`}>
              <Upload size={12} className="text-cyan-400" />
              <span className="hidden md:inline">Import</span>
              <input type="file" accept=".json" disabled={isStoryReadOnly} onChange={handleImportJSON} className="hidden" />
            </label>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer ml-1"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* ── UNIFIED CRONICLE NAVIGATION TABS ── */}
        <div className="px-5 py-2.5 bg-[#101623] border-b border-slate-800 flex flex-wrap gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setMemoryTab('working_memory')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              memoryTab === 'working_memory'
                ? 'bg-amber-950 text-amber-300 border border-amber-500/80 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Brain size={13} />
            <span>Working Memory &amp; Notes</span>
          </button>

          <button
            type="button"
            onClick={() => setMemoryTab('deltas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              memoryTab === 'deltas'
                ? 'bg-amber-950 text-amber-300 border border-amber-500/80 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Activity size={13} />
            <span>Pending Deltas</span>
            {pendingDeltas.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMemoryTab('personas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              memoryTab === 'personas'
                ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/80 shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Users size={13} />
            <span>Persona Matrix</span>
          </button>

          <button
            type="button"
            onClick={() => setMemoryTab('world')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              memoryTab === 'world'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/80 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Globe size={13} />
            <span>World State</span>
          </button>

          <button
            type="button"
            onClick={() => setMemoryTab('timeline')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              memoryTab === 'timeline'
                ? 'bg-indigo-950 text-indigo-300 border border-indigo-500/80 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Clock size={13} />
            <span>Timeline</span>
          </button>

          <button
            type="button"
            onClick={() => setMemoryTab('calendar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              memoryTab === 'calendar'
                ? 'bg-indigo-950 text-indigo-200 border border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <span>🗓️</span>
            <span>Sci-Fi Calendar</span>
          </button>

          <button
            type="button"
            onClick={() => setMemoryTab('working_copies')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              memoryTab === 'working_copies'
                ? 'bg-purple-950 text-purple-300 border border-purple-500/80 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Copy size={13} />
            <span>Working Copies &amp; Elements</span>
          </button>

          <button
            type="button"
            onClick={() => setMemoryTab('scratchbook_doc')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              memoryTab === 'scratchbook_doc'
                ? 'bg-amber-950/90 text-amber-300 border border-amber-500/80 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <FileText size={13} />
            <span>Compiled Dossier (.md)</span>
          </button>
        </div>

        {/* ── MAIN CONTENT VIEWPORT ── */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {memoryTab === 'working_memory' && (
            <CronicleWorkingMemoryTab
              workingMemory={workingMemory}
              updateWorkingMemory={updateWorkingMemory}
              locations={locations}
              personas={personas}
              contextPreview={contextPreview}
              scratchNotes={scratchNotes}
              setScratchNotes={setScratchNotes}
              isNotesSaved={isNotesSaved}
              handleSaveScratchNotes={handleSaveScratchNotes}
              handleInsertSnippet={handleInsertSnippet}
              isStoryReadOnly={isStoryReadOnly}
            />
          )}

          {memoryTab === 'deltas' && (
            <CronicleDeltaReviewTab
              pendingDeltas={pendingDeltas}
              acceptPendingDelta={acceptPendingDelta}
              rejectPendingDelta={rejectPendingDelta}
              acceptAllPendingDeltas={acceptAllPendingDeltas}
              clearPendingDeltas={clearPendingDeltas}
              isStoryReadOnly={isStoryReadOnly}
            />
          )}

          {memoryTab === 'personas' && (
            <CroniclePersonasTab
              personas={personas}
              availablePersonas={unifiedPersonaList}
              onPullUnifiedPersona={handlePullUnifiedPersona}
              linkedFolioMap={linkedFolioMap}
              onSyncFromFolio={handleSyncPersonaFromFolio}
              onPushToFolio={handlePushPersonaToFolio}
              isStoryReadOnly={isStoryReadOnly}
              newPersonaName={newPersonaName}
              setNewPersonaName={setNewPersonaName}
              newPersonaRole={newPersonaRole}
              setNewPersonaRole={setNewPersonaRole}
              handleCreatePersona={handleCreatePersona}
              handleDeletePersona={handleDeletePersona}
              applyCronicleDelta={applyCronicleDelta}
              traitInputs={traitInputs}
              setTraitInputs={setTraitInputs}
              inventoryInputs={inventoryInputs}
              setInventoryInputs={setInventoryInputs}
              handleAddPersonaTrait={handleAddPersonaTrait}
              handleRemovePersonaTrait={handleRemovePersonaTrait}
              handleAddInventoryItem={handleAddInventoryItem}
              handleRemoveInventoryItem={handleRemoveInventoryItem}
              handleUpdateRelationship={handleUpdateRelationship}
            />
          )}

          {memoryTab === 'world' && (
            <CronicleWorldTab
              locations={locations}
              personas={personas}
              newLocationName={newLocationName}
              setNewLocationName={setNewLocationName}
              newLocationState={newLocationState}
              setNewLocationState={setNewLocationState}
              newLocationFaction={newLocationFaction}
              setNewLocationFaction={setNewLocationFaction}
              handleCreateLocation={handleCreateLocation}
              handleDeleteLocation={handleDeleteLocation}
              applyCronicleDelta={applyCronicleDelta}
              hazardInputs={hazardInputs}
              setHazardInputs={setHazardInputs}
              handleAddHazard={handleAddHazard}
              handleRemoveHazard={handleRemoveHazard}
              isStoryReadOnly={isStoryReadOnly}
            />
          )}

          {memoryTab === 'timeline' && (
            <CronicleTimelineTab
              timeline={timeline}
              newTimelineTitle={newTimelineTitle}
              setNewTimelineTitle={setNewTimelineTitle}
              newTimelineSummary={newTimelineSummary}
              setNewTimelineSummary={setNewTimelineSummary}
              newTimelineEntities={newTimelineEntities}
              setNewTimelineEntities={setNewTimelineEntities}
              handleAddTimelineEvent={handleAddTimelineEvent}
              handleDeleteTimelineEvent={handleDeleteTimelineEvent}
              isStoryReadOnly={isStoryReadOnly}
            />
          )}

          {memoryTab === 'calendar' && (
            <CronicleCalendarTab
              calendarState={cronicle?.calendar || null}
              onUpdateCalendar={(nextCalendar) => {
                if (!isStoryReadOnly) updateCronicle?.({ calendar: nextCalendar });
              }}
              isStoryReadOnly={isStoryReadOnly}
            />
          )}

          {memoryTab === 'working_copies' && (
            <CronicleWorkingCopiesTab
              workingCopies={workingCopies}
              elementsCatalog={unifiedCatalog}
              storyPrefix={cronicle?.storyPrefix}
              selectedElementToClone={selectedElementToClone}
              setSelectedElementToClone={setSelectedElementToClone}
              handleCloneSelectedElement={handleCloneSelectedElement}
              handleDeleteWorkingCopy={handleDeleteWorkingCopy}
              elementsUsed={elementsUsed}
              elementSearch={elementSearch}
              setElementSearch={setElementSearch}
              elementTypeFilter={elementTypeFilter}
              setElementTypeFilter={setElementTypeFilter}
              availableElementTypes={availableElementTypes}
              filteredElements={filteredElements}
              clonedFeedback={clonedFeedback}
              handleCloneAggregatedElement={handleCloneAggregatedElement}
              isStoryReadOnly={isStoryReadOnly}
            />
          )}

          {memoryTab === 'scratchbook_doc' && (
            <CronicleScratchbookDocTab
              compiledScratchbookMarkdown={compiledScratchbookMarkdown}
              displayedMarkdown={displayedMarkdown}
              docSearchQuery={docSearchQuery}
              setDocSearchQuery={setDocSearchQuery}
              elementsCount={elementsUsed.length}
              scenariosCount={universeState?.scenarios?.length || 0}
              copiedDoc={copiedDoc}
              handleCopyScratchbookMarkdown={handleCopyScratchbookMarkdown}
              handleDownloadScratchbook={handleDownloadScratchbook}
              onNavigateToNotes={() => setMemoryTab('working_memory')}
            />
          )}
        </div>
      </div>
    </div>
  );
}
