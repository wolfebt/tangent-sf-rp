import React from 'react';
import { Plus, Award, Users, ShieldAlert, Sparkles, Coins, Wrench } from 'lucide-react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioInventory } from '../../../context/folio/FolioInventoryContext';
import { useStory } from '../../../context/CampaignContext';
import { AudioService } from '../../../services/audioService';
import { showToast } from '../../../context/ToastContext';

/**
 * DBM Transfer Bar component embedded directly inside Asset Studio.
 */
export const StudioTransferBar = ({ item, categoryKey }) => {
  const { activeCharacter, characterData } = useFolioIdentity() || {};
  const activeHeroName = activeCharacter?.name || characterData?.['char-name'] || 'Operator';
  const { addItemToInventory, addAbility } = useFolioInventory() || {};
  const story = useStory() || {};
  const { universeState, updateScenario, activeScenarioId } = story;

  const [transferStatus, setTransferStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  if (!item || !item.name) return null;
  const heroName = activeHeroName || activeCharacter?.name || 'Active Hero';

  const handleEquipToHero = () => {
    if (!activeCharacter && !addItemToInventory) {
      showToast({
        type: 'warn',
        title: 'No Active Hero',
        text: 'No active character loaded in Persona Folio. Please open Folio to create or select a character.'
      });
      return;
    }

    const cat = (categoryKey || item.category || '').toLowerCase();
    const isPowerOrAbility = ['psionics', 'psionic', 'cybernetics', 'augmentations', 'invocations', 'special_abilities', 'features', 'awakened'].includes(cat);

    if (isPowerOrAbility && addAbility) {
      addAbility({
        id: `power_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name: item.name,
        type: cat,
        metaLevel: item.metaLevel || item.level || item.ml || 1,
        apCost: item.apCost || item.ap || 2,
        damage: item.damage || '',
        description: item.description || '',
        cpCost: parseInt(item.cpCost || item.cp || item.cost_cp || item.costs?.cp || item.costs?.bp || 5, 10),
        ...item
      });
      setStatusMessage(`Equipped to ${heroName}!`);
    } else if (addItemToInventory) {
      addItemToInventory({
        id: `item_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name: item.name,
        category: cat || 'gear',
        damage: item.damage || '',
        score: item.score || item.attack || '',
        armor: item.armor || item.resistance || 0,
        resistance: item.resistance || item.armor || '',
        weight: item.weight || item.wt || 1,
        techLevel: item.techLevel || item.tl || 1,
        cpCost: parseInt(item.cpCost || item.cp || item.cost_cp || item.costs?.cp || item.costs?.bp || 0, 10),
        notes: item.description || item.notes || '',
        ...item
      });
      setStatusMessage(`Equipped to ${heroName}!`);
    }

    AudioService.playTerminalBeep(1200, 0.05);
    setTransferStatus('hero_success');
    setTimeout(() => {
      setTransferStatus(null);
      setStatusMessage('');
    }, 3000);
  };

  const handleAddToScenarioLoot = () => {
    const scenarios = universeState?.scenarios || [];
    const targetScenario = (activeScenarioId && scenarios.find(s => s.id === activeScenarioId)) || scenarios[0];

    if (!targetScenario) {
      showToast({
        type: 'warn',
        title: 'No Active Scenario',
        text: 'No active story scenario found in ADE Studio. Please create or open a story scenario first.'
      });
      return;
    }

    const cat = categoryKey || item.category || 'Gear';
    const existingContent = targetScenario.content || '';
    const itemCost = item.costs?.credits || item.cost || item.cp || '';
    const itemEntry = `<li><strong>${item.name}</strong> (${cat}${item.damage ? ` • Damage: ${item.damage}` : ''}${item.armor ? ` • Armor: ${item.armor}` : ''}${itemCost ? ` • Cost: ${itemCost}` : ''})</li>`;
    
    let updatedContent = existingContent;
    if (existingContent.includes('<h3>Rewards</h3>') || existingContent.includes('<h3>Scenario Rewards</h3>')) {
      updatedContent = existingContent.replace(/(<h3>(?:Scenario )?Rewards<\/h3>\s*<ul>?)/i, `$1\n${itemEntry}`);
    } else {
      updatedContent = `${existingContent}\n<h3>Scenario Rewards & Loot Cache</h3>\n<ul>\n${itemEntry}\n</ul>`;
    }

    if (updateScenario && targetScenario.id) {
      updateScenario(targetScenario.id, {
        content: updatedContent,
        updatedAt: new Date().toISOString()
      });
      AudioService.playTerminalBeep(1300, 0.05);
      setTransferStatus('scenario_success');
      setStatusMessage(`Added to ${targetScenario.title || 'Scenario'} Loot!`);
      setTimeout(() => {
        setTransferStatus(null);
        setStatusMessage('');
      }, 3000);
    }
  };

  const handleExport3dBrief = () => {
    const brief = build3dForgeBrief({
      sourceSystem: 'OmniCortex',
      categoryKey: categoryKey || item.category || 'props',
      record: item
    });
    const res = download3dForgeBrief(brief);
    if (res.ok) {
      AudioService.playTerminalBeep(1380, 0.05);
      setTransferStatus('forge3d_success');
      setStatusMessage(`Exported ${res.filename}`);
      showToast?.({
        type: 'success',
        title: '3D Forge Brief Exported',
        text: `Saved ${res.filename}. Drop into C:\\3D_Unity_Inbox\\Briefs\\ for Blender 5.3 / Unity.`
      });
      setTimeout(() => {
        setTransferStatus(null);
        setStatusMessage('');
      }, 3000);
    }
  };

  return (
    <div className="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 rounded-xl px-2 py-1">
      <button
        type="button"
        onClick={handleEquipToHero}
        className="px-2.5 py-1 bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 rounded text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
        title={`Equip directly to ${heroName} in Persona Folio`}
      >
        <Sparkles size={11} className="text-cyan-400" />
        <span>Equip to {heroName}</span>
      </button>

      <button
        type="button"
        onClick={handleAddToScenarioLoot}
        className="px-2.5 py-1 bg-amber-950/80 hover:bg-amber-900 border border-amber-500/40 text-amber-300 rounded text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
        title="Add to active ADE Story Foundry scenario loot cache"
      >
        <Coins size={11} className="text-amber-400" />
        <span className="hidden sm:inline">Scenario Loot</span>
      </button>

      <button
        type="button"
        onClick={handleExport3dBrief}
        className="px-2.5 py-1 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 rounded text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
        title="Download tangent-3d-bridge-v1 brief (.3d-brief.json) for Blender 5.3 / FreeCAD / Unity"
      >
        <Wrench size={11} className="text-emerald-400" />
        <span className="hidden sm:inline">3D Forge</span>
      </button>

      {statusMessage && (
        <span className="text-[10px] font-mono text-emerald-400 font-bold ml-1 animate-fade-in">
          ✓ {statusMessage}
        </span>
      )}
    </div>
  );
};

export default StudioTransferBar;
