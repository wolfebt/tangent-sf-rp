/**
 * @file ModuleCatalogPanel.tsx
 * @description Left Zone: Module Catalog & Campaign Outliner.
 * Features a 48px vertical category rail and an outliner tree
 * reading directly from CampaignContext, FolioContext, and Omnicortex DBM.
 */

import React, { useState, useMemo } from 'react';
import { useCampaign } from '../../../context/CampaignContext';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useDBMCatalog } from '../../../context/DBMContext';
import { DEFAULT_WEAPONRY } from '../../../data/weaponryData';
import { DEFAULT_ARMORING } from '../../../data/armoringData';
import { DEFAULT_FACTIONS } from '../../../data/factionsData';
import { DEFAULT_SPECIES } from '../../../data/speciesData';
import { normalizeElementType } from '../../../pages/Foundry/ElementForge/elementSchemas';
import type { CatalogCategory } from '../store/uiLayoutStore';
import { ModuleCatalogRail } from './ModuleCatalogRail';
import { CatalogSearchFilter } from './CatalogSearchFilter';
import { CatalogOutliner } from './CatalogOutliner';

export interface ModuleCatalogPanelProps {
  onSelectMap?: (mapId: string) => void;
  onSpawnActor?: (actorId: string) => void;
  isArchitectRole?: boolean;
}

export const ModuleCatalogPanel: React.FC<ModuleCatalogPanelProps> = ({
  onSelectMap,
  isArchitectRole = true
}) => {
  const { universeState, allMaps, elementsCatalog } = useCampaign();
  const folio = (useFolioIdentity() || {}) as any;
  const dbm = (useDBMCatalog() || {}) as any;
  const dbData = dbm.dbData || {};

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilterTag, setActiveFilterTag] = useState<string | null>(null);

  // Compute live counts for each taxonomy category
  const categoryCounts = useMemo<Partial<Record<CatalogCategory, number>>>(() => {
    const maps = (Array.isArray(allMaps) && allMaps.length > 0 ? allMaps : universeState?.maps) || [];
    const scenarios = universeState?.scenarios || [];
    const character = folio?.characterData;
    const storyCards = universeState?.creativeState?.storyCards || [];
    const customItems = (universeState as any)?.customItems || [];

    let customAssetsCount = 0;
    try {
      customAssetsCount = JSON.parse(localStorage.getItem('tangent_vtt_custom_assets') || '[]').length;
    } catch {}

    const rosterCount = folio?.personaRoster?.length || (character?.name ? 1 : 0);
    const mcmPersonasCount = (dbData?.modular_characters || []).length;
    const adePersonasCount = (elementsCatalog || []).filter((e: any) => normalizeElementType(e.type) === 'Persona').length;
    const adeItemsCount = (elementsCatalog || []).filter((e: any) => normalizeElementType(e.type) === 'Property').length;
    const adeFactionsCount = (elementsCatalog || []).filter((e: any) => normalizeElementType(e.type) === 'Faction').length;
    const adeLoreCount = (elementsCatalog || []).filter((e: any) =>
      ['Clue', 'Handout', 'Setting', 'World', 'Universe', 'Philosophy', 'Species', 'Metaphysics', 'Lore', 'Document', 'Location', 'Quest'].includes(
        normalizeElementType(e.type)
      )
    ).length;

    const scenarioEncountersCount = scenarios.reduce((acc: number, s: any) => acc + (s.encounters?.length || 0), 0);
    const bestiaryCount = dbData?.bestiary?.length || dbData?.species?.length || DEFAULT_SPECIES.length;
    const factionsCount = (dbData?.factions?.length || DEFAULT_FACTIONS.length) + adeFactionsCount;
    const armoryCount = (dbData?.weaponry?.length || DEFAULT_WEAPONRY.length) +
      (dbData?.armoring?.length || DEFAULT_ARMORING.length) +
      (dbData?.gear?.length || 0) +
      customItems.length +
      adeItemsCount;

    return {
      scenes: maps.length,
      story: scenarios.length + (storyCards.length > 0 ? 1 : 0),
      personae: rosterCount + mcmPersonasCount + adePersonasCount,
      encounters: scenarioEncountersCount + bestiaryCount + mcmPersonasCount,
      factions: factionsCount,
      lore: (storyCards.length || 0) + (universeState?.lore?.length || 0) + adeLoreCount,
      armory: armoryCount,
      assets: customAssetsCount,
      modifiers: (universeState?.galleryModifiers || []).length
    };
  }, [universeState, folio, dbData, elementsCatalog]);

  return (
    <div className="w-full h-full flex bg-[#0c1017] text-slate-200 overflow-hidden font-sans select-none">
      {/* 48px Vertical Icon Rail */}
      <ModuleCatalogRail categoryCounts={categoryCounts} />

      {/* Outliner Column: Search, Tag Filters & Hierarchy Tree */}
      <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
        {/* Search & Tag Filtering Bar */}
        <CatalogSearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeFilterTag={activeFilterTag}
          onSelectFilterTag={setActiveFilterTag}
        />

        {/* Dynamic Outliner Tree */}
        <CatalogOutliner
          searchQuery={searchQuery}
          activeFilterTag={activeFilterTag}
          {...(onSelectMap !== undefined ? { onSelectMap } : {})}
          isArchitectRole={isArchitectRole}
        />
      </div>
    </div>
  );
};

export default ModuleCatalogPanel;

