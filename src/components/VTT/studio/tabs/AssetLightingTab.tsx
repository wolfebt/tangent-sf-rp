import React from 'react';
import type { AssetUnit } from '../../../../schemas/assetUnitSchema';
import { LightEmitterPlacer } from '../LightEmitterPlacer';
import { resolveAssetTexture } from '../../../../engine/assets/assetVisualFallbacks';

export interface AssetLightingTabProps {
  activeTab: string;
  form: AssetUnit;
  setForm: React.Dispatch<React.SetStateAction<AssetUnit>>;
}

export const AssetLightingTab: React.FC<AssetLightingTabProps> = ({ activeTab, form, setForm }) => (
  <>
          {activeTab === 'lighting' && (
            <div className="max-w-md">
              <LightEmitterPlacer
                imageUrl={resolveAssetTexture(form)}
                lightingProps={form.vtt_properties.dynamicLighting || {
                  emits: false,
                  color: '#ffffff',
                  intensity: 1.0,
                  radiusBrightFt: 10,
                  radiusDimFt: 20,
                  castsShadows: true,
                  animation: 'solid'
                }}
                onChange={(lightingProps) => setForm({
                  ...form,
                  vtt_properties: { ...form.vtt_properties, dynamicLighting: lightingProps }
                })}
              />
            </div>
          )}
  </>
);
