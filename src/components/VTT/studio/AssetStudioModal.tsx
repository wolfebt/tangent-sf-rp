/**
 * @file AssetStudioModal.tsx
 * @description Master in-situ asset editor & property forge for customizing AssetUnits.
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Sliders, 
  X, 
  Check, 
  Palette, 
  Shield, 
  Lightbulb, 
  Layers, 
  Tag,
  Zap,
  Code2
} from 'lucide-react';
import type { 
  AssetUnit 
} from '../../../schemas/assetUnitSchema';
import { QuickJSSandbox } from '../../../engine/scripting/QuickJSSandbox';
import { uploadAdeImageAsset } from '../../../services/adeMediaStorageService';
import { auth } from '../../../firebase';
import { showToast } from '../../../context/ToastContext';
import { AssetGeometryTab } from './tabs/AssetGeometryTab';
import { AssetShaderStatesTab } from './tabs/AssetShaderStatesTab';
import { AssetLightingTab } from './tabs/AssetLightingTab';
import { AssetVehicleSocketsTab } from './tabs/AssetVehicleSocketsTab';
import { AssetScriptingTab } from './tabs/AssetScriptingTab';

export interface AssetStudioModalProps {
  isOpen: boolean;
  asset: AssetUnit;
  onClose: () => void;
  onSaveAsset: (updated: AssetUnit) => void;
}

type StudioTab = 'general' | 'visuals' | 'collision' | 'lighting' | 'mechanics' | 'triggers' | 'script';

export const AssetStudioModal: React.FC<AssetStudioModalProps> = ({
  isOpen,
  asset,
  onClose,
  onSaveAsset
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('general');
  const [visualsSubTab, setVisualsSubTab] = useState<'canvas' | 'shader'>('canvas');
  const [form, setForm] = useState<AssetUnit>(() => JSON.parse(JSON.stringify(asset)));
  const fileInputRef = useRef<HTMLInputElement>(null);

  // QuickJS Sandbox Execution State for In-Situ Macro Script Testing
  const [sandboxOutput, setSandboxOutput] = useState<{
    result?: any;
    actions?: any[];
    error?: string;
    timeMs?: number;
    flags?: any;
  } | null>(null);
  const [isRunningScript, setIsRunningScript] = useState(false);

  useEffect(() => {
    if (isOpen && asset) {
      setForm(JSON.parse(JSON.stringify(asset)));
      setSandboxOutput(null);
    }
  }, [isOpen, asset]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleTestScript = async () => {
    setIsRunningScript(true);
    setSandboxOutput(null);
    try {
      const sandbox = new QuickJSSandbox();
      const code = form.vtt_properties.script?.sourceCode || '';
      const testFlags: Record<string, any> = { alarm_level: 0, power_grid: true, door_sealed: false };
      const start = performance.now();
      const exec = await sandbox.executeWithActions(code, {
        storyFlags: testFlags,
        operative: { id: 'op_test_lead', name: 'Agent Jax', hp: 45, maxHp: 50 },
        targetAsset: { id: form.unit_id, name: form.name }
      });
      const elapsed = exec.executionTimeMs ?? performance.now() - start;
      setSandboxOutput({
        result: exec.result !== undefined ? exec.result : '(Script executed cleanly with return code 0)',
        actions: Array.isArray(exec.actions) ? exec.actions : [],
        timeMs: Number(elapsed.toFixed(2)),
        flags: testFlags
      });
    } catch (err: any) {
      setSandboxOutput({
        error: err.message || String(err),
        timeMs: 0
      });
    } finally {
      setIsRunningScript(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const res = await uploadAdeImageAsset(file, {
        userId: auth?.currentUser?.uid,
        assetCategory: form.category === 'token' || form.category === 'creature' ? 'tokens' : 'maps',
        fileName: file.name
      });
      if (res?.url) {
        setForm(prev => ({
          ...prev,
          visuals: {
            ...prev.visuals,
            baseTexture: res.url,
            thumbnail: res.url
          }
        }));
      }
      if (res?.warning) {
        showToast({ type: 'warn', title: 'Large Offline Texture', text: res.warning });
      }
    } catch (err: any) {
      showToast({ type: 'error', title: 'Texture Upload Failed', text: err?.message || 'Unable to process uploaded image.' });
    }
  };

  const handleSave = () => {
    onSaveAsset(form);
    onClose();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[250] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Property Forge — ${form.name}`}
        className="bg-slate-900 border-2 border-cyan-400/80 rounded-lg shadow-[0_0_40px_rgba(6,182,212,0.3)] w-full max-w-4xl flex flex-col h-[86vh] max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-cyan-900/40">
          <div className="flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-mono font-semibold text-slate-100 uppercase tracking-wider">
              Property Forge — {form.name}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-200 p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-1 px-4 py-2 bg-slate-950/60 border-b border-slate-800 font-mono text-xs overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('general')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition-colors shrink-0 ${
              activeTab === 'general' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>General & Tags</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('visuals')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition-colors shrink-0 ${
              activeTab === 'visuals' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Visuals & Shaders</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('collision')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition-colors shrink-0 ${
              activeTab === 'collision' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Collisions & LoS</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('lighting')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition-colors shrink-0 ${
              activeTab === 'lighting' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Dynamic Lighting</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('mechanics')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition-colors shrink-0 ${
              activeTab === 'mechanics' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Tactical Properties</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('triggers')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition-colors shrink-0 ${
              activeTab === 'triggers' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Triggers & Traps</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('script')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition-colors shrink-0 ${
              activeTab === 'script' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Script & Sandbox</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar font-mono text-xs space-y-4">
          {(activeTab === 'general' || activeTab === 'collision') && (
            <AssetGeometryTab activeTab={activeTab} form={form} setForm={setForm} />
          )}
          {activeTab === 'visuals' && (
            <AssetShaderStatesTab
              activeTab={activeTab}
              form={form}
              setForm={setForm}
              visualsSubTab={visualsSubTab}
              setVisualsSubTab={setVisualsSubTab}
              fileInputRef={fileInputRef}
              handleFileUpload={handleFileUpload}
              onSaveAsset={onSaveAsset}
            />
          )}
          {activeTab === 'lighting' && (
            <AssetLightingTab activeTab={activeTab} form={form} setForm={setForm} />
          )}
          {activeTab === 'mechanics' && (
            <AssetVehicleSocketsTab activeTab={activeTab} form={form} setForm={setForm} />
          )}
          {(activeTab === 'triggers' || activeTab === 'script') && (
            <AssetScriptingTab
              activeTab={activeTab}
              form={form}
              setForm={setForm}
              sandboxOutput={sandboxOutput}
              isRunningScript={isRunningScript}
              handleTestScript={handleTestScript}
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-2 px-4 py-3 bg-slate-950 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded text-xs font-mono text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex items-center space-x-1 px-4 py-1.5 rounded text-xs font-mono font-medium bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm shadow-cyan-900/50 transition-colors"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetStudioModal;
