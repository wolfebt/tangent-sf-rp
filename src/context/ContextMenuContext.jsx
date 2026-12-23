import React, { createContext, useContext, useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ContextMenu } from '../components/UI/ContextMenu/ContextMenu';
import { AiActionModal } from '../components/UI/ContextMenu/AiActionModal';
import { resolveContextMenu } from '../components/UI/ContextMenu/resolvers';
import { useFolio } from './FolioContext';
import { useDBM } from './DBMContext';
import { useCampaign } from './CampaignContext';
import { useAuth } from './AuthContext';
import { useAdeStore } from '../pages/Foundry/store/adeStore';
import { getEnrichedSkillData } from '../data/skillsData';
import { getEnrichedFeatureData } from '../data/featuresData';
import { getEnrichedTraitData } from '../data/speciesTraitsData';
import { getEnrichedHindranceData } from '../data/speciesDisadvantagesData';

const ContextMenuContext = globalThis.__TANGENT_CONTEXT_MENU_CONTEXT__ || (globalThis.__TANGENT_CONTEXT_MENU_CONTEXT__ = createContext(null));

export const useContextMenu = () => {
  const context = useContext(ContextMenuContext);
  return context || {};
};

export const ContextMenuProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Try retrieving domain contexts gracefully
  const folioContext = useFolio();
  const dbmContext = useDBM();
  const campaignContext = useCampaign();
  const authContext = useAuth();
  const isSignedIn = Boolean(authContext?.currentUser);
  const isAdmin = Boolean(authContext?.isAdmin);
  const canModify = Boolean(isSignedIn && isAdmin);

  // Active Context Menu State
  const [menuState, setMenuState] = useState({
    isOpen: false,
    x: 0,
    y: 0,
    title: '',
    categoryBadge: '',
    domain: 'global',
    items: []
  });

  // AI Action Modal State
  const [aiModalState, setAiModalState] = useState({
    isOpen: false,
    title: '',
    aiType: 'BASTION',
    promptSummary: '',
    targetContext: '',
    result: null,
    isLoading: false,
    error: null,
    onApply: null,
    onRetry: null,
    onOpenDrawer: null,
    applyLabel: 'Apply'
  });

  const activeContextRef = useRef(null);
  const touchTimerRef = useRef(null);
  const touchStartPosRef = useRef({ x: 0, y: 0 });

  // 1. Close Menu
  const closeContextMenu = useCallback(() => {
    setMenuState(prev => prev.isOpen ? { ...prev, isOpen: false } : prev);
  }, []);

  // 2. Close AI Modal
  const closeAiModal = useCallback(() => {
    setAiModalState(prev => ({ ...prev, isOpen: false }));
  }, []);

  // 3. Open Global Bastion Drawer across all routes
  const openBastionDrawer = useCallback((prefillPrompt = '') => {
    closeContextMenu();
    window.dispatchEvent(new CustomEvent('open-bastion-drawer', { detail: { prompt: prefillPrompt } }));
  }, [closeContextMenu]);

  // 4. Open AIME Workspace inside ADE Glass-Cockpit
  const openAimeWorkspace = useCallback((prefillPrompt = '') => {
    closeContextMenu();
    if (prefillPrompt) {
      useAdeStore.getState().setPendingAimePrefillPrompt?.(prefillPrompt);
    }
    navigate('/foundry?view=scenarios&tab=brainstorm');
  }, [navigate, closeContextMenu]);

  // 5. Execute BASTION Tactical AI Action
  const executeBastionPrompt = useCallback(async ({
    title = 'BASTION Tactical Directive',
    prompt,
    context = '',
    applyTarget = null,
    applyLabel = 'Apply to Dossier',
    isAutofill = false,
    targetEntry = null
  }) => {
    closeContextMenu();
    setAiModalState({
      isOpen: true,
      title,
      aiType: 'BASTION',
      promptSummary: prompt.slice(0, 100) + (prompt.length > 100 ? '...' : ''),
      targetContext: context,
      result: null,
      isLoading: true,
      error: null,
      applyLabel,
      onOpenDrawer: () => {
        closeAiModal();
        openBastionDrawer(prompt);
      },
      onRetry: () => executeBastionPrompt({ title, prompt, context, applyTarget, applyLabel, isAutofill, targetEntry })
    });

    try {
      const { generateSelectiveFields, sendBastionChatMessage } = await import('../services/bastionService');
      let generatedResult = '';
      let rawGeneratedFields = null;

      if (isAutofill && targetEntry) {
        if (!isSignedIn) {
          throw new Error('Sign in to autofill or modify entries.');
        }
        const candidateFields = ['description', 'mechanic', 'guide', 'note'];
        const missingFields = candidateFields.filter(f => {
          const val = targetEntry[f];
          return val === undefined || val === null || String(val).trim() === '';
        });
        const selectedFields = missingFields.length > 0 ? missingFields : candidateFields;

        const fieldsRes = await generateSelectiveFields({
          selectedFields,
          currentValues: targetEntry,
          userPrompt: prompt || `Fill in missing mechanical descriptions and tactical notes for ${targetEntry.name || targetEntry.title || 'this entry'}.`,
          elementType: dbmContext?.currentCategoryConfig?.label || 'Element',
          currentConfig: dbmContext?.currentCategoryConfig,
          editFormData: targetEntry,
          targetFields: selectedFields
        });

        if (fieldsRes && fieldsRes.success === false) {
          throw new Error(fieldsRes.error || 'BASTION selective field generation failed.');
        }

        rawGeneratedFields = fieldsRes?.generated || fieldsRes?.data || fieldsRes;
        generatedResult = rawGeneratedFields;
      } else {
        const activeBastionSession = globalThis.__TANGENT_BASTION_SESSION__ || null;
        // Guests are strictly Operator-only ("you"); on /folio or /vtt also default to 'operator'
        const fallbackRouteRole = !isSignedIn
          ? 'operator'
          : (location.pathname.startsWith('/folio') || location.pathname.startsWith('/vtt')
              ? (activeBastionSession?.effectiveRole || 'operator')
              : (activeBastionSession?.effectiveRole || 'architect'));
        const response = await sendBastionChatMessage({
          prompt,
          role: fallbackRouteRole,
          sessionState: activeBastionSession,
          contextData: { context, pathname: location.pathname }
        });
        generatedResult = response.text || response;
      }

      setAiModalState(prev => ({
        ...prev,
        isLoading: false,
        result: generatedResult,
        onApply: (isSignedIn && (applyTarget || isAutofill)) ? (res) => {
          if (applyTarget === 'bio' && folioContext?.updateIdentity) {
            folioContext.updateIdentity('concept', res);
          } else if (isAutofill && dbmContext?.saveEntry && targetEntry) {
            const payloadToMerge = rawGeneratedFields || res?.generated || res?.data || (typeof res === 'object' ? res : {});
            dbmContext.saveEntry({ ...targetEntry, ...payloadToMerge });
          }
        } : null
      }));
    } catch (err) {
      console.warn('[ContextMenu] BASTION directive error:', err);
      setAiModalState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || 'BASTION connection error'
      }));
    }
  }, [closeContextMenu, closeAiModal, openBastionDrawer, location.pathname, dbmContext, folioContext, isSignedIn]);

  // 6. Execute AIME Narrative AI Action
  const executeAimePrompt = useCallback(async ({
    title = 'AIME Creative Directive',
    prompt,
    context = '',
    applyTarget = null,
    applyLabel = 'Apply to Scene'
  }) => {
    closeContextMenu();
    setAiModalState({
      isOpen: true,
      title,
      aiType: 'AIME',
      promptSummary: prompt.slice(0, 100) + (prompt.length > 100 ? '...' : ''),
      targetContext: context,
      result: null,
      isLoading: true,
      error: null,
      applyLabel,
      onOpenDrawer: () => {
        closeAiModal();
        openAimeWorkspace(prompt);
      },
      onRetry: () => executeAimePrompt({ title, prompt, context, applyTarget, applyLabel })
    });

    try {
      const [{ getGeminiApiKey }, { generateContent }] = await Promise.all([
        import('../services/bastionService'),
        import('../services/aimeService')
      ]);
      const apiKey = getGeminiApiKey();
      const generatedText = await generateContent({
        prompt,
        context,
        role: isSignedIn ? undefined : 'operator',
        apiKey
      });

      setAiModalState(prev => ({
        ...prev,
        isLoading: false,
        result: generatedText || 'No response generated.',
        onApply: (isSignedIn && applyTarget) ? (res) => {
          if (applyTarget === 'selection') {
            window.dispatchEvent(new CustomEvent('aime-replace-selection', { detail: { text: res } }));
          }
        } : null
      }));
    } catch (err) {
      console.warn('[ContextMenu] AIME directive error:', err);
      setAiModalState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || 'AIME connection error'
      }));
    }
  }, [closeContextMenu, closeAiModal, openAimeWorkspace, isSignedIn]);

  // 7. Core Dispatcher / Menu Opener
  const openContextMenu = useCallback((contextConfig) => {
    const appState = {
      pathname: location.pathname,
      folio: folioContext,
      dbm: dbmContext,
      campaign: campaignContext,
      isAdmin,
      isSignedIn,
      canModify
    };

    const handlers = {
      // General
      isAdmin,
      isSignedIn,
      canModify,
      activeOperative: folioContext?.activeOperative,
      currentCategoryConfig: dbmContext?.categoryConfig?.[dbmContext?.activeCategory] || dbmContext?.currentConfig,
      // BASTION Handlers
      executeBastionPrompt,
      openBastionDrawer,
      openBastionModal: (prompt) => {
        openBastionDrawer(prompt);
      },
      // AIME Handlers
      executeAimePrompt,
      openAimeWorkspace,
      // Folio Specific Handlers
      advanceSkill: (skillId) => {
        folioContext?.advanceSkillRank?.(skillId);
      },
      openSkillDataset: (skillData) => {
        closeContextMenu();
        const enriched = getEnrichedSkillData(skillData);
        window.dispatchEvent(new CustomEvent('open-folio-asset', {
          detail: {
            key: 'skills',
            title: `${enriched?.name || 'Skill'} Matrix`,
            mode: 'edit',
            initialData: enriched
          }
        }));
      },
      openFeatureDataset: (featureData) => {
        closeContextMenu();
        const enriched = getEnrichedFeatureData(featureData);
        window.dispatchEvent(new CustomEvent('open-folio-asset', {
          detail: {
            key: 'features',
            title: `${enriched?.name || 'Feature'} Matrix`,
            mode: 'edit',
            initialData: enriched
          }
        }));
      },
      openTraitDataset: (traitData) => {
        closeContextMenu();
        const enriched = getEnrichedTraitData(traitData);
        window.dispatchEvent(new CustomEvent('open-folio-asset', {
          detail: {
            key: 'traits',
            title: `${enriched?.name || 'Trait'} Matrix`,
            mode: 'edit',
            initialData: enriched
          }
        }));
      },
      openInvocationDataset: async (invData) => {
        closeContextMenu();
        const { getEnrichedInvocationData } = await import('../data/invocationsData');
        const enriched = getEnrichedInvocationData(invData);
        window.dispatchEvent(new CustomEvent('open-folio-asset', {
          detail: {
            key: 'invocations',
            title: `${enriched?.name || 'Invocation'} Matrix`,
            mode: 'edit',
            initialData: enriched
          }
        }));
      },
      openAugmentationDataset: async (augData) => {
        closeContextMenu();
        const { getEnrichedAugmentationData } = await import('../data/augmentationsData');
        const enriched = getEnrichedAugmentationData(augData);
        window.dispatchEvent(new CustomEvent('open-folio-asset', {
          detail: {
            key: 'augmentations',
            title: `${enriched?.name || 'Augmentation'} Matrix`,
            mode: 'edit',
            initialData: enriched
          }
        }));
      },
      openHindranceDataset: (hindData) => {
        closeContextMenu();
        const enriched = getEnrichedHindranceData(hindData);
        window.dispatchEvent(new CustomEvent('open-folio-asset', {
          detail: {
            key: 'disadvantages',
            title: `${enriched?.name || 'Hindrance'} Matrix`,
            mode: 'edit',
            initialData: enriched
          }
        }));
      },
      openInDbm: (category, itemSearch) => {
        closeContextMenu();
        navigate(`/dbm?cat=${encodeURIComponent(category)}${itemSearch ? `&search=${encodeURIComponent(itemSearch)}` : ''}`);
      },
      rollDice: (rollData) => {
        window.dispatchEvent(new CustomEvent('trigger-dice-roll', { detail: rollData }));
      },
      applyRest: (restType) => {
        window.dispatchEvent(new CustomEvent('apply-folio-rest', { detail: { type: restType } }));
      },
      // DBM Specific Handlers
      onEditEntry: (entry) => {
        window.dispatchEvent(new CustomEvent('dbm-edit-entry', { detail: entry }));
      },
      onDuplicateEntry: (entry) => {
        window.dispatchEvent(new CustomEvent('dbm-duplicate-entry', { detail: entry }));
      },
      onDeleteEntry: (id) => {
        dbmContext?.deleteEntry?.(id);
      },
      onCreateNew: () => {
        window.dispatchEvent(new CustomEvent('dbm-create-new'));
      },
      onExportCategory: () => {
        dbmContext?.handleExportMasterJSON?.();
      },
      // ADE Specific Handlers
      onEditNode: (nodeId) => {
        window.dispatchEvent(new CustomEvent('ade-edit-node', { detail: { id: nodeId } }));
      },
      onDeleteNode: (nodeId) => {
        window.dispatchEvent(new CustomEvent('ade-delete-node', { detail: { id: nodeId } }));
      },
      onCreateNode: () => {
        window.dispatchEvent(new CustomEvent('ade-create-node'));
      },
      onBranchNode: (nodeId) => {
        window.dispatchEvent(new CustomEvent('ade-branch-node', { detail: { id: nodeId } }));
      },
      // Stage Handlers
      applyCondition: (conditionName, tokenId) => {
        window.dispatchEvent(new CustomEvent('stage-apply-condition', { detail: { condition: conditionName, tokenId } }));
      },
      focusToken: (tokenId) => {
        window.dispatchEvent(new CustomEvent('stage-focus-token', { detail: { tokenId } }));
      },
      resetCamera: () => {
        window.dispatchEvent(new CustomEvent('stage-reset-camera'));
      }
    };

    activeContextRef.current = contextConfig;
    const resolved = resolveContextMenu(contextConfig, appState, handlers);

    setMenuState({
      isOpen: true,
      x: contextConfig.x,
      y: contextConfig.y,
      title: resolved.title,
      categoryBadge: resolved.categoryBadge,
      domain: resolved.domain,
      items: resolved.items
    });
  }, [
    location.pathname, 
    folioContext, 
    dbmContext, 
    campaignContext, 
    executeBastionPrompt, 
    openBastionDrawer, 
    executeAimePrompt, 
    openAimeWorkspace, 
    closeContextMenu
  ]);

  // 8. Global Context Menu Event Interception
  // Keep volatile route/context references in a ref so global window listeners mount once
  const latestContextRef = useRef({
    pathname: location.pathname,
    folioContext,
    dbmContext,
    campaignContext,
    openContextMenu: null,
    closeContextMenu
  });
  latestContextRef.current = {
    pathname: location.pathname,
    folioContext,
    dbmContext,
    campaignContext,
    openContextMenu,
    closeContextMenu
  };

  // Global Right-Click & Long-Press Interceptor (mounted once across route transitions)
  useEffect(() => {
    const handleGlobalContextMenu = (e) => {
      // Developer / Power-User Escape Hatch: Shift + Right Click bypasses custom menu!
      if (e.shiftKey) {
        return;
      }

      // Suppress native white browser context menu
      e.preventDefault();

      const {
        pathname: currentPath,
        folioContext: currentFolio,
        dbmContext: currentDbm,
        openContextMenu: openMenu
      } = latestContextRef.current;

      const target = e.target;
      const zoneEl = target.closest('[data-context-zone]');
      const categoryEl = target.closest('[data-context-category]');
      const subcategoryEl = target.closest('[data-context-subcategory]');
      const entityEl = target.closest('[data-context-entity-id]');
      
      const selection = window.getSelection()?.toString().trim() || '';

      let parsedEntityData = null;
      if (entityEl?.dataset?.contextEntityData) {
        try {
          parsedEntityData = JSON.parse(entityEl.dataset.contextEntityData);
        } catch (err) {}
      }

      // Determine Subcategory: prioritize explicit subcategory attribute, then category, then route default
      let subcategory = subcategoryEl?.dataset?.contextSubcategory || categoryEl?.dataset?.contextCategory;
      if (!subcategory) {
        if (currentPath.startsWith('/folio')) {
          subcategory = currentFolio?.activeTab || 'identity';
        } else if (currentPath.startsWith('/dbm')) {
          subcategory = currentDbm?.activeCategory || 'compendium';
        } else if (currentPath.startsWith('/foundry') || currentPath.startsWith('/ade')) {
          subcategory = 'story';
        }
      }

      openMenu({
        x: e.clientX,
        y: e.clientY,
        zone: zoneEl?.dataset?.contextZone,
        category: categoryEl?.dataset?.contextCategory,
        subcategory,
        entityId: entityEl?.dataset?.contextEntityId,
        entityType: entityEl?.dataset?.contextEntityType,
        entityTitle: entityEl?.dataset?.contextEntityTitle || parsedEntityData?.name || parsedEntityData?.title,
        entityData: parsedEntityData,
        selectedText: selection,
        pathname: currentPath,
        clickCoords: { x: e.clientX, y: e.clientY }
      });
    };

    // Close menu when clicking outside
    const handleGlobalOutsideClick = (e) => {
      // Do not close if clicking inside the context menu itself or an active modal/dialog
      if (
        e.target?.closest?.('[role="menu"]') || 
        e.target?.closest?.('[role="dialog"]') || 
        e.target?.closest?.('[data-ai-action-modal]')
      ) {
        return;
      }
      latestContextRef.current.closeContextMenu();
    };

    // Mobile / Tablet Long-Press Support (500ms hold)
    const handleTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      touchStartPosRef.current = { x: touch.clientX, y: touch.clientY };

      touchTimerRef.current = setTimeout(() => {
        handleGlobalContextMenu({
          preventDefault: () => {},
          clientX: touch.clientX,
          clientY: touch.clientY,
          target: touch.target,
          shiftKey: false
        });
      }, 550);
    };

    const handleTouchMove = (e) => {
      if (!touchTimerRef.current) return;
      const touch = e.touches[0];
      const dx = Math.abs(touch.clientX - touchStartPosRef.current.x);
      const dy = Math.abs(touch.clientY - touchStartPosRef.current.y);
      if (dx > 10 || dy > 10) {
        clearTimeout(touchTimerRef.current);
        touchTimerRef.current = null;
      }
    };

    const handleTouchEnd = () => {
      if (touchTimerRef.current) {
        clearTimeout(touchTimerRef.current);
        touchTimerRef.current = null;
      }
    };

    window.addEventListener('contextmenu', handleGlobalContextMenu);
    window.addEventListener('pointerdown', handleGlobalOutsideClick, true);
    window.addEventListener('click', handleGlobalOutsideClick, true);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('contextmenu', handleGlobalContextMenu);
      window.removeEventListener('pointerdown', handleGlobalOutsideClick, true);
      window.removeEventListener('click', handleGlobalOutsideClick, true);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
    };
  }, []);

  const contextValue = useMemo(() => ({
    openContextMenu,
    closeContextMenu,
    executeBastionPrompt,
    executeAimePrompt,
    openBastionDrawer,
    openAimeWorkspace
  }), [
    openContextMenu,
    closeContextMenu,
    executeBastionPrompt,
    executeAimePrompt,
    openBastionDrawer,
    openAimeWorkspace
  ]);

  return (
    <ContextMenuContext.Provider value={contextValue}>
      {children}

      {/* Floating Cyberpunk HUD Context Menu */}
      <ContextMenu
        isOpen={menuState.isOpen}
        onClose={closeContextMenu}
        x={menuState.x}
        y={menuState.y}
        title={menuState.title}
        categoryBadge={menuState.categoryBadge}
        domain={menuState.domain}
        items={menuState.items}
        onItemClick={(item) => {
          item.onClick?.();
        }}
      />

      {/* Embedded BASTION / AIME Copilot Modal */}
      <AiActionModal
        isOpen={aiModalState.isOpen}
        onClose={closeAiModal}
        title={aiModalState.title}
        aiType={aiModalState.aiType}
        promptSummary={aiModalState.promptSummary}
        targetContext={aiModalState.targetContext}
        result={aiModalState.result}
        isLoading={aiModalState.isLoading}
        error={aiModalState.error}
        onApply={aiModalState.onApply}
        onRetry={aiModalState.onRetry}
        onOpenDrawer={aiModalState.onOpenDrawer}
        applyLabel={aiModalState.applyLabel}
      />
    </ContextMenuContext.Provider>
  );
};

export default ContextMenuProvider;
