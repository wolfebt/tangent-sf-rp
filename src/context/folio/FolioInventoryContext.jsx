import React, { createContext, useContext, useState, useCallback, useMemo, useRef } from 'react';
import { db, auth } from '../../firebase';
import { collectionGroup, query, where, getDoc, getDocs, doc, setDoc } from 'firebase/firestore';
import { useFolioIdentity, DEFAULT_CHARACTER } from './FolioIdentityContext';
import { useFolioStats } from './FolioStatsContext';
import { enrichItemWithModifiers } from '../../engines/tangentModifierEngine';
import { createAttackFromWeapon, createArmorFromItem } from '../../utils/combatUtils';
import { attachCreatorTag } from '../../utils/creatorUtils';
import { packPersonaForCloud, unpackPersonaFromCloud } from '../../utils/personaCloudPayload';
import { showToast } from '../ToastContext';

const EMPTY_COMPANIONS = Object.freeze([]);

export const DEFAULT_INVENTORY_FALLBACK = {
  handleAddItem: () => {},
  addItemToInventory: () => {},
  addAbility: () => {},
  handleUpdateItem: () => {},
  handleDeleteItem: () => {},
  handleRemoveItem: () => {},
  companions: [],
  handleAddCompanion: () => {},
  handleUpdateCompanion: () => {},
  handleDeleteCompanion: () => {},
  handleToggleDeployCompanion: () => {},
  publicCatalog: [],
  loadPublicPersonas: async () => [],
  togglePersonaVisibility: () => {},
  clonePublicPersona: async () => null
};

export const FolioInventoryContext = globalThis.__TANGENT_FOLIO_INVENTORY_CONTEXT__ || (globalThis.__TANGENT_FOLIO_INVENTORY_CONTEXT__ = createContext(DEFAULT_INVENTORY_FALLBACK));

export const useFolioInventory = () => {
  const context = useContext(FolioInventoryContext);
  if (!context) {
    console.warn('[useFolioInventory] Hook called outside of FolioInventorySliceProvider. Returning fallback empty state.');
    return DEFAULT_INVENTORY_FALLBACK;
  }
  return context;
};

