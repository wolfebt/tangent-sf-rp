import React from 'react';
import { Shield, Sparkles, Dna, Zap } from 'lucide-react';

export const GuidedStepTechMeta = ({ draft, factionSettingLevels, pillarSettingLevels, setBastionNotice, setTierOverrideMode, speciesSettingLevels, updateDraft }) => {
    const currentTL = Math.min(5, Math.max(0, parseInt(draft.technologyLevel ?? 3, 10) || 0));
    const currentML = Math.min(5, Math.max(0, parseInt(draft.metaLevel ?? 3, 10) || 0));
    const baseTL = pillarSettingLevels.baseTechLevel ?? 3;
    const baseML = pillarSettingLevels.baseMetaLevel ?? 3;
    const speciesTL = speciesSettingLevels.tl;
    const speciesML = speciesSettingLevels.ml;
    const factionTL = factionSettingLevels.tl;
    const factionML = factionSettingLevels.ml;
    const tlDelta = (currentTL - 3) * 10;
    const mlDelta = (currentML - 3) * 10;

    const tlSources = pillarSettingLevels.tlSources || [];
    const mlSources = pillarSettingLevels.mlSources || [];
    const tlParDeltaFromBaseline = (baseTL - 3) * 10;
    const mlParDeltaFromBaseline = (baseML - 3) * 10;
    const combinedParCostFromBaseline = tlParDeltaFromBaseline + mlParDeltaFromBaseline;

    const isMatchingSpecies = speciesTL !== null && speciesML !== null && currentTL === speciesTL && currentML === speciesML;
    const isMatchingFaction = factionTL !== null && factionML !== null && currentTL === factionTL && currentML === factionML;
    const isMatchingHighest = currentTL === baseTL && currentML === baseML;
    const isAtBaseline3 = currentTL === 3 && currentML === 3;
    const hasNonBaselinePar = baseTL !== 3 || baseML !== 3;

    const setTierAxis = (axisKey, level) => {
      const nextTL = axisKey === 'technologyLevel' ? level : currentTL;
      const nextML = axisKey === 'metaLevel' ? level : currentML;
      if (nextTL === baseTL && nextML === baseML) {
        setTierOverrideMode('par');
      } else if (nextTL === 3 && nextML === 3) {
        setTierOverrideMode('baseline');
      } else {
        setTierOverrideMode('custom');
      }
      updateDraft(axisKey, level);
    };

    const setBothTiers = (targetTL, targetML, mode = 'custom', notice = null) => {
      setTierOverrideMode(mode);
      updateDraft('technologyLevel', targetTL);
      updateDraft('metaLevel', targetML);
      if (notice) setBastionNotice(notice);
    };

    const tlOptions = [
      { level: 0, label: 'TL0 - Stone Age', desc: 'Pre-metal stone tool cultures. Grants +30 CP award.', cost: -30 },
      { level: 1, label: 'TL1 - Primitive', desc: 'Pre-industrial bronze/iron & agrarian societies. Grants +20 CP award.', cost: -20 },
      { level: 2, label: 'TL2 - Industrial', desc: 'Combustion engines, steam, & early electrical grids. Grants +10 CP award.', cost: -10 },
      { level: 3, label: 'TL3 - Spacefaring (Standard)', desc: 'Interstellar baseline: grav-drives, blasters, kinetic shields. 0 CP Baseline.', cost: 0 },
      { level: 4, label: 'TL4 - Advanced', desc: 'Subspace relays, plasma lattice armor, quantum AI. Costs 10 CP.', cost: 10 },
      { level: 5, label: 'TL5 - Theoretical', desc: 'Post-scarcity matter transmuters, exotic dark-matter drives. Costs 20 CP.', cost: 20 },
    ];

    const mlOptions = [
      { level: 0, label: 'ML0 - Mundane / Null', desc: 'Null etheric presence; complete metaphysics absence. Grants +30 CP award.', cost: -30 },
      { level: 1, label: 'ML1 - Latent / Low Magic', desc: 'Subtle psychic intuition & raw metaphysical latency. Grants +20 CP award.', cost: -20 },
      { level: 2, label: 'ML2 - Practiced', desc: 'Structured ritualism, meditation, & basic channeling. Grants +10 CP award.', cost: -10 },
      { level: 3, label: 'ML3 - Standard Metaphysics', desc: 'Galactic baseline: awakened disciples, etheric shielding, psionic telemetry. 0 CP Baseline.', cost: 0 },
      { level: 4, label: 'ML4 - High Magic / Adept', desc: 'Master psionics, dimensional warping, reality shaping. Costs 10 CP.', cost: 10 },
      { level: 5, label: 'ML5 - Archon / Mythic', desc: 'Cosmic scale metaphysics, spontaneous materialization, void transcendence. Costs 20 CP.', cost: 20 },
    ];

    return (
      <div className="space-y-6 max-w-5xl mx-auto h-full flex flex-col">
        <div>
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h3 className="text-xl font-bold text-cyan-400">Setting Tiers: Technology Level &amp; Meta Level</h3>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className={`px-2 py-0.5 rounded font-bold border ${tlDelta + mlDelta > 0 ? 'bg-amber-950/60 border-amber-500/50 text-amber-300' : tlDelta + mlDelta < 0 ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-slate-900 border-slate-700 text-slate-300'}`}>
                Tier Net CP: {tlDelta + mlDelta > 0 ? `-${tlDelta + mlDelta} CP Cost` : tlDelta + mlDelta < 0 ? `+${Math.abs(tlDelta + mlDelta)} CP Awarded` : '0 CP (Baseline)'}
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            By rule, the highest individual <strong className="text-cyan-300">TL</strong> and highest individual <strong className="text-purple-300">ML</strong> across your selected pillars form your default setting par. Baseline is TL3 / ML3 (0 CP); scores below 3 award <strong className="text-emerald-400">+10 CP per level</strong> and scores above 3 cost <strong className="text-amber-400">10 CP per level</strong>.
          </p>

          {/* Highest Combined Setting Tiers & Operator Parity Choice */}
          <div className="mt-4 p-4 bg-slate-900/90 border border-cyan-500/40 rounded-xl space-y-3 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-lg">🏛️</span>
                <div>
                  <span className="font-bold text-cyan-300 uppercase tracking-wider text-xs block">
                    Highest Combined Setting Tiers Across Active Pillars
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Individually takes the highest TL ({baseTL}) and highest ML ({baseML}) from all selected pillars.
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span className="text-slate-400">Current Setting:</span>
                <span className="font-bold text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  TL{currentTL} / ML{currentML}
                </span>
              </div>
            </div>

            {/* Active Pillar Tier Breakdown */}
            {(tlSources.length > 0 || mlSources.length > 0) && (
              <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                {Array.from(new Set([...tlSources.map(s => `${s.pillar}:${s.name}`), ...mlSources.map(s => `${s.pillar}:${s.name}`)])).map((key) => {
                  const tlEntry = tlSources.find(s => `${s.pillar}:${s.name}` === key);
                  const mlEntry = mlSources.find(s => `${s.pillar}:${s.name}` === key);
                  const label = tlEntry ? `${tlEntry.pillar}: ${tlEntry.name}` : `${mlEntry.pillar}: ${mlEntry.name}`;
                  const tlVal = tlEntry?.value;
                  const mlVal = mlEntry?.value;
                  return (
                    <span key={key} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                      <span className="font-semibold text-slate-200">{label}</span>
                      {tlVal !== undefined && (
                        <span className={tlVal === baseTL ? 'text-cyan-300 font-bold' : 'text-slate-400'}>TL{tlVal}</span>
                      )}
                      {mlVal !== undefined && (
                        <span className={mlVal === baseML ? 'text-purple-300 font-bold' : 'text-slate-400'}>ML{mlVal}</span>
                      )}
                    </span>
                  );
                })}
              </div>
            )}

            {/* Upgrades / Shifts from Base TL3 / ML3 Notice with Remain at Par vs Downgrade to Baseline */}
            {hasNonBaselinePar && (
              <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-amber-400" />
                    <span>Pillar Shifts from Baseline (TL3 / ML3)</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                    {baseTL !== 3 && (
                      <span className="px-2 py-0.5 rounded bg-slate-950 border border-cyan-500/40 text-cyan-200">
                        TL: Baseline 3 → Par {baseTL} ({pillarSettingLevels.highestTLSource?.pillar || 'Pillar'}) · {tlParDeltaFromBaseline > 0 ? `-${tlParDeltaFromBaseline} CP` : `+${Math.abs(tlParDeltaFromBaseline)} CP`}
                      </span>
                    )}
                    {baseML !== 3 && (
                      <span className="px-2 py-0.5 rounded bg-slate-950 border border-purple-500/40 text-purple-200">
                        ML: Baseline 3 → Par {baseML} ({pillarSettingLevels.highestMLSource?.pillar || 'Pillar'}) · {mlParDeltaFromBaseline > 0 ? `-${mlParDeltaFromBaseline} CP` : `+${Math.abs(mlParDeltaFromBaseline)} CP`}
                      </span>
                    )}
                    <span className="text-slate-400 self-center">
                      Combined Par Delta: {combinedParCostFromBaseline > 0 ? `-${combinedParCostFromBaseline} CP` : combinedParCostFromBaseline < 0 ? `+${Math.abs(combinedParCostFromBaseline)} CP` : '0 CP'}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setBothTiers(baseTL, baseML, 'par', `Remaining at pillar par: TL${baseTL} / ML${baseML}`)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      isMatchingHighest
                        ? 'bg-cyan-600 border-cyan-400 text-white shadow'
                        : 'bg-slate-950 hover:bg-cyan-950/60 border-cyan-500/40 text-cyan-300'
                    }`}
                  >
                    Remain at Par (TL{baseTL} / ML{baseML})
                  </button>
                  <button
                    type="button"
                    onClick={() => setBothTiers(3, 3, 'baseline', 'Downgraded setting tiers to standard Baseline (TL3 / ML3 · 0 CP)')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      isAtBaseline3
                        ? 'bg-emerald-600 border-emerald-400 text-white shadow'
                        : 'bg-slate-950 hover:bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                    }`}
                  >
                    Downgrade to Baseline (TL3 / ML3)
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Species Card */}
              <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
                isMatchingSpecies
                  ? 'bg-cyan-950/60 border-cyan-400 ring-1 ring-cyan-400/40 shadow-md'
                  : 'bg-slate-950/70 border-slate-800 hover:border-cyan-600/50'
              }`}>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                      <Dna size={14} className="text-cyan-400" />
                      <span>Species Setting</span>
                    </span>
                    {isMatchingSpecies && (
                      <span className="text-[9px] bg-cyan-500 text-slate-950 font-black px-1.5 py-0.2 rounded">ACTIVE</span>
                    )}
                  </div>
                  <div className="text-xs text-slate-300 font-semibold mt-1 truncate">
                    {draft['char-species'] || 'No Species Selected'}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-1">
                    {speciesTL !== null ? `TL${speciesTL}` : 'TL3 (Def)'} • {speciesML !== null ? `ML${speciesML}` : 'ML3 (Def)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const targetTL = speciesTL ?? 3;
                    const targetML = speciesML ?? 3;
                    setBothTiers(targetTL, targetML, targetTL === baseTL && targetML === baseML ? 'par' : 'custom', `Set TL & ML from Species (${draft['char-species'] || 'Species'}): TL${targetTL} / ML${targetML}`);
                  }}
                  className="mt-2.5 w-full py-1.5 px-2 bg-cyan-900/60 hover:bg-cyan-800 text-cyan-200 border border-cyan-500/40 rounded text-[11px] font-bold transition-all cursor-pointer text-center"
                >
                  Set From Species (TL{speciesTL ?? 3} / ML{speciesML ?? 3})
                </button>
              </div>

              {/* Faction Card */}
              <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
                isMatchingFaction
                  ? 'bg-purple-950/60 border-purple-400 ring-1 ring-purple-400/40 shadow-md'
                  : 'bg-slate-950/70 border-slate-800 hover:border-purple-600/50'
              }`}>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                      <Shield size={14} className="text-purple-400" />
                      <span>Faction Setting</span>
                    </span>
                    {isMatchingFaction && (
                      <span className="text-[9px] bg-purple-500 text-slate-950 font-black px-1.5 py-0.2 rounded">ACTIVE</span>
                    )}
                  </div>
                  <div className="text-xs text-slate-300 font-semibold mt-1 truncate">
                    {draft['char-faction'] || 'No Faction Selected'}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-1">
                    {factionTL !== null ? `TL${factionTL}` : 'TL3 (Def)'} • {factionML !== null ? `ML${factionML}` : 'ML3 (Def)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const targetTL = factionTL ?? 3;
                    const targetML = factionML ?? 3;
                    setBothTiers(targetTL, targetML, targetTL === baseTL && targetML === baseML ? 'par' : 'custom', `Set TL & ML from Faction (${draft['char-faction'] || 'Faction'}): TL${targetTL} / ML${targetML}`);
                  }}
                  className="mt-2.5 w-full py-1.5 px-2 bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40 rounded text-[11px] font-bold transition-all cursor-pointer text-center"
                >
                  Set From Faction (TL{factionTL ?? 3} / ML{factionML ?? 3})
                </button>
              </div>

              {/* Highest Combined Base Card */}
              <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
                isMatchingHighest
                  ? 'bg-blue-950/60 border-blue-400 ring-1 ring-blue-400/40 shadow-md'
                  : 'bg-slate-950/70 border-slate-800 hover:border-blue-600/50'
              }`}>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                      <Zap size={14} className="text-blue-400" />
                      <span>Highest Combined Par</span>
                    </span>
                    {isMatchingHighest && (
                      <span className="text-[9px] bg-blue-500 text-slate-950 font-black px-1.5 py-0.2 rounded">ACTIVE</span>
                    )}
                  </div>
                  <div className="text-xs text-slate-300 font-semibold mt-1">
                    Combined Individual Max
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-1">
                    TL{baseTL} ({pillarSettingLevels.highestTLSource?.pillar || 'Base'}) • ML{baseML} ({pillarSettingLevels.highestMLSource?.pillar || 'Base'})
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBothTiers(baseTL, baseML, 'par', `Applied highest combined setting tiers: TL${baseTL} / ML${baseML}`)}
                  className="mt-2.5 w-full py-1.5 px-2 bg-blue-900/60 hover:bg-blue-800 text-blue-200 border border-blue-500/40 rounded text-[11px] font-bold transition-all cursor-pointer text-center"
                >
                  Remain at Par (TL{baseTL} / ML{baseML})
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          {/* Column 1: Technology Level */}
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-cyan-900/50 pb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">⚙️</span>
                <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                  Technology Level (TL 0–5)
                </h4>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                {baseTL !== 3 && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('technologyLevel', 3)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentTL === 3 ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-800'
                    }`}
                  >
                    Baseline TL3
                  </button>
                )}
                {speciesTL !== null && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('technologyLevel', speciesTL)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentTL === speciesTL ? 'bg-cyan-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-800'
                    }`}
                    title={`Set TL from Species: TL${speciesTL}`}
                  >
                    Species TL{speciesTL}
                  </button>
                )}
                {factionTL !== null && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('technologyLevel', factionTL)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentTL === factionTL ? 'bg-purple-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-purple-900/60 text-purple-300 border border-purple-800'
                    }`}
                    title={`Set TL from Faction: TL${factionTL}`}
                  >
                    Faction TL{factionTL}
                  </button>
                )}
                <span className={`text-xs font-mono font-bold ${tlDelta > 0 ? 'text-amber-400' : tlDelta < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {tlDelta > 0 ? `-${tlDelta} CP` : tlDelta < 0 ? `+${Math.abs(tlDelta)} CP` : '0 CP'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {tlOptions.map(tl => {
                const isSelected = currentTL === tl.level;
                const isBase = baseTL === tl.level;
                return (
                  <div
                    key={tl.level}
                    onClick={() => setTierAxis('technologyLevel', tl.level)}
                    className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center transition-all ${
                      isSelected
                        ? 'bg-cyan-950/50 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.25)] ring-1 ring-cyan-400/40'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-xs ${isSelected ? 'text-cyan-300' : 'text-slate-200'}`}>
                          {tl.label}
                        </span>
                        {isBase && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-900/80 text-cyan-200 border border-cyan-500/40">
                            Highest Par
                          </span>
                        )}
                        {isSelected && currentTL > baseTL && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-950/80 text-amber-300 border border-amber-500/40">
                            +{currentTL - baseTL} Upgraded
                          </span>
                        )}
                        {isSelected && currentTL === 3 && baseTL > 3 && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                            Baseline (0 CP)
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{tl.desc}</div>
                    </div>
                    <div className={`font-mono text-xs font-bold shrink-0 ml-3 ${tl.cost > 0 ? 'text-amber-400' : tl.cost < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {tl.cost > 0 ? `-${tl.cost} CP` : tl.cost < 0 ? `+${Math.abs(tl.cost)} CP` : '0 CP'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Meta Level */}
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-purple-900/50 pb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">🔮</span>
                <h4 className="font-bold text-sm uppercase tracking-wider text-purple-300">
                  Meta Level (ML 0–5)
                </h4>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                {baseML !== 3 && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('metaLevel', 3)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentML === 3 ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-800'
                    }`}
                  >
                    Baseline ML3
                  </button>
                )}
                {speciesML !== null && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('metaLevel', speciesML)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentML === speciesML ? 'bg-cyan-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-800'
                    }`}
                    title={`Set ML from Species: ML${speciesML}`}
                  >
                    Species ML{speciesML}
                  </button>
                )}
                {factionML !== null && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('metaLevel', factionML)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentML === factionML ? 'bg-purple-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-purple-900/60 text-purple-300 border border-purple-800'
                    }`}
                    title={`Set ML from Faction: ML${factionML}`}
                  >
                    Faction ML{factionML}
                  </button>
                )}
                <span className={`text-xs font-mono font-bold ${mlDelta > 0 ? 'text-amber-400' : mlDelta < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {mlDelta > 0 ? `-${mlDelta} CP` : mlDelta < 0 ? `+${Math.abs(mlDelta)} CP` : '0 CP'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {mlOptions.map(ml => {
                const isSelected = currentML === ml.level;
                const isBase = baseML === ml.level;
                return (
                  <div
                    key={ml.level}
                    onClick={() => setTierAxis('metaLevel', ml.level)}
                    className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center transition-all ${
                      isSelected
                        ? 'bg-purple-950/50 border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.25)] ring-1 ring-purple-400/40'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-xs ${isSelected ? 'text-purple-300' : 'text-slate-200'}`}>
                          {ml.label}
                        </span>
                        {isBase && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-purple-900/80 text-purple-200 border border-purple-500/40">
                            Highest Par
                          </span>
                        )}
                        {isSelected && currentML > baseML && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-950/80 text-amber-300 border border-amber-500/40">
                            +{currentML - baseML} Upgraded
                          </span>
                        )}
                        {isSelected && currentML === 3 && baseML > 3 && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                            Baseline (0 CP)
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{ml.desc}</div>
                    </div>
                    <div className={`font-mono text-xs font-bold shrink-0 ml-3 ${ml.cost > 0 ? 'text-amber-400' : ml.cost < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {ml.cost > 0 ? `-${ml.cost} CP` : ml.cost < 0 ? `+${Math.abs(ml.cost)} CP` : '0 CP'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

export default GuidedStepTechMeta;
