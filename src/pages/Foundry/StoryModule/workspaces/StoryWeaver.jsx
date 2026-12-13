/**
 * @file StoryWeaver.jsx
 * @description Consolidated Story Weaver Workspace for ADE Studio.
 * Intelligently unites:
 *   1. Prose & Manuscript Authoring: Rich text (ReactQuill), live word telemetry, reading time,
 *      POV character lock, and AI pair-authoring (Continue, Expand, Polish, Extract State Deltas).
 *   2. Outline & Scene Beats: High-level scenario plot outline and beat-by-beat progression.
 *   3. Creative Genesis: Guidance Gems (Genre, Tone, Mood, Conflict) & premise brainstorming.
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useStory } from '../../../../context/CampaignContext';
import { useAuth } from '../../../../context/AuthContext';
import { useVoiceChat } from '../../../../context/VoiceChatContext';
import { useFolio } from '../../../../context/FolioContext';
import { useDBM } from '../../../../context/DBMContext';
import { persistAdeElement } from '../../../../utils/adeElementPersistence';
import { AudioService } from '../../../../services/audioService';
import ChatParser from '../../../../components/UI/ChatParser';
import { generateContent, streamContent } from '../../../../services/aimeService';
import { extractNarrativeDeltas } from '../../../../services/cronicleService';
import { parseBracketToken } from '../../../../services/hyperlinkResolver';
import crdtCollabService from '../../../../services/crdtCollabService';
import { GUIDANCE_GEMS } from '../guidanceGemsConfig';
import StoryElementExtractorModal from '../StoryElementExtractorModal';
import EditElementModal from '../../ElementForge/EditElementModal';
import { getTypePillStyle } from '../../ElementForge/elementSchemas';
import AimeGuidanceButton from '../../../../components/StoryFoundry/AimeGuidanceButton';
import AimeGuidanceFlyout from '../../../../components/StoryFoundry/AimeGuidanceFlyout';
import { parseAimeAssetFile } from '../../../../services/aimeAssetFileService';
import AimeCanvasSculptor from './AimeCanvasSculptor';
import ArchitectIdeationModal from './ArchitectIdeationModal';
import EpistemicPlayPanel from './EpistemicPlayPanel';
import WeaverSlashCommandMenu from './weaver/WeaverSlashCommandMenu';
import WikiHoverDossierCard from './weaver/WikiHoverDossierCard';
import RevisionHistoryDrawer from './weaver/RevisionHistoryDrawer';
import { createRevisionSnapshot, appendRevisionSnapshot } from '../../../../services/revisionSnapshotService';
import { lintCanonContent, applyAutoFix } from '../../../../services/canonRulesLinterService';
import { 
  Feather, 
  UserCheck, 
  Clock, 
  Hash, 
  Copy, 
  Check, 
  Sparkles, 
  Loader2, 
  Download, 
  BookOpen, 
  Layers, 
  Target, 
  RefreshCw, 
  Send, 
  ArrowRight, 
  CornerDownRight, 
  FileText, 
  ChevronDown,
  Wand2,
  Sliders,
  MapPin,
  Activity,
  Radio,
  Map as MapIcon,
  Plus,
  Zap,
  Terminal,
  ShieldAlert,
  Box,
  Edit3,
  Search,
  Link2,
  Tag,
  X,
  Bookmark,
  Columns,
  MoreHorizontal,
  Trash2,
  PanelLeftClose,
  PanelLeft
} from 'lucide-react';
import { useAdeStore } from '../../store/adeStore';
import { useShallow } from 'zustand/react/shallow';

let adeQuillBlotsRegistered = false;
function registerAdeQuillBlots() {
  if (adeQuillBlotsRegistered) return;
  try {
    const Quill = ReactQuill?.Quill;
    if (!Quill || typeof Quill.import !== 'function' || typeof Quill.register !== 'function') return;
    const Block = Quill.import('blots/block');
    const Inline = Quill.import('blots/inline');
    const BlockEmbed = Quill.import('blots/block/embed');
    if (Block) {
      class ReadAloudBlot extends Block {}
      ReadAloudBlot.blotName = 'ade-read-aloud';
      ReadAloudBlot.tagName = 'BLOCKQUOTE';
      ReadAloudBlot.className = 'ade-read-aloud';

      class GmSecretBlot extends Block {
        static create(value) {
          const node = super.create(value);
          node.setAttribute('data-gm-secret', 'true');
          return node;
        }
      }
      GmSecretBlot.blotName = 'ade-gm-secret';
      GmSecretBlot.tagName = 'DIV';
      GmSecretBlot.className = 'ade-gm-secret';

      class StatblockBlot extends Block {}
      StatblockBlot.blotName = 'ade-statblock-card';
      StatblockBlot.tagName = 'DIV';
      StatblockBlot.className = 'ade-statblock-card';

      class WaypointBlot extends Block {}
      WaypointBlot.blotName = 'ade-waypoint';
      WaypointBlot.tagName = 'DIV';
      WaypointBlot.className = 'ade-waypoint';

      Quill.register(ReadAloudBlot, true);
      Quill.register(GmSecretBlot, true);
      Quill.register(StatblockBlot, true);
      Quill.register(WaypointBlot, true);
    }
    if (Inline) {
      class SkillCheckBlot extends Inline {
        static create(value) {
          const node = super.create(value);
          if (value && typeof value === 'object') {
            if (value.skill) node.setAttribute('data-skill', String(value.skill));
            if (value.dc !== undefined) node.setAttribute('data-dc', String(value.dc));
          }
          return node;
        }
        static formats(node) {
          if (!node?.getAttribute) return true;
          return {
            skill: node.getAttribute('data-skill') || undefined,
            dc: node.getAttribute('data-dc') || undefined
          };
        }
      }
      SkillCheckBlot.blotName = 'ade-skill-check';
      SkillCheckBlot.tagName = 'SPAN';
      SkillCheckBlot.className = 'ade-skill-check';
      Quill.register(SkillCheckBlot, true);

      class EntityChipBlot extends Inline {
        static create(value) {
          const node = super.create(value);
          if (value && typeof value === 'object') {
            if (value.entityId) node.setAttribute('data-entity-id', String(value.entityId));
            if (value.entityType) node.setAttribute('data-entity-type', String(value.entityType));
            if (value.entityTitle) node.setAttribute('data-entity-title', String(value.entityTitle));
          }
          return node;
        }
        static formats(node) {
          if (!node?.getAttribute) return true;
          return {
            entityId: node.getAttribute('data-entity-id') || undefined,
            entityType: node.getAttribute('data-entity-type') || undefined,
            entityTitle: node.getAttribute('data-entity-title') || undefined
          };
        }
      }
      EntityChipBlot.blotName = 'tangent-entity-chip';
      EntityChipBlot.tagName = 'SPAN';
      EntityChipBlot.className = 'tangent-entity-chip';
      Quill.register(EntityChipBlot, true);
    }
    if (BlockEmbed) {
      class SceneDividerBlot extends BlockEmbed {}
      SceneDividerBlot.blotName = 'ade-scene-divider';
      SceneDividerBlot.tagName = 'HR';
      SceneDividerBlot.className = 'ade-scene-divider';
      Quill.register(SceneDividerBlot, true);
    }
    adeQuillBlotsRegistered = true;
  } catch {
    // Safe no-op in mocked/SSR environments
  }
}
registerAdeQuillBlots();

export default function StoryWeaver({ 
  activeNode, 
  updateStory, 
  guidanceGems = '', 
  onSelectScenarioWorkspaceTab,
  onSwitchView,
  isSplitView,
  setIsSplitView,
  viewportSplit,
  setViewportSplit,
  handleOpenAddModal,
  handleDeleteElement,
  locationPath,
  modePulldown,
  stageHandoff
}) {
  const { 
    universeState, 
    updateCreativeState,
    updateOutline,
    updateSceneBeats,
    updateDraft,
    elementsCatalog,
    updateSavedElement,
    deleteSavedElement,
    mapsCatalog,
    setActiveMapId,
    addMap,
    addStory,
    setActiveScenarioId,
    cronicle,
    stageCronicleDeltas,
    isStoryReadOnly = false
  } = useStory();

  const { currentUser, userHandle, isAdmin = false } = useAuth() || {};
  const { activeRoom = null, participants = [] } = useVoiceChat() || {};
  const navigate = useNavigate();

  // Outliner tree collapse/expand state from ADE store
  const { isTreeExpanded, toggleTreeExpanded } = useAdeStore(
    useShallow((state) => ({
      isTreeExpanded: state.isTreeExpanded,
      toggleTreeExpanded: state.toggleTreeExpanded
    }))
  );

  // Document Pulldown State (Consolidated POV, Epistemic Play, AI Assist, Actions)
  const [isDocDropdownOpen, setIsDocDropdownOpen] = useState(false);
  const docDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (docDropdownRef.current && !docDropdownRef.current.contains(e.target)) {
        setIsDocDropdownOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleClickOutside, true);
    return () => window.removeEventListener('pointerdown', handleClickOutside, true);
  }, []);

  // Story Element Extractor Modal State
  const [isExtractorModalOpen, setIsExtractorModalOpen] = useState(false);
  const [extractInitialText, setExtractInitialText] = useState('');
  const [isAimeGuidanceOpen, setIsAimeGuidanceOpen] = useState(false);
  const [isSlashMenuOpen, setIsSlashMenuOpen] = useState(false);
  const [isRevisionDrawerOpen, setIsRevisionDrawerOpen] = useState(false);
  const [isCanonPanelOpen, setIsCanonPanelOpen] = useState(false);
  const [hoveredWikiElement, setHoveredWikiElement] = useState(null);

  // Weaver Sub-Modes: 'manuscript' | 'outline' | 'tactical' | 'genesis'
  const [weaverTab, setWeaverTab] = useState('manuscript');

  // Unified Map Catalog access (global mapsCatalog + project maps)
  const allAvailableMaps = useMemo(() => {
    const catalog = mapsCatalog || [];
    const projectMaps = (universeState?.maps || []).filter(m => !catalog.some(cm => cm.id === m.id));
    return [...catalog, ...projectMaps];
  }, [mapsCatalog, universeState?.maps]);

  const linkedMap = useMemo(() => {
    if (!activeNode?.mapId) return null;
    return allAvailableMaps.find(m => m.id === activeNode.mapId) || null;
  }, [activeNode?.mapId, allAvailableMaps]);

  const [isGeneratingTacticalProse, setIsGeneratingTacticalProse] = useState(false);

  // Manuscript / Prose State
  const quillRef = useRef(null);
  const slashTriggerIndexRef = useRef(null);
  const [content, setContent] = useState(activeNode?.content || '');
  const [activePov, setActivePov] = useState(activeNode?.fields?.pov || '');
  const [copied, setCopied] = useState(false);
  const [isAiWorking, setIsAiWorking] = useState(false);
  const [aiActionLabel, setAiActionLabel] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Outline & Beats State
  const [outline, setOutline] = useState(activeNode?.fields?.storyOutline || universeState?.creativeState?.storyOutline || '');
  const [sceneBeats, setSceneBeats] = useState(activeNode?.fields?.sceneBeats || universeState?.creativeState?.sceneBeats || '');
  const [isGeneratingOutline, setIsGeneratingOutline] = useState(false);
  const [isGeneratingBeats, setIsGeneratingBeats] = useState(false);

  // Architect Ideation & Epistemic Interaction State
  const [isIdeationModalOpen, setIsIdeationModalOpen] = useState(false);
  const [selectedIdeationType, setSelectedIdeationType] = useState('Climax');
  const [isEpistemicPanelOpen, setIsEpistemicPanelOpen] = useState(false);

  // Real-time collaborative CRDT state
  const [collabStatus, setCollabStatus] = useState(() => crdtCollabService.getCollabStatus());
  const [remoteMergeNotice, setRemoteMergeNotice] = useState(null);
  const lastUserInputAtRef = useRef(0);

  // In-Book Element Editor State
  const [editingWikiElement, setEditingWikiElement] = useState(null);
  const [isDragOverCanvas, setIsDragOverCanvas] = useState(false);
  const [recentlyDroppedElement, setRecentlyDroppedElement] = useState(null);

  // Compute referenced elements from manuscript, outline, beats
  const referencedElements = useMemo(() => {
    const catalog = elementsCatalog || [];
    if (catalog.length === 0) return [];
    const allText = `${content || ''} ${outline || ''} ${sceneBeats || ''}`.toLowerCase();
    
    // Explicit [[wiki links]]
    const wikiTags = new Set();
    const regex = /\[\[(.*?)\]\]/g;
    let match;
    while ((match = regex.exec(allText)) !== null) {
      if (match[1]?.trim()) {
        wikiTags.add(match[1].trim().toLowerCase());
      }
    }

    return catalog.filter(el => {
      const titleLower = el.title?.toLowerCase() || '';
      return wikiTags.has(titleLower) || (titleLower.length >= 4 && allText.includes(titleLower));
    });
  }, [content, outline, sceneBeats, elementsCatalog]);

  const handleSaveWikiElement = async (saved, options = {}) => {
    const res = await persistAdeElement({
      element: saved,
      elementsCatalog,
      updateSavedElement,
      saveEntry,
      saveCurrentToRoster,
      showToast: (payload) => showToast(typeof payload === 'string' ? payload : (payload?.text || `✓ Saved "${saved?.title || 'element'}"`)),
      isStoryReadOnly: Boolean(isStoryReadOnly),
      fromEditModal: true,
      isAdmin: Boolean(isAdmin),
      activeStoryId: universeState?.id || null
    });
    if (!res) return null;
    if (options?.closeAfter !== false) {
      setEditingWikiElement(null);
    }
    return res;
  };

  const handleDeleteWikiElement = (id) => {
    if (isStoryReadOnly) return;
    if (typeof deleteSavedElement === 'function' && id) {
      deleteSavedElement(id);
      showToast('✓ Deleted element');
    }
    setEditingWikiElement(null);
  };

  // Canvas Drag & Drop Ingestion Handler
  const handleCanvasDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOverCanvas(false);

    // 1. Check for dragged element from Left Outliner Rail or Story Wiki
    const wikiElementData = e.dataTransfer.getData('application/x-tangent-wiki-element');
    const scenarioData = e.dataTransfer.getData('application/x-tangent-scenario');
    const plainText = e.dataTransfer.getData('text/plain');

    if (wikiElementData) {
      if (isStoryReadOnly) {
        showToast('Read-only story: unlock or clone this project before dropping elements into prose.', 'warning');
        return;
      }
      try {
        const elem = JSON.parse(wikiElementData);
        if (elem?.title) {
          const wikiTag = `[[${elem.title}]] `;
          const quill = quillRef.current?.getEditor();
          if (quill) {
            const range = quill.getSelection() || { index: Math.max(0, quill.getLength() - 1) };
            quill.insertText(range.index, wikiTag, 'user');
            quill.setSelection(range.index + wikiTag.length);
            if (quill.root?.innerHTML !== undefined) {
              handleContentChange(quill.root.innerHTML, null, 'user');
            }
          } else {
            handleContentChange((content || '') + ` ${wikiTag}`, null, 'user');
          }
          if (elem.id && activeNode?.id && typeof updateStory === 'function') {
            const existingLinked = Array.isArray(activeNode.linkedElements) ? activeNode.linkedElements : [];
            const existingHub = Array.isArray(activeNode.assetHub) ? activeNode.assetHub : [];
            const nextLinked = existingLinked.includes(elem.id) ? existingLinked : [...existingLinked, elem.id];
            const inHub = existingHub.some((entry) => (typeof entry === 'string' ? entry === elem.id : entry?.assetId === elem.id));
            const nextHub = inHub
              ? existingHub
              : [
                  ...existingHub,
                  {
                    assetId: elem.id,
                    assetTitle: elem.title,
                    assetType: elem.type || 'Element',
                    importance: 'typical',
                    annotation: 'Dropped onto Story Canvas'
                  }
                ];
            updateStory(activeNode.id, { linkedElements: nextLinked, assetHub: nextHub });
          }
          setRecentlyDroppedElement(elem);
          showToast(`✓ Inserted [[${elem.title}]] into Story Canvas`);
          AudioService.playTerminalBeep(1200, 0.03);
          return;
        }
      } catch (err) {
        console.warn('Failed to parse dropped element data:', err);
      }
    }

    // 2. Check for dragged scenario node (chapter link)
    if (scenarioData) {
      try {
        const sc = JSON.parse(scenarioData);
        if (sc?.title) {
          const link = `[[Chapter: ${sc.title}]] `;
          const quill = quillRef.current?.getEditor();
          if (quill) {
            const range = quill.getSelection() || { index: Math.max(0, quill.getLength() - 1) };
            quill.insertText(range.index, link, 'user');
            quill.setSelection(range.index + link.length);
            if (quill.root?.innerHTML !== undefined) {
              handleContentChange(quill.root.innerHTML, null, 'user');
            }
          } else {
            handleContentChange((content || '') + ` ${link}`, null, 'user');
          }
          showToast(`✓ Linked [[Chapter: ${sc.title}]] into Canvas`);
          AudioService.playTerminalBeep(1200, 0.03);
          return;
        }
      } catch (err) {
        console.warn('Failed to parse dropped scenario data:', err);
      }
    }

    // 3. Check for dropped external file(s)
    if (e.dataTransfer.files?.length > 0) {
      const file = e.dataTransfer.files[0];
      file.text().then(text => {
        try {
          const parsed = parseAimeAssetFile(text, file.name);
          if (parsed?.title) {
            if (typeof updateSavedElement === 'function') {
              updateSavedElement(parsed.id, parsed);
            }
            const wikiTag = `[[${parsed.title}]] `;
            const quill = quillRef.current?.getEditor();
            if (quill) {
              const range = quill.getSelection() || { index: Math.max(0, quill.getLength() - 1) };
              quill.insertText(range.index, wikiTag, 'user');
              quill.setSelection(range.index + wikiTag.length);
              if (quill.root?.innerHTML !== undefined) {
                handleContentChange(quill.root.innerHTML, null, 'user');
              }
            } else {
              handleContentChange((content || '') + ` ${wikiTag}`, null, 'user');
            }
            setRecentlyDroppedElement(parsed);
            showToast(`✓ Imported & inserted [[${parsed.title}]] into Canvas`);
            AudioService.playCriticalChime(true);
          }
        } catch (err) {
          console.warn('Canvas file drop parse failed:', err);
        }
      });
      return;
    }

    // 4. Fallback plain text [[Wiki]]
    if (plainText && plainText.startsWith('[[') && plainText.endsWith(']]')) {
      const quill = quillRef.current?.getEditor();
      if (quill) {
        const range = quill.getSelection() || { index: Math.max(0, quill.getLength() - 1) };
        quill.insertText(range.index, `${plainText} `, 'user');
        quill.setSelection(range.index + plainText.length + 1);
        if (quill.root?.innerHTML !== undefined) {
          handleContentChange(quill.root.innerHTML, null, 'user');
        }
      } else {
        handleContentChange((content || '') + ` ${plainText} `, null, 'user');
      }
      showToast(`✓ Inserted ${plainText}`);
    }
  };

  // Embed full element description, pitch & attributes directly into story prose
  const handleEmbedElementContent = (elem) => {
    if (!elem) return;
    const desc = elem.fields?.description || elem.fields?.oneLinePitch || elem.content?.replace(/<[^>]+>/g, ' ') || 'No description recorded.';
    const pitch = elem.fields?.oneLinePitch ? `<p><em>${elem.fields.oneLinePitch}</em></p>` : '';
    const formattedHtml = `<blockquote style="border-left: 3px solid #06b6d4; padding-left: 12px; margin: 12px 0; color: #a5f3fc; background: rgba(8, 51, 68, 0.3); border-radius: 4px; padding-top: 6px; padding-bottom: 6px;"><strong style="color: #38bdf8; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 4px;">📖 ${elem.type || 'Element'}: ${elem.title}</strong>${pitch}<p>${desc}</p></blockquote><p></p>`;

    const quill = quillRef.current?.getEditor();
    if (quill) {
      const range = quill.getSelection() || { index: Math.max(0, quill.getLength() - 1) };
      quill.clipboard.dangerouslyPasteHTML(range.index, formattedHtml, 'user');
      if (quill.root?.innerHTML !== undefined) {
        handleContentChange(quill.root.innerHTML, null, 'user');
      }
    } else {
      handleContentChange((content || '') + formattedHtml, null, 'user');
    }
    showToast(`✓ Embedded content for "${elem.title}" into Manuscript`);
    AudioService.playTerminalBeep(1100, 0.02);
  };

  // Detect clicks on [[Wiki Links]] and @Mention chips to open in-situ element editor
  useEffect(() => {
    const editorEl = quillRef.current?.getEditor()?.root;
    if (!editorEl) return;

    const handleEditorClick = (e) => {
      // 1. Entity chip element click
      const chip = e.target.closest('.tangent-entity-chip') || e.target.closest('[data-entity-id]') || e.target.closest('[data-element-id]');
      if (chip) {
        const id = chip.getAttribute('data-entity-id') || chip.getAttribute('data-element-id');
        const found = (elementsCatalog || []).find(el => el.id === id);
        if (found) {
          e.preventDefault();
          e.stopPropagation();
          setEditingWikiElement(found);
          AudioService.playTerminalBeep(1100, 0.02);
          return;
        }
      }

      // 2. Click within or on [[Wiki Link]]
      const sel = window.getSelection();
      if (sel && sel.anchorNode) {
        const text = sel.anchorNode.textContent || '';
        const offset = sel.anchorOffset;
        const before = text.slice(0, offset);
        const after = text.slice(offset);
        const openIdx = before.lastIndexOf('[[');
        const closeIdx = after.indexOf(']]');
        if (openIdx !== -1 && closeIdx !== -1 && !before.slice(openIdx).includes(']]')) {
          const fullInner = text.slice(openIdx + 2, offset + closeIdx).trim();
          const { identifier, displayLabel } = parseBracketToken(fullInner);
          const candidateName = (identifier || displayLabel || '').toLowerCase();
          const found = (elementsCatalog || []).find(el => 
            (el.id && el.id.toLowerCase() === candidateName) ||
            (el.title && el.title.toLowerCase() === candidateName) ||
            (el.name && el.name.toLowerCase() === candidateName)
          );
          if (found) {
            e.preventDefault();
            e.stopPropagation();
            setEditingWikiElement(found);
            AudioService.playTerminalBeep(1100, 0.02);
          }
        }
      }
    };

    editorEl.addEventListener('click', handleEditorClick);
    return () => editorEl.removeEventListener('click', handleEditorClick);
  }, [elementsCatalog, weaverTab, activeNode?.id]);

  useEffect(() => {
    const unsub = crdtCollabService.onCollabStatusChange(setCollabStatus);
    return unsub;
  }, []);

  // Bridge LiveKit voice room into Yjs CRDT collaboration when connected
  useEffect(() => {
    if (activeRoom) {
      crdtCollabService.attachLiveKitBridge?.(activeRoom);
      if (typeof crdtCollabService.getCollabStatus === 'function') {
        setCollabStatus(crdtCollabService.getCollabStatus());
      }
      return () => {
        crdtCollabService.detachLiveKitBridge?.();
      };
    }
    crdtCollabService.detachLiveKitBridge?.();
    if (typeof crdtCollabService.getCollabStatus === 'function') {
      setCollabStatus(crdtCollabService.getCollabStatus());
    }
    return undefined;
  }, [activeRoom, participants?.length]);

  const lastLocalContentRef = useRef('');
  const updateStoryRef = useRef(updateStory);
  updateStoryRef.current = updateStory;
  const isStoryReadOnlyRef = useRef(isStoryReadOnly);
  isStoryReadOnlyRef.current = isStoryReadOnly;
  const contentSaveTimerRef = useRef(null);
  const pendingContentSaveRef = useRef(null);

  const flushPendingContentSave = () => {
    if (contentSaveTimerRef.current) {
      clearTimeout(contentSaveTimerRef.current);
      contentSaveTimerRef.current = null;
    }
    const pending = pendingContentSaveRef.current;
    if (pending) {
      pendingContentSaveRef.current = null;
      if (typeof updateStoryRef.current === 'function') {
        updateStoryRef.current(pending.nodeId, { content: pending.content });
      }
    }
  };

  // Sync content when activeNode changes and subscribe to CRDT shared text
  useEffect(() => {
    if (activeNode?.id) {
      const targetNodeId = activeNode.id;
      const initialText = activeNode.content || '';
      const { currentContent } = crdtCollabService.syncScenarioProse(targetNodeId, initialText);
      const nextInitial = currentContent || initialText;
      lastLocalContentRef.current = nextInitial;
      setContent(nextInitial);
      setActivePov(activeNode.fields?.pov || '');
      setOutline(activeNode.fields?.storyOutline || universeState?.creativeState?.storyOutline || '');
      setSceneBeats(activeNode.fields?.sceneBeats || universeState?.creativeState?.sceneBeats || '');

      const unsubProse = crdtCollabService.subscribeToScenarioProse(targetNodeId, (newText, _event, transaction) => {
        if (transaction?.origin !== 'local') {
          if (Date.now() - lastUserInputAtRef.current < 4000) {
            setRemoteMergeNotice('Peer CRDT update merged with your active draft.');
          }
          lastLocalContentRef.current = newText;
          setContent(newText);
          if (!isStoryReadOnlyRef.current && typeof updateStoryRef.current === 'function') {
            pendingContentSaveRef.current = { nodeId: targetNodeId, content: newText };
            if (contentSaveTimerRef.current) {
              clearTimeout(contentSaveTimerRef.current);
            }
            contentSaveTimerRef.current = setTimeout(() => {
              flushPendingContentSave();
            }, 250);
          }
        }
      });

      return () => {
        flushPendingContentSave();
        if (typeof unsubProse === 'function') {
          unsubProse();
        }
      };
    } else {
      lastLocalContentRef.current = '';
      setContent('');
      setActivePov('');
      setOutline('');
      setSceneBeats('');
    }
    return () => {
      flushPendingContentSave();
    };
  }, [activeNode?.id]);

  // Propagate external node content updates (e.g. @Mention injections from ScenarioOutlinerTree / Dock)
  useEffect(() => {
    if (
      activeNode?.id &&
      activeNode.content !== undefined &&
      activeNode.content !== lastLocalContentRef.current &&
      pendingContentSaveRef.current?.nodeId !== activeNode.id
    ) {
      lastLocalContentRef.current = activeNode.content;
      setContent(activeNode.content);
      crdtCollabService.updateScenarioProse(activeNode.id, activeNode.content, 'local');
    }
  }, [activeNode?.id, activeNode?.content]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Folio Operatives & Story Personas for POV Context Injection
  const { roster = [], characterData, saveCurrentToRoster } = useFolio() || {};
  const { saveEntry } = useDBM() || {};

  const povOptions = useMemo(() => {
    const list = [
      { id: '', name: '', label: 'POV: 3rd Person Omniscient', type: 'narrator', subtitle: 'Default Narrator' }
    ];

    if (characterData && characterData['char-name']) {
      list.push({
        id: characterData['character-doc-id'] || 'active_folio',
        name: characterData['char-name'],
        label: `${characterData['char-name']} (${characterData['char-archetype'] || 'Hero'})`,
        type: 'folio',
        subtitle: `${characterData['char-archetype'] || 'Hero'} (Active Folio Operator)`,
        char: characterData
      });
    }

    (roster || []).forEach(op => {
      if (op && op['char-name'] && op['character-doc-id'] !== characterData?.['character-doc-id']) {
        list.push({
          id: op['character-doc-id'] || op.id,
          name: op['char-name'],
          label: `${op['char-name']} (${op['char-archetype'] || 'Operator'})`,
          type: 'folio',
          subtitle: `${op['char-archetype'] || 'Operator'} (Roster)`,
          char: op
        });
      }
    });

    (elementsCatalog || []).filter(e => e.type === 'Persona').forEach(p => {
      const pName = p.title || p.name || 'Persona';
      list.push({
        id: p.id,
        name: pName,
        label: `${pName} (${p.fields?.species || 'Story Persona'})`,
        type: 'story_persona',
        subtitle: `${p.fields?.species || 'Story Persona'}`,
        element: p
      });
    });

    return list;
  }, [roster, characterData, elementsCatalog]);

  // Telemetry
  const words = useMemo(() => {
    return content.trim() ? content.trim().replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length : 0;
  }, [content]);

  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));

  const canonDiagnostics = useMemo(() => {
    const knownTitles = (elementsCatalog || []).map((e) => e?.title || e?.name).filter(Boolean);
    return lintCanonContent({ text: content, knownTitles });
  }, [content, elementsCatalog]);

  const handleInsertSlashBlock = (blockHtml) => {
    if (isStoryReadOnly || !blockHtml) return;
    const quill = quillRef.current?.getEditor?.();
    if (quill && quill.clipboard && typeof quill.clipboard.dangerouslyPasteHTML === 'function') {
      const sel = typeof quill.getSelection === 'function' ? quill.getSelection() : null;
      let insertIdx =
        typeof slashTriggerIndexRef.current === 'number'
          ? slashTriggerIndexRef.current
          : sel?.index ?? Math.max(0, (quill.getLength?.() || 1) - 1);

      if (typeof slashTriggerIndexRef.current === 'number' && typeof quill.getText === 'function') {
        const triggerText = quill.getText(slashTriggerIndexRef.current, 1);
        if (triggerText === '/' && typeof quill.deleteText === 'function') {
          quill.deleteText(slashTriggerIndexRef.current, 1, 'user');
          insertIdx = slashTriggerIndexRef.current;
        }
      }
      slashTriggerIndexRef.current = null;
      quill.clipboard.dangerouslyPasteHTML(insertIdx, blockHtml, 'user');
      if (quill.root?.innerHTML !== undefined) {
        handleContentChange(quill.root.innerHTML, null, 'user');
      }
      AudioService.playTerminalBeep(1260, 0.03);
      return;
    }

    slashTriggerIndexRef.current = null;
    const rawHtml = String(content || '');
    const slashMatch = /<p>\s*\/\s*(?:<br\s*\/?>)?\s*<\/p>/i;
    const updated = slashMatch.test(rawHtml)
      ? rawHtml.replace(slashMatch, blockHtml)
      : `${rawHtml}${blockHtml}`;
    handleContentChange(updated, null, 'user');
    AudioService.playTerminalBeep(1260, 0.03);
  };

  const handleCreateRevisionSnapshot = (label) => {
    if (!activeNode?.id || isStoryReadOnly) return;
    const snap = createRevisionSnapshot(content, label);
    const nextRevs = appendRevisionSnapshot(activeNode.revisions, snap, 30);
    updateStory?.(activeNode.id, { revisions: nextRevs });
    showToast?.('✓ Snapshot saved');
  };

  const handleRestoreRevisionSnapshot = (rev) => {
    if (!activeNode?.id || !rev || isStoryReadOnly) return;
    // Non-destructive backup before restoring
    const backup = createRevisionSnapshot(content, 'Pre-Restore Auto Backup');
    const nextRevs = appendRevisionSnapshot(activeNode.revisions, backup, 30);
    updateStory?.(activeNode.id, { revisions: nextRevs, content: rev.content });
    handleContentChange(rev.content, null, 'user');
    showToast?.(`✓ Restored "${rev.label}"`);
  };

  const handleContentChange = (val, _delta, source) => {
    if (isStoryReadOnly) return;
    if (source && source !== 'user') return;
    lastUserInputAtRef.current = Date.now();
    lastLocalContentRef.current = val;
    setContent(val);
    const quill = quillRef.current?.getEditor?.();
    let matchedCursorSlash = false;
    if (quill && typeof quill.getSelection === 'function' && typeof quill.getLine === 'function') {
      const sel = quill.getSelection();
      if (sel && typeof sel.index === 'number') {
        const lineInfo = quill.getLine(sel.index);
        const lineBlot = Array.isArray(lineInfo) ? lineInfo[0] : null;
        const offsetInLine = Array.isArray(lineInfo) ? lineInfo[1] : 0;
        const lineText = (lineBlot?.domNode?.textContent || '').trim();
        if (lineText === '/') {
          slashTriggerIndexRef.current = Math.max(0, sel.index - offsetInLine);
          setIsSlashMenuOpen(true);
          matchedCursorSlash = true;
        }
      }
    }
    if (!matchedCursorSlash && typeof val === 'string' && /<p>\s*\/\s*(?:<br\s*\/?>)?\s*<\/p>/i.test(val)) {
      slashTriggerIndexRef.current = null;
      setIsSlashMenuOpen(true);
    }
    if (activeNode?.id) {
      const targetNodeId = activeNode.id;
      crdtCollabService.updateScenarioProse(targetNodeId, val, 'local');
      pendingContentSaveRef.current = { nodeId: targetNodeId, content: val };
      if (contentSaveTimerRef.current) {
        clearTimeout(contentSaveTimerRef.current);
      }
      contentSaveTimerRef.current = setTimeout(() => {
        flushPendingContentSave();
      }, 250);
    }
  };

  const handlePovChange = (newPov) => {
    setActivePov(newPov);
    if (activeNode?.id) {
      updateStory(activeNode.id, {
        fields: {
          ...(activeNode.fields || {}),
          pov: newPov
        }
      });
    }
  };

  const handleCopy = () => {
    const plain = content.replace(/<[^>]+>/g, '');
    navigator.clipboard.writeText(plain);
    AudioService.playTerminalBeep(1200, 0.05);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportMarkdown = () => {
    AudioService.playTerminalBeep(1400, 0.08);
    const plain = content.replace(/<[^>]+>/g, '');
    const filename = `${(activeNode?.title || 'Story').replace(/[^a-zA-Z0-9_-]/g, '_')}_manuscript.md`;
    const blob = new Blob([plain], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ── AI PAIR-AUTHORING ACTIONS ──
  const handleAiPairAuthor = async (actionType) => {
    if (isStoryReadOnly || isAiWorking || !activeNode) return;
    setIsAiWorking(true);
    AudioService.playTerminalBeep(1000, 0.05);

    const plainText = content.replace(/<[^>]+>/g, '');
    let prompt = '';

    const povEntry = povOptions.find(o => o.name === activePov);
    let povDirective = activePov ? `Point of View: ${activePov}` : 'Point of View: Third Person Omniscient';
    if (povEntry?.char) {
      povDirective += ` [Hero Operator - Archetype: ${povEntry.char['char-archetype'] || 'Operator'}, Species: ${povEntry.char['char-species'] || 'Terran'}, Motive: "${povEntry.char['char-motive'] || 'Survive and accomplish mission'}"]`;
    } else if (povEntry?.element) {
      povDirective += ` [Story Persona - Species: ${povEntry.element.fields?.species || 'Unknown'}, Archetype: ${povEntry.element.fields?.archetype || 'NPC'}]`;
    }

    if (actionType === 'continue') {
      setAiActionLabel('Continuing Scene Narrative...');
      prompt = `Continue writing the narrative from this exact point for 2 evocative paragraphs. Maintain the ${povDirective}, active tone (${guidanceGems || 'Sci-Fi'}), and established atmosphere:\n\n${plainText.slice(-800)}`;
    } else if (actionType === 'expand') {
      setAiActionLabel('Expanding Sensory Details...');
      prompt = `Rewrite and expand the following scene segment with rich sensory textures (tactile details, lighting, sci-fi acoustics, interiority) under ${povDirective} while preserving the plot beats:\n\n${plainText.slice(-600)}`;
    } else if (actionType === 'polish') {
      setAiActionLabel('Polishing Prose & Style...');
      prompt = `Line-edit and polish the following prose for maximum dramatic tension, crisp pacing, and evocative science-fantasy style (${povDirective}):\n\n${plainText.slice(-800)}`;
    } else if (actionType === 'reactive_flavor') {
      setAiActionLabel('Synthesizing Dynamic Reactive Flavor...');
      const conditions = characterData?.['char-conditions'] || [];
      const conditionStr = Array.isArray(conditions) && conditions.length > 0 
        ? conditions.map(c => typeof c === 'string' ? c : (c.name || c.id)).join(', ')
        : 'Active Tactical Focus';
      prompt = `DUAL-TRACK NARRATIVE ARCHITECTURE DIRECTIVE:
AUTHORITY: The author's prose is CANONICAL ARCHITECT INTENT and must remain UNTOUCHED.
Your sole duty is to generate DYNAMIC REACTIVE FLAVOR TEXT reflecting the active operator's conditions: "${conditionStr}".
Task: Write 1-2 evocative sensory sentences describing how this scene is experienced through the lens of "${conditionStr}" (e.g. sensory distortion, altered dialogue cadence, or kinetic recoil). Do not alter plot beats.

Canonical Scene Extract:
${plainText.slice(-600)}`;
    }

    try {
      const result = await generateContent({ prompt, context: activeNode });
      if (result) {
        let updated = content;
        if (actionType === 'continue') {
          updated = `${content}<p>${result.replace(/\n\n/g, '</p><p>')}</p>`;
        } else if (actionType === 'reactive_flavor') {
          const conditions = characterData?.['char-conditions'] || [];
          const conditionStr = Array.isArray(conditions) && conditions.length > 0 
            ? conditions.map(c => typeof c === 'string' ? c : (c.name || c.id)).join(', ')
            : 'Active Tactical Focus';
          updated = `${content}<blockquote style="border-left: 3px solid #06b6d4; padding-left: 12px; margin: 12px 0; color: #a5f3fc; font-style: italic; background: rgba(8, 51, 68, 0.35); border-radius: 4px; padding-top: 6px; padding-bottom: 6px;"><strong style="color: #38bdf8; font-style: normal; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 4px;">⚡ Dynamic Reactive Flavor • Condition: ${conditionStr}</strong>${result.replace(/\n\n/g, '<br/>')}</blockquote>`;
        } else {
          updated = `${content}<br/><hr/><p><strong>[AI Polish Proposal]:</strong></p><p>${result.replace(/\n\n/g, '</p><p>')}</p>`;
        }
        handleContentChange(updated);
        showToast('✓ AI authoring assist complete');
      }
    } catch (err) {
      console.warn('AI authoring failed:', err);
      showToast('AI authoring request failed');
    } finally {
      setIsAiWorking(false);
      setAiActionLabel('');
    }
  };

  // State delta extraction into Cronicle
  const handleExtractDeltas = async () => {
    if (isStoryReadOnly) {
      showToast('Story is read-only');
      return;
    }
    const plainText = content.replace(/<[^>]+>/g, '');
    if (!plainText || plainText.length < 30) {
      showToast('Need at least a paragraph of prose to deduce deltas');
      return;
    }
    setIsAiWorking(true);
    setAiActionLabel('Deducing Narrative State Transitions...');
    AudioService.playTerminalBeep(1050, 0.06);

    try {
      const deltas = await extractNarrativeDeltas({
        prose: plainText,
        cronicle
      });
      if (deltas && deltas.length > 0) {
        stageCronicleDeltas(deltas);
        showToast(`⚡ Deduced ${deltas.length} Cronicle state delta(s)!`);
      } else {
        showToast('No state changes detected in this section');
      }
    } catch (err) {
      console.warn('Delta extraction failed:', err);
      showToast('State extraction failed');
    } finally {
      setIsAiWorking(false);
      setAiActionLabel('');
    }
  };

  // ── OUTLINE & BEATS GENERATION ──
  const handleGenerateOutline = async () => {
    if (isStoryReadOnly || isGeneratingOutline) return;
    setIsGeneratingOutline(true);
    AudioService.playTerminalBeep(1100, 0.04);
    const prompt = `Synthesize a structured 3-act story outline with key narrative turning points for this RPG scenario:
Title: "${activeNode?.title || 'Scenario'}"
Guidance: ${guidanceGems || 'Sci-Fi'}
Format with clear bulleted acts:
Act 1: Inciting Incident & Mission Setup
Act 2: Rising Tension, Complications & Reversals
Act 3: Climax, Tactical Resolution & Aftermath`;

    try {
      const result = await generateContent({ prompt, context: activeNode });
      if (result) {
        setOutline(result);
        if (activeNode?.id) {
          updateStory(activeNode.id, {
            fields: { ...(activeNode.fields || {}), storyOutline: result }
          });
        }
        showToast('✓ Story outline generated');
      }
    } catch (err) {
      console.warn('Outline generation failed:', err);
    } finally {
      setIsGeneratingOutline(false);
    }
  };

  const handleGenerateBeats = async () => {
    if (isStoryReadOnly || isGeneratingBeats) return;
    setIsGeneratingBeats(true);
    AudioService.playTerminalBeep(1100, 0.04);
    const prompt = `Generate a sequence of 4-6 sequential tactical scene beats for this scenario:
Title: "${activeNode?.title || 'Scenario'}"
Outline: ${outline ? outline.slice(0, 400) : 'General progression'}
Guidance: ${guidanceGems || 'Sci-Fi'}
Format each beat on its own line:
- Beat 1: [Infiltration / Recon] description
- Beat 2: [Encounter / Puzzle] description
- Beat 3: [Crisis / Turning Point] description
- Beat 4: [Extraction / Climax] description`;

    try {
      const result = await generateContent({ prompt, context: activeNode });
      if (result) {
        setSceneBeats(result);
        if (activeNode?.id) {
          updateStory(activeNode.id, {
            fields: { ...(activeNode.fields || {}), sceneBeats: result }
          });
        }
        showToast('✓ Scene beats generated');
      }
    } catch (err) {
      console.warn('Beats generation failed:', err);
    } finally {
      setIsGeneratingBeats(false);
    }
  };

  // ── ARCHITECT GUIDED IDEATION & EPISTEMIC HANDLERS ──
  const handleOpenIdeationModal = (type = 'Climax') => {
    setSelectedIdeationType(type);
    setIsIdeationModalOpen(true);
    AudioService.playTerminalBeep(1300, 0.03);
  };

  const handleCommitArchitectNode = (nodeData) => {
    const isStringPayload = typeof nodeData === 'string';
    const nodeTypeLabel = isStringPayload ? 'Node' : (nodeData?.nodeType || 'Node');
    const formattedBeat = isStringPayload
      ? `\n\n${nodeData}`
      : (nodeData?.assembledDraft && String(nodeData.assembledDraft).trim()
          ? `\n\n${String(nodeData.assembledDraft).trim()}\n`
          : `\n\n### [${String(nodeTypeLabel).toUpperCase()}] ${nodeData.title || 'Untitled Node'}\n` +
            `• Intent: ${nodeData.intent || ''}\n` +
            (nodeData.objective ? `• Objective: ${nodeData.objective}\n` : '') +
            (nodeData.opposingForce ? `• Opposing Force: ${nodeData.opposingForce}\n` : '') +
            `• Mechanical DC: ${nodeData.targetDC ?? 12}\n` +
            `• Atmosphere: ${nodeData.weatherPreset || 'Standard'}\n` +
            `• Narrative Sensory Layer:\n${nodeData.sensoryFlavor || ''}\n`);

    const updatedBeats = (sceneBeats ? sceneBeats.trim() : '') + formattedBeat;
    setSceneBeats(updatedBeats);
    if (activeNode?.id && typeof updateStory === 'function') {
      updateStory(activeNode.id, {
        fields: { ...(activeNode.fields || {}), sceneBeats: updatedBeats }
      });
    }
    showToast(`✓ Committed Architect ${nodeTypeLabel} node to Scene Beats`);
    setIsIdeationModalOpen(false);
  };

  const handleInsertEpistemicToProse = (proseText) => {
    const formatted = `<div class="epistemic-log-entry bg-slate-950/60 p-3 my-2 border-l-2 border-emerald-500 rounded font-mono text-xs text-emerald-300">${proseText.replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}</div>`;
    handleContentChange((content ? content + '<br/>' : '') + formatted);
    showToast('✓ Epistemic transcript inserted into Manuscript Canvas');
    AudioService.playTerminalBeep(1200, 0.02);
  };

  // Listen to real-time events from The Stage interactive objects
  useEffect(() => {
    const handleStoryTrigger = (e) => {
      showToast(`⚡ Stage Event: ${e.type.replace(/-/g, ' ')}`);
    };

    window.addEventListener('story-foundry-node-triggered', handleStoryTrigger);
    window.addEventListener('stage-bulkhead-toggled', handleStoryTrigger);
    window.addEventListener('stage-hazard-toggled', handleStoryTrigger);
    window.addEventListener('story-foundry-milestone-reached', handleStoryTrigger);
    window.addEventListener('omnicortex-loot-dispensed', handleStoryTrigger);

    return () => {
      window.removeEventListener('story-foundry-node-triggered', handleStoryTrigger);
      window.removeEventListener('stage-bulkhead-toggled', handleStoryTrigger);
      window.removeEventListener('stage-hazard-toggled', handleStoryTrigger);
      window.removeEventListener('story-foundry-milestone-reached', handleStoryTrigger);
      window.removeEventListener('omnicortex-loot-dispensed', handleStoryTrigger);
    };
  }, []);

  // Synthesize rich GM read-aloud room/tactical narrative from map layout
  const handleGenerateTacticalProse = async () => {
    if (!linkedMap) return;
    setIsGeneratingTacticalProse(true);
    AudioService.playTerminalBeep(1100, 0.04);
    const tokenSummary = (linkedMap.tokens || []).map(t => `${t.name || t.label || 'Entity'} (${t.type || 'token'})`).join(', ') || 'No hostile units mapped';
    const objectSummary = (linkedMap.objects || []).map(o => `${o.label || o.type || 'Structure'} (${o.shape || 'object'})`).join(', ') || 'Standard tactical bulkheads';

    const prompt = `Write an atmospheric, sensory boxed-text Architect read-aloud encounter description for this tactical battlemap in Tangent SFF RPG:
Scenario: "${activeNode?.title || 'Tactical Encounter'}"
Map Title: "${linkedMap.title}"
Grid Mode: ${linkedMap.gridMode || 'Square'}
Tactical Objects & Props: ${objectSummary}
Tokens & Entities Present: ${tokenSummary}
Guidance/Tone: ${guidanceGems || 'Sci-Fi Dark Industrial Tactical'}
Focus on sensory atmosphere (shadows, hum of generators, smell of ozone, tactical cover, impending tension). Keep it 2-3 evocative paragraphs.`;

    try {
      const result = await generateContent({ prompt, context: activeNode });
      if (result) {
        const formatted = `<p><strong>[Tactical Read-Aloud: ${linkedMap.title}]</strong></p><p>${result.replace(/\n\n/g, '</p><p>')}</p>`;
        handleContentChange((content ? content + '<br/>' : '') + formatted);
        showToast('✓ Read-aloud description appended to Manuscript');
      }
    } catch (err) {
      console.warn('Tactical prose generation failed:', err);
    } finally {
      setIsGeneratingTacticalProse(false);
    }
  };

  // Synthesize rich immediate aftermath prose using AIME and inject directly into manuscript
  const handleDraftAftermathToProse = async (evt) => {
    if (isAiWorking) return;
    setIsAiWorking(true);
    setAiActionLabel('Drafting Tactical Aftermath...');
    AudioService.playTerminalBeep(1100, 0.05);

    let summary = `Event: ${evt.type}`;
    if (evt.type === 'stage-bulkhead-toggled') {
      summary = `Bulkhead door ${evt.detail?.isOpen ? 'breached/opened' : 'sealed shut'}${evt.detail?.operativeId ? ` by operator ${evt.detail.operativeId}` : ''}`;
    } else if (evt.type === 'story-foundry-node-triggered') {
      summary = `Data terminal accessed: ${evt.detail?.action || 'Encrypted node decrypted'}`;
    } else if (evt.type === 'stage-hazard-toggled') {
      summary = `Environmental hazard emitter ${evt.detail?.isActive ? 'activated' : 'vented/deactivated'}`;
    } else if (evt.type === 'omnicortex-loot-dispensed') {
      summary = `Supply container unlocked, gear acquired (${evt.detail?.omnicortexGearId || 'salvage'})`;
    } else if (evt.type === 'story-foundry-milestone-reached') {
      const beatNum = (evt.detail?.beatIndex ?? 0) + 1;
      const beatName = evt.detail?.beatText ? `"${evt.detail.beatText}"` : `Beat #${beatNum}`;
      summary = `Tactical Milestone Beat #${beatNum} (${beatName}) ${evt.detail?.isCompleted ? 'Accomplished' : 'Reset'}`;
    }

    const povEntry = povOptions.find(o => o.name === activePov);
    let povDirective = activePov ? `Point of View: ${activePov}` : 'Point of View: Third Person Omniscient';
    if (povEntry?.char) {
      povDirective += ` [Hero Operator - Archetype: ${povEntry.char['char-archetype'] || 'Operator'}, Species: ${povEntry.char['char-species'] || 'Terran'}, Motive: "${povEntry.char['char-motive'] || 'Survive and accomplish mission'}"]`;
    } else if (povEntry?.element) {
      povDirective += ` [Story Persona - Species: ${povEntry.element.fields?.species || 'Unknown'}, Archetype: ${povEntry.element.fields?.archetype || 'NPC'}]`;
    }

    const prompt = `Write a vivid, sensory narrative aftermath paragraph describing what happens in the scene following this tactical event in the Tangent SFF RPG:
Scenario: "${activeNode?.title || 'Tactical Scene'}"
Tactical Event: ${summary}
${povDirective}
Guidance/Atmosphere: ${guidanceGems || 'Sci-Fi Dark Tactical'}
Keep it to 1-2 evocative prose paragraphs detailing the immediate physical impact, operator reactions, and changing situational stakes.`;

    try {
      const result = await generateContent({ prompt, context: activeNode });
      if (result) {
        const formatted = `<p><strong>[Aftermath: ${summary}]</strong></p><p>${result.replace(/\n\n/g, '</p><p>')}</p>`;
        handleContentChange((content ? content + '<br/>' : '') + formatted);
        showToast('✓ AI Aftermath appended to Manuscript');
      }
    } catch (err) {
      console.warn('Aftermath generation failed:', err);
      showToast('Aftermath generation failed');
    } finally {
      setIsAiWorking(false);
      setAiActionLabel('');
    }
  };

  // Link or create map helper
  const handleCreateMapForScenario = () => {
    if (isStoryReadOnly) return;
    const newMapId = uuidv4();
    const newMap = {
      id: newMapId,
      title: `${activeNode?.title || 'Tactical Sector'} Encounter Map`,
      gridMode: 'hex',
      gridType: 'hex',
      lines: [],
      tokens: [],
      terrains: [],
      objects: [],
      texts: [],
      fog: []
    };
    if (typeof addMap === 'function') addMap(newMap);
    if (activeNode?.id && typeof updateStory === 'function') updateStory(activeNode.id, { mapId: newMapId });
    if (typeof setActiveMapId === 'function') setActiveMapId(newMapId);
    if (!activeNode?.id) {
      if (typeof onSwitchView === 'function') {
        onSwitchView('map');
      } else if (typeof onSelectScenarioWorkspaceTab === 'function') {
        onSelectScenarioWorkspaceTab('stage');
      }
    }
    showToast('✓ New encounter map created and linked');
  };

  const quillModules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'color': [] }, { 'background': [] }],
      ['clean']
    ]
  }), []);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#090d16] font-mono select-none">
      {/* ── UNIFIED SCENARIO CONTEXT BAR (Consolidated Single Line) ── */}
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

      {/* ── REFERENCED STORY ELEMENTS HORIZONTAL QUICK STRIP ── */}
      {referencedElements.length > 0 && weaverTab === 'manuscript' && (
        <div className="relative px-3 py-1 bg-slate-950/90 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-xs font-mono scrollbar-none z-20 shrink-0">
          <span className="text-[10px] uppercase font-bold text-amber-400/90 flex items-center gap-1 shrink-0 pr-1.5 border-r border-slate-800">
            <span>🔗</span> Referenced ({referencedElements.length}):
          </span>
          {referencedElements.map(el => (
            <button
              key={el.id}
              type="button"
              onMouseEnter={() => setHoveredWikiElement(el)}
              onMouseLeave={() => setHoveredWikiElement((prev) => (prev?.id === el.id ? null : prev))}
              onClick={() => {
                setEditingWikiElement(el);
                AudioService.playTerminalBeep(1100, 0.02);
              }}
              className="px-2 py-0.5 rounded-md bg-slate-900/90 hover:bg-slate-850 border border-slate-700/80 hover:border-amber-400/60 text-slate-200 hover:text-amber-300 flex items-center gap-1.5 text-[11px] shrink-0 transition-colors cursor-pointer"
              title={`Click to edit ${el.title} in-situ without leaving the book`}
            >
              <span className={`text-[8px] font-extrabold uppercase px-1 py-0.2 rounded border ${getTypePillStyle(el.type)}`}>
                {el.type}
              </span>
              <span className="font-bold">{el.title}</span>
              <Edit3 size={10} className="text-slate-400 hover:text-amber-300" />
            </button>
          ))}
        </div>
      )}

      {/* Wiki Hover Dossier Preview */}
      {hoveredWikiElement && (
        <div
          className="fixed bottom-14 left-4 right-4 sm:right-auto sm:left-6 max-w-[calc(100vw-2rem)] z-50"
          onMouseEnter={() => setHoveredWikiElement(hoveredWikiElement)}
          onMouseLeave={() => setHoveredWikiElement(null)}
        >
          <WikiHoverDossierCard
            element={hoveredWikiElement}
            onEdit={(el) => {
              setHoveredWikiElement(null);
              setEditingWikiElement(el);
            }}
          />
        </div>
      )}

      {/* Canon Rules Linter Collapsible Panel */}
      {isCanonPanelOpen && (
        <div className="px-4 py-2 bg-slate-950/95 border-b border-amber-500/40 text-xs font-mono space-y-1.5 max-h-40 overflow-y-auto shrink-0">
          <div className="flex items-center justify-between text-[10px] uppercase font-bold text-amber-300">
            <span>Tangent v6 Canon Linter ({canonDiagnostics.length} diagnostic{canonDiagnostics.length === 1 ? '' : 's'})</span>
            <button type="button" onClick={() => setIsCanonPanelOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
              ✕
            </button>
          </div>
          {canonDiagnostics.length === 0 ? (
            <div className="text-emerald-300 text-[11px]">✓ All checks conform to Tangent SF RP v6 Canon!</div>
          ) : (
            canonDiagnostics.map((diag) => (
              <div key={diag.id} className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-amber-200">{diag.message}</div>
                  <div className="text-[10px] text-slate-400">{diag.suggestion}</div>
                </div>
                {diag.autoFixReplacement && (
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      if (isStoryReadOnly) return;
                      const fixed = applyAutoFix(content, diag);
                      handleContentChange(fixed, null, 'user');
                    }}
                    className="px-2 py-1 rounded bg-amber-600 hover:bg-amber-500 text-black font-bold text-[10px] shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    Auto-Fix
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* CRDT Remote Merge Notice Banner */}
      {remoteMergeNotice && (
        <div className="px-4 py-1.5 bg-emerald-950/80 border-b border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between gap-2 font-mono shrink-0">
          <span>⇄ {remoteMergeNotice}</span>
          <button
            type="button"
            onClick={() => setRemoteMergeNotice(null)}
            className="text-emerald-300 hover:text-white text-[10px] px-2 py-0.5 rounded border border-emerald-500/40 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* AI Working Banner */}
      {isAiWorking && (
        <div className="px-4 py-1.5 bg-cyan-950/90 border-b border-cyan-400/50 text-cyan-300 text-xs flex items-center gap-2 font-mono shrink-0 animate-pulse">
          <Loader2 size={13} className="animate-spin text-cyan-400 shrink-0" />
          <span>{aiActionLabel || 'AI authoring assistant active...'}</span>
        </div>
      )}

      {/* Toast */}
      {toastMessage && (
        <div className="absolute top-14 right-6 z-40 bg-slate-900 border border-cyan-500 text-cyan-200 text-xs px-3 py-1.5 rounded-xl shadow-2xl font-mono animate-in fade-in slide-in-from-top-2">
          {toastMessage}
        </div>
      )}

      {/* ── MANUSCRIPT VIEWPORT & QUICK-START LAUNCHPAD ── */}
      {!activeNode ? (
        <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center bg-[#070b13] text-center font-mono">
          <div className="max-w-xl w-full p-8 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-2xl space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-lg">
              <Sparkles size={32} />
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-white tracking-wide">
                Adventure Development Environment
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Choose a foundation below or select a module from the Guide Rail on the left to begin architecting:
              </p>
            </div>

            {/* Quick Action Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {/* Action 1: Create First Scenario */}
              <button
                type="button"
                onClick={() => {
                  const newId = uuidv4();
                  if (typeof addStory === 'function') {
                    addStory({
                      id: newId,
                      title: 'Act I: The Inciting Incident',
                      content: '<p><em>The operator stepped onto the pressurized platform, the neon glow of the colony filtering through the atmospheric haze...</em></p>',
                      type: 'Scenario'
                    });
                  }
                  if (typeof setActiveScenarioId === 'function') {
                    setActiveScenarioId(newId);
                  }
                  AudioService.playCriticalChime(true);
                }}
                className="p-3.5 rounded-xl bg-slate-950/80 hover:bg-cyan-950/40 border border-slate-800 hover:border-cyan-500/60 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2 text-cyan-400 mb-1 font-bold text-xs">
                  <Feather size={14} />
                  <span>Start New Scenario</span>
                </div>
                <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  Begin prose manuscript drafting with character POV &amp; AIME Co-Pilot.
                </p>
              </button>

              {/* Action 2: Spawn Battlemap Sector */}
              <button
                type="button"
                onClick={() => {
                  handleCreateMapForScenario();
                }}
                className="p-3.5 rounded-xl bg-slate-950/80 hover:bg-purple-950/40 border border-slate-800 hover:border-purple-500/60 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2 text-purple-400 mb-1 font-bold text-xs">
                  <Target size={14} />
                  <span>Spawn Tactical Sector</span>
                </div>
                <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  Create a WebGPU tactical grid with tokens, dynamic lighting, and fog.
                </p>
              </button>

              {/* Action 3: Story Elements & Foundations */}
              <button
                type="button"
                onClick={() => {
                  setIsExtractorModalOpen(true);
                }}
                className="p-3.5 rounded-xl bg-slate-950/80 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-500/60 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2 text-emerald-400 mb-1 font-bold text-xs">
                  <Box size={14} />
                  <span>Forge Story Elements</span>
                </div>
                <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  Create foundational Personas, Items, Factions, Tech, Encounters, and Lore.
                </p>
              </button>

              {/* Action 4: Guidance Gems */}
              <button
                type="button"
                onClick={() => {
                  setIsAimeGuidanceOpen(true);
                }}
                className="p-3.5 rounded-xl bg-slate-950/80 hover:bg-amber-950/40 border border-slate-800 hover:border-amber-500/60 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2 text-amber-400 mb-1 font-bold text-xs">
                  <Sparkles size={14} />
                  <span>Guidance Gems &amp; AIME</span>
                </div>
                <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  Pick sci-fi subgenres, narrative mood modifiers, and world tags.
                </p>
              </button>
            </div>
          </div>
        </div>
      ) : weaverTab === 'manuscript' ? (
        <div className="flex-1 flex flex-row min-h-0 bg-[#090d16] relative z-10 overflow-hidden">
          {/* Main Canvas Editor with Drop Zone */}
          <div 
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
              e.dataTransfer.dropEffect = 'copy';
              if (!isDragOverCanvas) setIsDragOverCanvas(true);
            }}
            onDragEnter={(e) => {
              e.preventDefault();
              setIsDragOverCanvas(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsDragOverCanvas(false);
              }
            }}
            onDrop={handleCanvasDrop}
            className="flex-1 flex flex-col min-h-0 relative quill-dark-wrapper overflow-hidden"
          >
            {/* Visual Drag Over Indicator */}
            {isDragOverCanvas && (
              <div className="absolute inset-0 z-40 bg-cyan-950/85 border-2 border-dashed border-cyan-400 rounded-xl flex flex-col items-center justify-center p-6 text-center backdrop-blur-xs pointer-events-none animate-in fade-in duration-100 select-none font-mono">
                <div className="w-12 h-12 rounded-2xl bg-cyan-900/80 border border-cyan-400/60 flex items-center justify-center text-cyan-300 shadow-xl mb-2 animate-bounce">
                  <Link2 size={24} />
                </div>
                <span className="text-sm font-bold text-white uppercase tracking-wider">
                  Drop Element to Link into Story Canvas
                </span>
                <span className="text-xs text-cyan-300 mt-1">
                  Inserts [[Wiki Link]] &amp; provides instant in-situ element editing
                </span>
              </div>
            )}

            {/* Recently Dropped Element Floating Action Bar */}
            {recentlyDroppedElement && (
              <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 bg-slate-900/98 border border-cyan-500/60 rounded-xl px-3 py-1.5 shadow-2xl flex items-center gap-2.5 backdrop-blur-md animate-in fade-in slide-in-from-top-2 text-xs font-mono select-none">
                <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                  <Sparkles size={12} className="text-cyan-400" />
                  <span>Linked: <strong className="text-white">{recentlyDroppedElement.title}</strong></span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    handleEmbedElementContent(recentlyDroppedElement);
                    setRecentlyDroppedElement(null);
                  }}
                  className="px-2 py-0.5 rounded bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 font-bold text-[10px] uppercase cursor-pointer transition-colors"
                  title="Embed element description directly into prose"
                >
                  Embed Prose
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingWikiElement(recentlyDroppedElement);
                    setRecentlyDroppedElement(null);
                  }}
                  className="px-2 py-0.5 rounded bg-amber-950 hover:bg-amber-900 border border-amber-500/50 text-amber-300 font-bold text-[10px] uppercase cursor-pointer transition-colors"
                  title="Edit element details in-situ"
                >
                  Edit Element
                </button>
                <button
                  type="button"
                  onClick={() => setRecentlyDroppedElement(null)}
                  className="text-slate-500 hover:text-white text-xs cursor-pointer ml-1"
                  title="Dismiss"
                >
                  ✕
                </button>
              </div>
            )}

            <ReactQuill 
              ref={quillRef}
              theme="snow"
              value={content}
              readOnly={isStoryReadOnly}
              onChange={handleContentChange}
              modules={quillModules}
              className="h-full flex flex-col"
              placeholder="Draft story prose, chapter narrative, sensory atmosphere, or dialogue... Tip: Drag elements from the left rail or type [[Element Name]] for instant wiki links!"
            />
            <AimeCanvasSculptor
              quillRef={quillRef}
              activeNode={activeNode}
              elementsCatalog={elementsCatalog}
              guidanceGems={guidanceGems}
              activePov={activePov}
              isStoryReadOnly={isStoryReadOnly}
              onApplySculpt={handleContentChange}
              onExtractElement={(selectedText) => {
                if (isStoryReadOnly) return;
                setExtractInitialText((selectedText || '').trim());
                setIsExtractorModalOpen(true);
              }}
              onShowToast={showToast}
            />
          </div>
        </div>
      ) : null}

      {/* ── TAB VIEW 2: OUTLINE & SCENE BEATS ── */}
      {weaverTab === 'outline' && (
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#0a0e17] space-y-6 scrollbar-thin">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Architect Ideation Studio (Preserving Human Intentionality) */}
            <div className="bg-gradient-to-r from-purple-950/40 via-slate-900/90 to-indigo-950/40 border border-purple-500/40 rounded-2xl p-4 md:p-5 space-y-3 shadow-xl backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/20 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-400/40 text-purple-300">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
                      Architect Ideation Studio
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-900/70 border border-purple-400/40 text-purple-300 uppercase font-bold">
                        Human Authority
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 max-w-xl">
                      Preserve creative control: Author pivotal narrative nodes with stepped human ideation. Restricts AI from unsolicited generation; calls AIME solely as a responsive flavor layer reacting to Folio vitals and atmospheric weather.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      if (isStoryReadOnly) return;
                      handleOpenIdeationModal('Climax');
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                    title="Human-guided Climax node ideation"
                  >
                    <span>⚡</span>
                    <span>Ideate Climax</span>
                  </button>
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      if (isStoryReadOnly) return;
                      handleOpenIdeationModal('Resolution');
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                    title="Human-guided Resolution node ideation"
                  >
                    <span>🎯</span>
                    <span>Ideate Resolution</span>
                  </button>
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      if (isStoryReadOnly) return;
                      handleOpenIdeationModal('Tactical Crisis');
                    }}
                    className="px-3 py-1.5 bg-purple-900/80 hover:bg-purple-800 border border-purple-500/50 text-purple-200 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                    title="Human-guided Crisis / Beat ideation"
                  >
                    <span>🛡️</span>
                    <span>Ideate Crisis Beat</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Story Outline Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 md:p-5 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers size={16} className="text-purple-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                    Scenario Plot Outline
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateOutline}
                  disabled={isGeneratingOutline || isStoryReadOnly}
                  className="px-3 py-1 bg-purple-950 hover:bg-purple-900 border border-purple-500/50 text-purple-200 text-xs font-bold rounded-lg uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingOutline ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                  <span>{outline ? 'Regenerate Outline' : 'Generate Outline'}</span>
                </button>
              </div>

              <textarea
                value={outline}
                readOnly={isStoryReadOnly}
                onChange={e => {
                  if (isStoryReadOnly) return;
                  setOutline(e.target.value);
                  if (activeNode?.id) {
                    updateStory(activeNode.id, {
                      fields: { ...(activeNode.fields || {}), storyOutline: e.target.value }
                    });
                  }
                }}
                rows={8}
                placeholder="Author or generate structured 3-act plot outline..."
                className="w-full bg-slate-950/90 border border-slate-800 focus:border-purple-500/60 text-slate-100 p-3 rounded-xl text-xs leading-relaxed outline-none select-text"
              />
            </div>

            {/* Scene Beats Progression Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 md:p-5 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target size={16} className="text-cyan-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                    Tactical Scene Beats Progression
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateBeats}
                  disabled={isGeneratingBeats || isStoryReadOnly}
                  className="px-3 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-bold rounded-lg uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingBeats ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                  <span>{sceneBeats ? 'Suggest Next Beats' : 'Generate Scene Beats'}</span>
                </button>
              </div>

              <textarea
                value={sceneBeats}
                readOnly={isStoryReadOnly}
                onChange={e => {
                  if (isStoryReadOnly) return;
                  setSceneBeats(e.target.value);
                  if (activeNode?.id) {
                    updateStory(activeNode.id, {
                      fields: { ...(activeNode.fields || {}), sceneBeats: e.target.value }
                    });
                  }
                }}
                rows={8}
                placeholder="Define chronological scene-by-scene beats and tactical milestones... Use [Entity] to link to Sections, Codex, or Catalog."
                className="w-full bg-slate-950/90 border border-slate-800 focus:border-cyan-500/60 text-slate-100 p-3 rounded-xl text-xs leading-relaxed outline-none select-text"
              />
              {sceneBeats && /\[[^\]\r\n]+\]/.test(sceneBeats) && (
                <div className="p-2 rounded-xl bg-slate-950/90 border border-cyan-900/40 text-xs text-slate-400 flex items-center gap-2 mt-2 overflow-x-auto no-scrollbar">
                  <span className="font-mono text-cyan-400 font-bold uppercase text-[9px] shrink-0">Active Links:</span>
                  <div className="flex-1">
                    <ChatParser text={sceneBeats} inline />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Story Element Extractor / Component Creator Modal */}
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
    </div>
  );
}