export const FolioInventorySliceProvider = ({ children }) => {
  const { 
    characterData: rawCharacterData, 
    setCharacterData, 
    triggerSave, 
    personaRoster, 
    setPersonaRoster, 
    setIsReadOnly, 
    setActiveTab,
    saveCurrentToRoster,
    isReadOnly,
    isGuest
  } = useFolioIdentity();
  const characterData = (rawCharacterData && typeof rawCharacterData === 'object') ? rawCharacterData : DEFAULT_CHARACTER;
  
  const { getAttrTotal, computedModifiers } = useFolioStats();

  const [publicCatalog, setPublicCatalog] = useState([]);
  const publicCatalogFetchPromiseRef = useRef(null);

  // Add Item Handler with automatic synchronization between Inventory and Active Combat
  const handleAddItem = useCallback((key, item) => {
    if (isReadOnly) return;
    const finalItem = ['features', 'traits', 'hindrances', 'disadvantages'].includes(key)
      ? enrichItemWithModifiers(item)
      : item;

    // Check for property wealth financing payload (Liquid Payment or Credit Debt Override)
    const financing = (finalItem && typeof finalItem === 'object') ? finalItem.__financing : null;
    const cleanItem = { ...finalItem };
    if (financing) {
      delete cleanItem.__financing;
    }

    setCharacterData((prev) => {
      const currentList = Array.isArray(prev[key]) ? prev[key] : [];
      const updates = {
        [key]: [...currentList, cleanItem]
      };

      // Property Wealth Acquisition Settlement (Credits Deduction or Cycle Debt Addition)
      if (financing) {
        if (financing.method === 'credits') {
          const currentCreds = Number(prev['credits'] ?? prev['wealth-credits'] ?? 0);
          const payAmt = Number(financing.amount) || 0;
          const newCreds = Math.max(0, currentCreds - payAmt);
          updates.credits = newCreds;
          updates['wealth-credits'] = newCreds;
        } else if (financing.method === 'debt' || financing.method === 'wealth_check') {
          const rawDebits = prev['debits'] ?? prev['wealth-debits'];
          const currentDebits = Array.isArray(rawDebits) ? [...rawDebits] : [];
          const debtAmt = Number(financing.amount ?? financing.gapCost) || 0;
          if (debtAmt > 0) {
            const cycleLabel = financing.repaymentCycle || 'Next Pay Cycle (Monthly)';
            const newDebit = {
              id: `debt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
              amount: debtAmt,
              initialAmount: debtAmt,
              debtor: financing.debtor || 'Merchant Syndicate Financing',
              repaymentCycle: cycleLabel,
              status: 'active',
              missedCycles: 0,
              notes: financing.notes || `Liquidity Gap debt for ${cleanItem.name || 'property'} — Due: ${cycleLabel}`
            };
            const updatedDebits = [...currentDebits, newDebit];
            updates.debits = updatedDebits;
            updates['wealth-debits'] = updatedDebits;
          }
        }
      }

      // 1. Weaponry to Active Offensive Attacks synchronization
      if (['weapons', 'weaponry', 'guns', 'melee'].includes(key)) {
        const currentAttacks = Array.isArray(prev.attacks) ? [...prev.attacks] : [];
        const itemName = (typeof cleanItem === 'object' ? (cleanItem.name || cleanItem.title) : String(cleanItem || '')).trim().toLowerCase();
        const itemId = typeof cleanItem === 'object' ? cleanItem.id : null;
        const alreadyInAttacks = currentAttacks.some(a => {
          if (itemId && (a.weaponId === itemId || a.id === itemId || a.id === `atk_${itemId}`)) return true;
          return itemName && (a.name || '').trim().toLowerCase() === itemName;
        });

        if (!alreadyInAttacks) {
          const newAttack = createAttackFromWeapon(cleanItem, prev, getAttrTotal || (() => 0), computedModifiers);
          updates.attacks = [...currentAttacks, newAttack];
        }
      }

      // 2. Armoring to Active Defensive Armor synchronization
      if (['armoring', 'armor', 'defenses', 'shields'].includes(key)) {
        const currentArmors = Array.isArray(prev.armor) ? [...prev.armor] : [];
        const itemName = (typeof cleanItem === 'object' ? (cleanItem.name || cleanItem.title) : String(cleanItem || '')).trim().toLowerCase();
        const itemId = typeof cleanItem === 'object' ? cleanItem.id : null;
        const alreadyInArmor = currentArmors.some(a => {
          if (itemId && (a.armorId === itemId || a.id === itemId || a.id === `armor_${itemId}`)) return true;
          return itemName && (a.name || '').trim().toLowerCase() === itemName;
        });

        if (!alreadyInArmor) {
          const newArmor = createArmorFromItem(cleanItem);
          updates.armor = [...currentArmors, newArmor];
        }
      }

      // 3. Attacks to Weaponry reverse synchronization
      if (key === 'attacks') {
        const currentWeapons = Array.isArray(prev.weapons) ? [...prev.weapons] : [];
        const itemName = (typeof cleanItem === 'object' ? (cleanItem.name || cleanItem.title) : String(cleanItem || '')).trim().toLowerCase();
        const alreadyInWeapons = currentWeapons.some(w => (w.name || w.title || '').trim().toLowerCase() === itemName);
        if (!alreadyInWeapons && itemName) {
          const newWeapon = {
            id: (typeof cleanItem === 'object' && cleanItem.weaponId) ? cleanItem.weaponId : `weapon_${Date.now()}`,
            name: typeof cleanItem === 'object' ? (cleanItem.name || 'Weapon') : String(cleanItem),
            category: 'weaponry',
            damage: typeof cleanItem === 'object' ? (cleanItem.damage || '') : '',
            damage_type: typeof cleanItem === 'object' ? (cleanItem.type || '') : '',
            score: typeof cleanItem === 'object' ? (cleanItem.score || '') : '',
            notes: typeof cleanItem === 'object' ? (cleanItem.notes || '') : '',
            cp: typeof cleanItem === 'object' ? (cleanItem.cp || 0) : 0,
            qty: 1
          };
          updates.weapons = [...currentWeapons, newWeapon];
        }
      }

      const nextState = {
        ...prev,
        ...updates
      };
      triggerSave(nextState);
      return nextState;
    });

    if (financing) {
      if (financing.method === 'credits') {
        const payAmt = Number(financing.amount) || 0;
        showToast({
          type: 'success',
          title: 'Liquid Credits Paid',
          text: `Paid ${payAmt.toLocaleString()} Cr for "${cleanItem.name || 'Property'}".`
        });
      } else if (financing.method === 'debt' || financing.method === 'wealth_check') {
        const debtAmt = Number(financing.amount ?? financing.gapCost) || 0;
        const debtor = financing.debtor || 'Merchant Syndicate Financing';
        const cycleLabel = financing.repaymentCycle || 'Next Pay Cycle (Monthly)';
        showToast({
          type: 'info',
          title: financing.viaWealthCheck ? 'Wealth Check Passed — Cycle Debt Incurred' : 'Credit Debt Incurred',
          text: `${financing.viaWealthCheck ? `Wealth Check (${financing.rollTotal} vs CR ${financing.itemCR ?? financing.itemDC}) approved: ` : ''}Added ${debtAmt.toLocaleString()} Cr debt from "${debtor}" (${cycleLabel}) for "${cleanItem.name || 'Property'}".`
        });
      }
    }
  }, [getAttrTotal, computedModifiers, setCharacterData, triggerSave]);

  // Omnicortex DBM Cross-Module Item Importer: Add Item to Inventory
  const addItemToInventory = useCallback((item) => {
    if (isReadOnly) return;
    if (!item || !item.name) return;
    const rawCat = (item.category || item.categoryKey || 'gear').toLowerCase();
    
    let targetKey = 'gear';
    if (['weapons', 'weaponry', 'weapon', 'guns', 'melee'].includes(rawCat)) {
      targetKey = 'weapons';
    } else if (['armor', 'armoring', 'defenses', 'shields'].includes(rawCat)) {
      targetKey = 'armoring';
    } else if (['mecha', 'vehicle', 'vehicles', 'starship'].includes(rawCat)) {
      targetKey = 'mecha';
    } else if (['other', 'misc'].includes(rawCat)) {
      targetKey = 'other';
    } else {
      targetKey = 'gear';
    }

    const financing = (item && typeof item === 'object') ? item.__financing : null;
    const cleanItem = { ...item };
    if (financing) {
      delete cleanItem.__financing;
    }

    const cpCost = parseInt(cleanItem.cpCost ?? cleanItem.cp ?? cleanItem.cost_cp ?? 0, 10) || 0;
    const itemCraftCr = cleanItem.craft_cr ?? cleanItem.craft_dc;
    const normalizedItem = {
      id: cleanItem.id || `item_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: cleanItem.name,
      category: targetKey,
      damage: cleanItem.damage || '',
      score: cleanItem.score || cleanItem.attack || '',
      armor: cleanItem.armor || cleanItem.resistance || 0,
      resistance: cleanItem.resistance || cleanItem.armor || '',
      weight: cleanItem.weight || cleanItem.wt || 1,
      techLevel: cleanItem.techLevel || cleanItem.tl || 1,
      ...(itemCraftCr !== undefined ? { craft_cr: itemCraftCr, craft_dc: itemCraftCr } : {}),
      cp: cpCost,
      cost: cpCost,
      description: cleanItem.description || cleanItem.notes || '',
      notes: cleanItem.notes || cleanItem.description || '',
      ...cleanItem
    };
    delete normalizedItem.__financing;

    setCharacterData(prev => {
      const currentList = Array.isArray(prev[targetKey]) ? [...prev[targetKey]] : [];
      currentList.push(normalizedItem);

      const updates = { [targetKey]: currentList };

      // Property Wealth Acquisition Settlement (Credits Deduction or Cycle Debt Addition)
      if (financing) {
        if (financing.method === 'credits') {
          const currentCreds = Number(prev['credits'] ?? prev['wealth-credits'] ?? 0);
          const payAmt = Number(financing.amount) || 0;
          const newCreds = Math.max(0, currentCreds - payAmt);
          updates.credits = newCreds;
          updates['wealth-credits'] = newCreds;
        } else if (financing.method === 'debt' || financing.method === 'wealth_check') {
          const rawDebits = prev['debits'] ?? prev['wealth-debits'];
          const currentDebits = Array.isArray(rawDebits) ? [...rawDebits] : [];
          const debtAmt = Number(financing.amount ?? financing.gapCost) || 0;
          if (debtAmt > 0) {
            const cycleLabel = financing.repaymentCycle || 'Next Pay Cycle (Monthly)';
            const newDebit = {
              id: `debt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
              amount: debtAmt,
              initialAmount: debtAmt,
              debtor: financing.debtor || 'Merchant Syndicate Financing',
              repaymentCycle: cycleLabel,
              status: 'active',
              missedCycles: 0,
              notes: financing.notes || `Liquidity Gap debt for ${normalizedItem.name || 'property'} — Due: ${cycleLabel}`
            };
            const updatedDebits = [...currentDebits, newDebit];
            updates.debits = updatedDebits;
            updates['wealth-debits'] = updatedDebits;
          }
        }
      }

      if (targetKey === 'weapons' || normalizedItem.damage) {
        const currentAttacks = Array.isArray(prev.attacks) ? [...prev.attacks] : [];
        const alreadyInAttacks = currentAttacks.some(a => (a.name || '').toLowerCase() === normalizedItem.name.toLowerCase());
        if (!alreadyInAttacks) {
          const newAtk = createAttackFromWeapon(normalizedItem, prev, getAttrTotal || (() => 0), computedModifiers);
          currentAttacks.push({
            ...newAtk,
            notes: newAtk.notes || `TL ${normalizedItem.techLevel || 1}${normalizedItem.notes ? ` • ${normalizedItem.notes}` : ''}`
          });
          updates.attacks = currentAttacks;
        }
      }

      if (targetKey === 'armoring' || targetKey === 'armor' || normalizedItem.armor || normalizedItem.resistance) {
        const currentArmorList = Array.isArray(prev.armor) ? [...prev.armor] : [];
        const alreadyInArmor = currentArmorList.some(a => (a.name || '').toLowerCase() === normalizedItem.name.toLowerCase());
        if (!alreadyInArmor) {
          currentArmorList.push({
            name: normalizedItem.name,
            resistance: String(normalizedItem.armor || normalizedItem.resistance || '0'),
            type: normalizedItem.type || 'Standard',
            notes: `TL ${normalizedItem.techLevel || 1}`
          });
          updates.armor = currentArmorList;
        }
      }

      const nextState = {
        ...prev,
        ...updates
      };
      triggerSave(nextState);
      return nextState;
    });

    if (financing) {
      if (financing.method === 'credits') {
        const payAmt = Number(financing.amount) || 0;
        showToast({
          type: 'success',
          title: 'Liquid Credits Paid',
          text: `Paid ${payAmt.toLocaleString()} Cr for "${normalizedItem.name || 'Property'}".`
        });
      } else if (financing.method === 'debt' || financing.method === 'wealth_check') {
        const debtAmt = Number(financing.amount ?? financing.gapCost) || 0;
        const debtor = financing.debtor || 'Merchant Syndicate Financing';
        const cycleLabel = financing.repaymentCycle || 'Next Pay Cycle (Monthly)';
        showToast({
          type: 'info',
          title: financing.viaWealthCheck ? 'Wealth Check Passed — Cycle Debt Incurred' : 'Credit Debt Incurred',
          text: `${financing.viaWealthCheck ? `Wealth Check (${financing.rollTotal} vs CR ${financing.itemCR ?? financing.itemDC}) approved: ` : ''}Added ${debtAmt.toLocaleString()} Cr debt from "${debtor}" (${cycleLabel}) for "${normalizedItem.name || 'Property'}".`
        });
      }
    }
  }, [getAttrTotal, computedModifiers, setCharacterData, triggerSave]);

  // Omnicortex DBM Cross-Module Power Importer: Add Ability / Power
  const addAbility = useCallback((ability) => {
    if (isReadOnly) return;
    if (!ability || !ability.name) return;
    const rawType = (ability.type || ability.category || ability.categoryKey || 'special_abilities').toLowerCase();
    
    let targetKey = 'special_abilities';
    if (['psionics', 'psionic', 'psi', 'invocations', 'invocation', 'magic', 'spells'].includes(rawType)) {
      targetKey = 'invocations';
    } else if (['cybernetics', 'cyberware', 'augmentations', 'augmentation', 'bioware'].includes(rawType)) {
      targetKey = 'augmentations';
    } else if (['awakened', 'discipline', 'disciplines'].includes(rawType)) {
      targetKey = 'awakened';
    } else if (['features', 'feature', 'perks', 'perk', 'traits', 'trait'].includes(rawType)) {
      targetKey = 'features';
    } else {
      targetKey = 'special_abilities';
    }

    const cpCost = parseInt(ability.cpCost ?? ability.cp ?? ability.cost_cp ?? 5, 10) || 0;
    const normalizedAbility = {
      id: ability.id || `power_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: ability.name,
      type: targetKey,
      metaLevel: ability.metaLevel || ability.level || ability.ml || 1,
      apCost: ability.apCost || ability.ap || 2,
      damage: ability.damage || '',
      description: ability.description || ability.notes || '',
      cp: cpCost,
      cost: cpCost,
      ...ability
    };

    setCharacterData(prev => {
      const currentList = Array.isArray(prev[targetKey]) ? [...prev[targetKey]] : [];
      currentList.push(normalizedAbility);
      const nextState = {
        ...prev,
        [targetKey]: currentList
      };
      triggerSave(nextState);
      return nextState;
    });
  }, [setCharacterData, triggerSave]);

  // Update Item Handler (by index)
  const handleUpdateItem = useCallback((key, index, item) => {
    if (isReadOnly) return;
    setCharacterData((prev) => {
      const currentList = Array.isArray(prev[key]) ? [...prev[key]] : [];
      if (index >= 0 && index < currentList.length) {
        currentList[index] = item;
      } else {
        currentList.push(item);
      }
      const nextState = {
        ...prev,
        [key]: currentList
      };
      triggerSave(nextState);
      return nextState;
    });
  }, [setCharacterData, triggerSave]);

  // Delete / Remove Item Handler (by index or predicate/id)
  const handleDeleteItem = useCallback((key, indexOrId) => {
    if (isReadOnly) return;
    setCharacterData((prev) => {
      const currentList = Array.isArray(prev[key]) ? [...prev[key]] : [];
      let nextList;
      if (typeof indexOrId === 'number') {
        nextList = currentList.filter((_, idx) => idx !== indexOrId);
      } else {
        nextList = currentList.filter((it, idx) => {
          if (it === indexOrId) return false;
          if (typeof it === 'object' && it !== null) {
            return (it.id || it.name || it.title || idx) !== indexOrId;
          }
          return true;
        });
      }
      const nextState = {
        ...prev,
        [key]: nextList
      };
      triggerSave(nextState);
      return nextState;
    });
  }, [setCharacterData, triggerSave]);

  // Companion and Cohort handlers
  const handleAddCompanion = useCallback((companion) => {
    if (isReadOnly) return;
    if (!companion) return;
    const newCompanion = {
      id: companion.id || `comp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: companion.name || 'New Companion',
      chassisType: companion.chassisType || 'biological',
      formPackageId: companion.formPackageId || 'predator',
      functionPackageId: companion.functionPackageId || 'guardian',
      rank: companion.rank || 1,
      bpBudget: companion.bpBudget || 40,
      bpSpent: companion.bpSpent || 40,
      size: companion.size || 'Medium',
      role: companion.role || 'Guardian',
      commandMode: companion.commandMode || 'direct',
      commandTether: companion.commandTether || 'Voice / Visual (50ft)',
      vitals: {
        current_hp: companion.vitals?.current_hp ?? 25,
        max_hp: companion.vitals?.max_hp ?? 25,
        vitality: companion.vitals?.vitality ?? 25,
        max_vitality: companion.vitals?.max_vitality ?? 25,
        structure: companion.vitals?.structure ?? 0,
        max_structure: companion.vitals?.max_structure ?? 0,
        essence: companion.vitals?.essence ?? 0,
        max_essence: companion.vitals?.max_essence ?? 0
      },
      attributes: companion.attributes || {
        strength: 0,
        agility: 0,
        stamina: 0,
        intellect: 0,
        wisdom: 0,
        charisma: 0
      },
      armor: companion.armor || { dr: 2, kinetic: 2, energy: 2 },
      speed: companion.speed || 10,
      attacks: Array.isArray(companion.attacks) ? companion.attacks : [],
      skills: Array.isArray(companion.skills) ? companion.skills : [],
      features: Array.isArray(companion.features) ? companion.features : [],
      disadvantages: Array.isArray(companion.disadvantages) ? companion.disadvantages : [],
      protocols: Array.isArray(companion.protocols) ? companion.protocols : [],
      sockets: Array.isArray(companion.sockets) ? companion.sockets : [],
      mounts: Array.isArray(companion.mounts) ? companion.mounts : [],
      is_deployed: companion.is_deployed ?? false,
      notes: companion.notes || ''
    };

    setCharacterData(prev => {
      const nextState = {
        ...prev,
        companions: [...(prev.companions || []), newCompanion]
      };
      triggerSave(nextState);
      return nextState;
    });
  }, [setCharacterData, triggerSave]);

  const handleUpdateCompanion = useCallback((companionId, updates) => {
    if (isReadOnly) return;
    if (!companionId) return;
    setCharacterData(prev => {
      const nextState = {
        ...prev,
        companions: (prev.companions || []).map(comp => 
          comp.id === companionId ? { ...comp, ...updates } : comp
        )
      };
      triggerSave(nextState);
      return nextState;
    });
  }, [setCharacterData, triggerSave]);

  const handleDeleteCompanion = useCallback((companionId) => {
    if (isReadOnly) return;
    if (!companionId) return;
    setCharacterData(prev => {
      const nextState = {
        ...prev,
        companions: (prev.companions || []).filter(comp => comp.id !== companionId)
      };
      triggerSave(nextState);
      return nextState;
    });
  }, [setCharacterData, triggerSave]);

  const handleToggleDeployCompanion = useCallback((companionId) => {
    if (isReadOnly) return;
    if (!companionId) return;
    setCharacterData(prev => {
      const nextState = {
        ...prev,
        companions: (prev.companions || []).map(comp => {
          if (comp.id === companionId) {
            const nextDeployed = !comp.is_deployed;
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('companion-deploy-toggle', {
                detail: {
                  companionId,
                  companion: { ...comp, is_deployed: nextDeployed },
                  parentOperativeId: prev['character-doc-id'] || prev.id,
                  parentOperativeName: prev['char-name'] || 'Operator',
                  is_deployed: nextDeployed
                }
              }));
            }
            return { ...comp, is_deployed: nextDeployed };
          }
          return comp;
        })
      };
      triggerSave(nextState);
      return nextState;
    });
  }, [setCharacterData, triggerSave]);

  // Public Persona Visibility & Cloning
  const togglePersonaVisibility = useCallback(async (docId, targetIsPublic) => {
    if (isReadOnly || !auth?.currentUser) return;
    const user = auth.currentUser;
    const currentDocId = characterData['character-doc-id'];

    const foundInRoster = (personaRoster || []).find(c => c['character-doc-id'] === docId);
    const baseObj = (currentDocId === docId || !currentDocId) ? characterData : (foundInRoster || {});

    const updated = attachCreatorTag({
      ...baseObj,
      'character-doc-id': docId,
      isPublic: targetIsPublic,
      ownerUid: user ? user.uid : 'local',
      updatedAt: new Date().toISOString()
    }, typeof window !== 'undefined' ? localStorage.getItem('userHandle') : '', user);
    
    if (currentDocId === docId || !currentDocId) {
      setCharacterData(updated);
    }

    if (setPersonaRoster) {
      setPersonaRoster(prev => prev.map(c => {
        if (c['character-doc-id'] === docId) {
          return updated;
        }
        return c;
      }));
    }

    setPublicCatalog(prev => {
      const filtered = prev.filter(c => c['character-doc-id'] !== docId);
      if (targetIsPublic) {
        return [updated, ...filtered];
      }
      return filtered;
    });

    if (user) {
      try {
        const docRef = doc(db, `users/${user.uid}/personas`, docId);
        const cloudPayload = packPersonaForCloud(updated, { docId, ownerUid: user.uid });
        await setDoc(docRef, cloudPayload, { merge: true });
      } catch (err) {
        console.warn('Failed to update persona visibility in cloud:', err);
      }
    }
  }, [characterData, personaRoster, setCharacterData, setPersonaRoster, isReadOnly]);

  const loadPublicPersonas = useCallback(async () => {
    if (!db) return [];
    if (publicCatalogFetchPromiseRef.current) {
      return publicCatalogFetchPromiseRef.current;
    }
    const fetchPromise = (async () => {
      try {
        const q = query(collectionGroup(db, 'personas'), where('isPublic', '==', true));
        const snap = await getDocs(q);
        const items = snap.docs.map(d => {
          const data = unpackPersonaFromCloud(d.data() || {});
          const resolvedOwner = data.ownerUid || d.ref?.parent?.parent?.id || '';
          return {
            ...data,
            'character-doc-id': d.id,
            id: d.id,
            ownerUid: resolvedOwner
          };
        });
        setPublicCatalog(items);
        return items;
      } catch (e) {
        // Silently tolerate offline or unauthenticated catalog reads
        return [];
      } finally {
        publicCatalogFetchPromiseRef.current = null;
      }
    })();
    publicCatalogFetchPromiseRef.current = fetchPromise;
    return fetchPromise;
  }, []);

  const clonePublicPersona = useCallback(async (targetOrOwnerUid = null, maybeDocId = null) => {
    if (!auth?.currentUser || isGuest) {
      showToast({
        type: 'info',
        title: 'Sign In Required',
        text: 'Sign in to clone public personas to your roster.'
      });
      return null;
    }
    const user = auth.currentUser;
    const isEvent = Boolean(
      targetOrOwnerUid && (
        typeof targetOrOwnerUid.preventDefault === 'function' ||
        typeof targetOrOwnerUid.stopPropagation === 'function' ||
        targetOrOwnerUid.nativeEvent !== undefined ||
        targetOrOwnerUid.target !== undefined ||
        targetOrOwnerUid._reactName !== undefined
      )
    );

    let sourcePersona = null;
    if (!targetOrOwnerUid || isEvent) {
      sourcePersona = characterData;
    } else if (typeof targetOrOwnerUid === 'object') {
      sourcePersona = targetOrOwnerUid;
    } else if (typeof targetOrOwnerUid === 'string') {
      const first = targetOrOwnerUid.trim();
      const second = typeof maybeDocId === 'string' ? maybeDocId.trim() : '';
      if (second) {
        sourcePersona =
          publicCatalog.find(c => (c.ownerUid === first || !c.ownerUid) && (c['character-doc-id'] === second || c.id === second)) ||
          publicCatalog.find(c => c['character-doc-id'] === second || c.id === second) ||
          null;
        if (!sourcePersona && db && first && first !== 'local') {
          try {
            const snap = await getDoc(doc(db, 'users', first, 'personas', second));
            if (snap.exists()) {
              sourcePersona = { ...unpackPersonaFromCloud(snap.data()), 'character-doc-id': snap.id, id: snap.id, ownerUid: first };
            }
          } catch (err) {
            console.warn('[FolioInventory] Failed to fetch public persona for cloning:', err);
          }
        }
      } else {
        sourcePersona = publicCatalog.find(c => c['character-doc-id'] === first || c.id === first) || null;
      }
    }

    if (!sourcePersona || typeof sourcePersona !== 'object') {
      showToast({ type: 'error', title: 'Clone Failed', message: 'Could not locate the selected public persona.' });
      return null;
    }

    const name = sourcePersona['char-name'] || 'Cloned Operator';
    const newDocId = `char_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const rawCloned = {
      ...DEFAULT_CHARACTER,
      ...sourcePersona,
      'character-doc-id': newDocId,
      id: newDocId,
      'char-name': `${name} (Copy)`,
      isPublic: false,
      is_locked: false,
      folio_phase: 'development',
      locked_at: null,
      inActiveGame: false,
      ownerUid: user ? user.uid : 'local',
      updatedAt: new Date().toISOString()
    };
    const cloned = attachCreatorTag(rawCloned, typeof window !== 'undefined' ? localStorage.getItem('userHandle') : '', user);

    if (setIsReadOnly) setIsReadOnly(false);
    setCharacterData(cloned);
    if (setActiveTab) setActiveTab('identity');

    if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
      const urlParams = new URLSearchParams(window.location.search || '');
      if (urlParams.has('user') || urlParams.has('id')) {
        urlParams.delete('user');
        urlParams.delete('id');
        urlParams.set('tab', 'identity');
        urlParams.set('char', newDocId);
        const nextSearch = urlParams.toString();
        const cleanUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}`;
        window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
      }
    }

    if (saveCurrentToRoster) {
      await saveCurrentToRoster(cloned);
    }
    showToast({ type: 'success', text: `Successfully cloned "${name}" to your local operator roster.` });
    return cloned;
  }, [characterData, publicCatalog, saveCurrentToRoster, setActiveTab, setCharacterData, setIsReadOnly, isGuest]);

  const value = useMemo(() => ({
    handleAddItem,
    addItemToInventory,
    addAbility,
    handleUpdateItem,
    handleDeleteItem,
    handleRemoveItem: handleDeleteItem,
    companions: characterData?.companions || EMPTY_COMPANIONS,
    handleAddCompanion,
    handleUpdateCompanion,
    handleDeleteCompanion,
    handleToggleDeployCompanion,
    publicCatalog,
    loadPublicPersonas,
    togglePersonaVisibility,
    clonePublicPersona
  }), [
    handleAddItem,
    addItemToInventory,
    addAbility,
    handleUpdateItem,
    handleDeleteItem,
    characterData?.companions,
    handleAddCompanion,
    handleUpdateCompanion,
    handleDeleteCompanion,
    handleToggleDeployCompanion,
    publicCatalog,
    loadPublicPersonas,
    togglePersonaVisibility,
    clonePublicPersona
  ]);

  return (
    <FolioInventoryContext.Provider value={value}>
      {children}
    </FolioInventoryContext.Provider>
  );
};
