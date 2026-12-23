import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { categoryConfig } from '../../components/DBM/categoryConfig';
import { useAuth } from '../../context/AuthContext';
import { useDBMCatalog, useDBMSync } from '../../context/DBMContext';
import { useBastion } from '../../context/BastionContext';
import { DBMWikiView } from '../../components/DBM/DBMWikiView';
import { lazyWithRetry } from '../../utils/lazyWithRetry';
import { Toast } from '../../components/UI/Toast';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmContext';
import { confirmTypedDeletion } from '../../utils/confirmationUtils';
import { AudioService } from '../../services/audioService';
import { BookOpen, ArrowLeft } from 'lucide-react';

const DBMItemModal = lazyWithRetry(() => import('../../components/DBM/DBMItemModal'));

export const CompendiumApp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { currentUser, isAdmin } = useAuth();
  const canModify = Boolean(currentUser && isAdmin);
  const { dbData: fullDbData = {}, ensureCompendiumLoaded } = useDBMCatalog() || {};
  const { saveEntry, deleteEntry, toastMessage, clearToast } = useDBMSync() || {};
  const { toast } = useToast();
  const confirm = useConfirm();

  const currentRulesKey = 'compendium';
  const rulesConfig = categoryConfig[currentRulesKey] || {
    label: 'COMPENDIUM',
    viewType: 'wiki',
    fields: {
      name: { type: 'text', required: true },
      entry_type: {
        type: 'select',
        label: 'Entry Type',
        options: ['General Lore', 'Core Rule', 'Game Mechanic', 'System Guide', 'Worldbuilding', 'Primary Faction', 'Generic Template'],
        default: 'General Lore'
      },
      description: { type: 'textarea', aiEnabled: true, label: 'Description / Overview' },
      mechanic: { type: 'textarea', label: 'Mechanics (BASTION Rules)' },
      guide: { type: 'textarea', label: 'Gameplay Instructions' },
      note: { type: 'textarea', label: 'Designer / Architect Notes' },
      parent: { type: 'text', label: 'Parent Article / Section Folder' },
      perspective: { type: 'select', label: 'Perspective', options: ['both', 'operator', 'architect', 'gazetteer', 'gear'], default: 'both' },
      order: { type: 'number', label: 'Display Order', default: 0 }
    }
  };

  const currentRulesItems = fullDbData[currentRulesKey] || [];
  const urlArticleId = searchParams.get('article') || searchParams.get('id') || null;

  // Resilient loading / retry state for the on-demand compendiumSeed.json fetch
  const [compendiumLoading, setCompendiumLoading] = useState(false);
  const [compendiumError, setCompendiumError] = useState('');

  const loadCompendiumWithState = useCallback(async () => {
    if (typeof ensureCompendiumLoaded !== 'function') return;
    setCompendiumLoading(true);
    setCompendiumError('');
    try {
      const result = await ensureCompendiumLoaded();
      if (Array.isArray(result) && result.length === 0 && currentRulesItems.length === 0) {
        setCompendiumError('Unable to load the canonical rules compendium. Check your connection and retry.');
      }
    } catch (err) {
      setCompendiumError(err?.message || 'Unable to load the canonical rules compendium.');
    } finally {
      setCompendiumLoading(false);
    }
  }, [ensureCompendiumLoaded, currentRulesItems.length]);

  useEffect(() => {
    if (currentRulesItems.length > 0) return;
    loadCompendiumWithState();
  }, [ensureCompendiumLoaded]);

  // Redirect legacy ?tab=omnicortex|split to /dbm
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'omnicortex' || tabParam === 'split') {
      navigate('/dbm', { replace: true });
    }
  }, [searchParams, navigate]);

  // Item Inspection / Modal State (opened strictly via explicit Edit/Inspect actions, never ?article= hijack)
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeItemCategoryKey, setActiveItemCategoryKey] = useState(currentRulesKey);
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState({});

  const handleArticleSelect = useCallback((article) => {
    if (!article?.id) return;
    const params = new URLSearchParams(location.search);
    if (params.get('article') === article.id && !params.has('id')) return;
    params.set('article', article.id);
    params.delete('id');
    navigate({ pathname: location.pathname, search: `?${params.toString()}` }, { replace: true });
  }, [location.pathname, location.search, navigate]);

  const handleOpenItem = (item, catKey = currentRulesKey, edit = false) => {
    AudioService.playTerminalBeep(1100, 0.02);
    setSelectedItem(item);
    setActiveItemCategoryKey(catKey);
    setEditFormData(item ? { ...item } : { name: '', description: '' });
    setIsEditMode(Boolean(edit && canModify));
    setIsEntryModalOpen(true);
  };

  const handleCloseItem = useCallback(() => {
    setIsEntryModalOpen(false);
    setSelectedItem(null);
  }, []);

  const handleCompendiumBack = useCallback(() => {
    if (isEntryModalOpen || selectedItem) {
      handleCloseItem();
      return;
    }
    navigate('/');
  }, [isEntryModalOpen, selectedItem, handleCloseItem, navigate]);

  const handleCreateNew = async () => {
    if (!canModify) {
      toast({ type: 'warning', text: 'Sign in with Administrator or Architect privileges to create new compendium articles.' });
      return;
    }

    const res = await confirm({
      title: 'New Compendium Article',
      message: 'Enter title for the new canonical compendium article:',
      inputLabel: 'Article Title',
      confirmLabel: 'Create Article'
    });
    const newName = typeof res === 'object' ? res.inputValue : res;
    if (!newName || !String(newName).trim()) return;

    AudioService.playTerminalBeep(1200, 0.03);
    const initialData = {
      name: String(newName).trim(),
      entry_type: 'General Lore',
      description: '',
      mechanic: '',
      guide: '',
      note: '',
      perspective: 'both',
      parent: '',
      order: 0
    };

    const docId = `compendium_${Date.now()}`;
    const payload = { ...initialData, id: docId, updatedAt: new Date().toISOString() };

    const success = await saveEntry(payload, currentRulesKey);
    if (success) {
      setSelectedItem(payload);
      setActiveItemCategoryKey(currentRulesKey);
      setEditFormData(payload);
      setIsEditMode(true);
      setIsEntryModalOpen(true);
      toast({ type: 'success', text: `Created "${payload.name}" in Compendium.` });
    } else {
      toast({ type: 'error', text: 'Failed to create new article. Check console or network.' });
    }
  };

  const handleSaveEntry = async (closeOnSuccess = false, customPayload = null) => {
    if (!currentUser) {
      toast({ type: 'warning', text: 'You must be signed in to save entries.' });
      return;
    }
    if (!isAdmin) {
      toast({ type: 'warning', text: 'Administrator privileges are required to save canonical database entries.' });
      return;
    }

    const currentData = customPayload || editFormData;
    if (!currentData.name || !currentData.name.trim()) {
      toast({ type: 'error', text: 'Article / Item name is required!' });
      return;
    }

    const targetKey = activeItemCategoryKey || currentRulesKey;
    const docId = selectedItem?.id || currentData.id || `${targetKey}_${Date.now()}`;
    const payload = { ...currentData, name: currentData.name.trim(), id: docId, updatedAt: new Date().toISOString() };

    const success = await saveEntry(payload, targetKey);
    if (success) {
      toast({ type: 'success', text: `Saved "${payload.name}" successfully.` });
      if (closeOnSuccess) {
        setIsEntryModalOpen(false);
      }
    } else {
      toast({ type: 'error', text: 'Failed to save entry.' });
    }
  };

  const handleDeleteEntry = async (itemToDelete = selectedItem) => {
    const target = itemToDelete || selectedItem;
    if (!target) return;
    if (!canModify) {
      toast({ type: 'warning', text: 'Sign in with Administrator or Architect privileges to delete entries.' });
      return;
    }

    const entryName = target.name || target.title || 'this entry';
    const targetKey = activeItemCategoryKey || currentRulesKey;
    if (!(await confirmTypedDeletion(entryName, `${targetKey} entry`))) return;

    setIsEntryModalOpen(false);
    setSelectedItem(null);

    const success = await deleteEntry(target.id, targetKey);
    if (!success) {
      toast({ type: 'error', text: 'Delete failed. Check browser console for details.' });
    } else {
      toast({ type: 'success', text: `Deleted "${entryName}".` });
    }
  };

  const activeItemConfig = categoryConfig[activeItemCategoryKey] || rulesConfig;

  const { registerSurfaceContext, unregisterSurfaceContext } = useBastion();
  useEffect(() => {
    if (typeof registerSurfaceContext !== 'function') return undefined;
    registerSurfaceContext('compendium-workspace', {
      surfaceType: 'compendium',
      currentKey: activeItemCategoryKey || 'compendium',
      activeCategory: 'compendium',
      currentConfig: activeItemConfig,
      selectedItem,
      isEntryModalOpen,
      editFormData,
      setEditFormData,
      handleCreateNew,
    });
    return () => unregisterSurfaceContext?.('compendium-workspace');
  }, [
    registerSurfaceContext,
    unregisterSurfaceContext,
    activeItemCategoryKey,
    activeItemConfig,
    selectedItem,
    isEntryModalOpen,
    editFormData,
  ]);

  return (
    <div className="flex flex-col h-full w-full tangent-grid-bg text-slate-100 font-sans overflow-hidden select-none">
      {/* Top Compendium Navigation Bar */}
      <div className="px-3 sm:px-4 py-2 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0 backdrop-blur-md">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={handleCompendiumBack}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
            title="Return to Tangent Dashboard"
          >
            <ArrowLeft size={15} />
          </button>
          <div className="p-1.5 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-400">
            <BookOpen size={16} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-sm font-mono font-bold text-white uppercase tracking-wider">
                COMPENDIUM ARCHIVE
              </h1>
            </div>
            <p className="text-[10px] text-slate-400 font-mono hidden sm:block">
              Canonical rules wiki (Operator, Architect, Gazetteer &amp; Gear) &amp; Platform User Guide.
            </p>
          </div>
        </div>
      </div>

      {/* Main Compendium Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex overflow-hidden">
          <DBMWikiView
            currentConfig={rulesConfig}
            handleCreateNew={handleCreateNew}
            currentItems={currentRulesItems}
            handleOpenItem={(item, edit) => handleOpenItem(item, 'compendium', edit)}
            isAdmin={canModify}
            handleDeleteEntry={handleDeleteEntry}
            urlArticleId={urlArticleId}
            onArticleSelect={handleArticleSelect}
            isLoading={compendiumLoading}
            loadError={compendiumError}
            onRetryLoad={loadCompendiumWithState}
          />
        </div>
      </div>

      {/* Complete Item Detail / Edit Dossier Modal */}
      {isEntryModalOpen && (
        <Suspense fallback={null}>
          <DBMItemModal
            isOpen={isEntryModalOpen}
            onClose={handleCloseItem}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedItem={selectedItem}
            editFormData={editFormData}
            setEditFormData={setEditFormData}
            currentConfig={activeItemConfig}
            currentKey={activeItemCategoryKey}
            onSave={handleSaveEntry}
            onDelete={handleDeleteEntry}
            dbData={fullDbData}
            saveEntry={saveEntry}
            devMode={canModify}
            isAdmin={canModify}
          />
        </Suspense>
      )}

      {/* Global Toast Alerts */}
      <Toast toast={toastMessage} onClose={clearToast} />
    </div>
  );
};

export default CompendiumApp;
