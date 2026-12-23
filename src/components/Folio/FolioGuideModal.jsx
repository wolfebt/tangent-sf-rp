import React, { useState } from 'react';
import { BookOpen, ExternalLink, Sparkles, Users } from 'lucide-react';
import { AudioService } from '../../services/audioService';

const SECTIONS = [
  { id: 'overview', label: '📋 Overview & Quickstart', icon: '📋' },
  { id: 'creator', label: '🧙 Guided Creator Wizard', icon: '🧙' },
  { id: 'cp', label: '💎 150 CP Economy & Legality', icon: '💎' },
  { id: 'identity', label: '🪪 Identity & Species', icon: '🪪' },
  { id: 'core-stats', label: '📊 Core Stats & Vitals', icon: '📊' },
  { id: 'skills', label: '🎯 Skills & Specializations', icon: '🎯' },
  { id: 'abilities', label: '⚡ Abilities, Powers & Flaws', icon: '⚡' },
  { id: 'combat-gear', label: '⚔️ Combat & Loadout', icon: '⚔️' },
  { id: 'narrative', label: '📝 31-Field Narrative & AI', icon: '📝' },
  { id: 'media', label: '📷 Visuals & Token Studio', icon: '📷' },
  { id: 'other', label: '🗂️ Property & Logistics', icon: '🗂️' },
  { id: 'roster', label: '📇 Roster, Cloud & Sharing', icon: '📇' },
  { id: 'print', label: '🖨️ Printable Folio Export', icon: '🖨️' },
];

const CONTENT = {
  overview: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Persona Folio</strong> is the official digital persona folio manager for Tangent Science Fantasy Roleplay. 
        It integrates biological lineage accounting, point-buy economy calculation, live derived vitals, combat loadout tracking, and an extensive 31-field narrative story writer.
      </p>
      <div className="bg-slate-800/60 border border-cyan-500/30 rounded-xl p-4 space-y-2">
        <h4 className="text-cyan-400 font-bold uppercase text-xs font-mono tracking-wider">Quick Start Workflow</h4>
        <ol className="list-decimal pl-4 space-y-1.5 text-xs text-slate-300">
          <li><strong>Sign in with Google:</strong> Enables instant Firestore cloud synchronization and cross-device roster access.</li>
          <li><strong>Launch Guided Creator:</strong> Click <strong className="text-amber-300">🧙 Guided Creator</strong> for an 8-step persona generation wizard, or edit tabs manually.</li>
          <li><strong>Tune CP Budget:</strong> Spend your <strong className="text-cyan-300">150 Creation Points (CP)</strong> across Core Attributes, Skills, and Abilities.</li>
          <li><strong>Equip Combat Gear:</strong> Add weaponry, kinetic/energy armor suits, and inventory gear.</li>
          <li><strong>Flesh out Backstory:</strong> Use the 31-field Narrative editor with <strong className="text-purple-300">🤖 Bastion AI</strong> to draft deep lore.</li>
          <li><strong>Save &amp; Share:</strong> Use <strong className="text-emerald-300">File → Save to Cloud</strong>, or toggle Public Sharing to distribute your persona URL.</li>
        </ol>
      </div>
      <div className="bg-amber-950/40 border border-amber-500/40 rounded-xl p-4 space-y-1">
        <h4 className="text-amber-400 font-bold uppercase text-xs font-mono tracking-wider flex items-center gap-1.5">
          ⚠️ CP Legality Enforcement
        </h4>
        <p className="text-xs text-slate-300">
          All persona build choices draw from your <strong className="text-cyan-300 font-mono">150 CP Budget</strong>. 
          Exceeding budget triggers a pulsating red <span className="text-red-400 font-bold font-mono">ILLEGAL BUILD</span> alert. Click the CP meter to inspect line-item costs.
        </p>
      </div>
    </div>
  ),

  creator: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Guided Creator Wizard</strong> provides a streamlined, step-by-step onboarding process to create balanced personas in minutes:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {[
          { step: '1. Concept & Identity', desc: 'Persona name, general archetype concept, personality style, and motivation.' },
          { step: '2. Species', desc: 'Select biological species. Automatically applies inherent attribute modifiers and species traits.' },
          { step: '3. Origin & Faction', desc: 'Choose your background origin and faction affiliation, granting thematic starting skills and traits.' },
          { step: '4. Occupation', desc: 'Select your persona career and training package (Commando, Hacker, Psion, Medic, Smuggler, etc.).' },
          { step: '5. Core Stats', desc: 'Distribute points across STR, AGI, STA, INT, WIS, CHA with real-time CP budget deduction.' },
          { step: '6. Setting Tiers', desc: 'Set campaign Tech Level (TL 0–5) and Meta Level (ML 0–5) baselines for gear and metaphysics.' },
          { step: '7. Traits & Features', desc: 'Allocate background traits, general features, and optional hindrances for CP rebates.' },
          { step: '8. Skills', desc: 'Allocate background skill packages and point-buy proficiencies.' },
          { step: '9. Property', desc: 'Equip starting weaponry, armoring, gear, mecha, and assets.' },
          { step: '10. Review', desc: 'Inspect the full persona folio preview and commit directly to your active roster.' },
        ].map(s => (
          <div key={s.step} className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
            <div className="font-bold text-amber-300 font-mono uppercase mb-1">{s.step}</div>
            <p className="text-slate-400 text-[11px]">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  ),

  cp: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        <strong className="text-cyan-300 font-mono">Creation Points (CP)</strong> and <strong className="text-emerald-400 font-mono">Award Points (AP)</strong> form the unified mathematical currency for persona balance and organic progression in Tangent SFF RP.
      </p>

      {/* Starting Budget vs AP */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="bg-slate-800/60 border border-cyan-500/30 rounded-xl p-3.5 space-y-1.5">
          <div className="font-bold text-cyan-300 font-mono uppercase">1. Persona Creation (150 CP)</div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            All personas start with 150 Creation Points to purchase Attributes (5 CP), Skills (1 CP), Features (3 CP), and Vitals (1 CP per 5). Flaws provide CP refunds.
          </p>
        </div>

        <div className="bg-slate-800/60 border border-emerald-500/30 rounded-xl p-3.5 space-y-1.5">
          <div className="font-bold text-emerald-300 font-mono uppercase">2. Campaign Awards (1 AP = 1 CP)</div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            Operators earn Award Points (AP) during campaign play. AP expands the total budget permanently and is spent 1-for-1 like CP during downtime.
          </p>
        </div>
      </div>

      {/* The Increment Rule */}
      <div className="bg-amber-950/40 border border-amber-500/50 rounded-xl p-4 space-y-1.5">
        <h4 className="text-amber-300 font-bold uppercase text-xs font-mono tracking-wider flex items-center gap-1.5">
          <span>⚠️</span> The Increment Rule (CRITICAL CANON RULE)
        </h4>
        <p className="text-xs text-slate-300 leading-relaxed">
          Abilities, skills, or other traits may <strong className="text-amber-200">ONLY HAVE A 1 POINT INCREMENT OF ANY SCORE PER EXPERIENCE AWARD EVENT</strong>. 
          A player cannot dump 10 AP into a single skill all at once. Growth requires balanced training and reflection across downtime.
        </p>
      </div>

      {/* Award Types Table */}
      <div className="bg-slate-800/60 border border-cyan-500/20 rounded-xl p-4 space-y-2">
        <h4 className="text-cyan-400 font-bold uppercase text-xs font-mono tracking-wider">Experience Award Categories</h4>
        <div className="space-y-2 text-xs">
          {[
            { item: 'Chapter Completion', award: '5 to 10 AP', desc: 'Awarded at major story milestones and narrative downtime.' },
            { item: 'Overcoming Goal / Villain / Plot', award: '1 to 3 AP', desc: 'Overcoming significant obstacles or defeating powerful nemeses.' },
            { item: 'Focused on Game / Tactical Play', award: '0 to 2 AP', desc: 'Engaging with game mechanics, combat strategy, and team tactics.' },
            { item: 'Roleplaying in Persona', award: '0 to 2 AP', desc: 'Embodying personality, backstory development, and deep roleplay.' },
            { item: 'Standard Session Pacing', award: '1 to 3 AP', desc: 'Typical award per game session based on pacing/achievements.' },
            { item: 'Epic Actions & Stumping Architect', award: '1 to 5 AP', desc: 'Ad hoc Architect award for unexpected genius turning the tide of battle.' },
            { item: 'Award Points (AP) Debt (Revivification)', award: '-5 AP Debt', desc: 'Trauma debt from dying, paid off 1-for-1 from future AP awards.' },
          ].map(e => (
            <div key={e.item} className="flex justify-between items-center py-1 border-b border-slate-700/50">
              <div>
                <span className="font-bold text-slate-200 block">{e.item}</span>
                <span className="text-[10px] text-slate-400">{e.desc}</span>
              </div>
              <span className="text-emerald-400 font-mono font-bold shrink-0 ml-3">{e.award}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  identity: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Identity</strong> tab defines your persona's biological traits, lineage, and physical profile.
      </p>
      <div className="space-y-2.5">
        {[
          { label: 'Persona Name & Alias', desc: 'Persona handle and full name displayed across the system header and roster.' },
          { label: 'Species & Lineage', desc: 'Select from canon species (Human, Synthetic, Kitin, Saurian, Eldritch, etc.). Automatically imports trait modifiers.' },
          { label: 'Origin & Faction', desc: 'Your persona\'s cultural background, allegiance, and starting mechanical perks.' },
          { label: 'Augmentations & Cyberware', desc: 'Installed neural links, subdermal armor plates, and cybernetic limbs with tier accounting.' },
          { label: 'Physical Profile', desc: 'Age, gender, height, weight, body style, and portrait artwork URL/upload.' },
        ].map(f => (
          <div key={f.label} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3 flex gap-3 items-start">
            <div className="min-w-[140px] text-amber-300 font-bold text-xs uppercase font-mono">{f.label}</div>
            <div className="text-slate-300 text-xs">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  ),

  'core-stats': (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        <strong className="text-cyan-300 font-mono">Core Attributes</strong> represent a persona's natural talents and modify all linked skill checks. Attribute scores cost <strong className="text-amber-300 font-mono">5 CP per +1 point</strong> (0 human average baseline, maximum +4 during creation before species/aug modifiers; upper tier is 5 + species modifier for paragons). Personas completely lacking an attribute can take the <strong className="text-red-400 font-mono">Non-Attribute Flaw (-25 CP)</strong>, automatically failing all checks for that stat.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {[
          { stat: 'STR (Strength)', check: 'Might Check', desc: 'Lifting/carrying capacity, breaking objects (doors, locks, weapons), melee weapon damage, grappling, and shoving.' },
          { stat: 'AGI (Agility)', check: 'Reflex Check', desc: 'Dodging attacks, acrobatics (jumping, climbing, tumbling), ranged accuracy, readying weapons, and initiative.' },
          { stat: 'STA (Stamina)', check: 'Fortitude Check', desc: 'Enduring physical hardship (hunger, thirst, sleep, extreme weather), toxic/disease resistance, base Toughness, and Health buffer.' },
          { stat: 'INT (Intellect)', check: 'Reason Check', desc: 'Problem-solving, deductive logic, decoding ciphers and alien languages, comprehending dense technical manuals and scientific theories.' },
          { stat: 'WIS (Wisdom)', check: 'Willpower Check', desc: 'Sensing deception (detecting lies/hidden agendas), mental fortitude against terror/fear, breaking psionic mind control, and maintaining focus under pressure.' },
          { stat: 'CHA (Charisma)', check: 'Etiquette Check', desc: 'Persuasion, leadership and inspiring morale, complex negotiation, bartering, formal receptions, and peaceful dispute resolution.' },
        ].map(s => (
          <div key={s.stat} className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3 space-y-1">
            <div className="flex justify-between items-center">
              <span className="font-bold text-cyan-300 font-mono">{s.stat}</span>
              <span className="text-[10px] text-amber-300 font-mono font-bold bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700">{s.check}</span>
            </div>
            <p className="text-slate-400 text-[11px]">{s.desc}</p>
          </div>
        ))}
      </div>
      <div className="bg-slate-800/70 border border-cyan-500/30 rounded-xl p-4 space-y-2">
        <h4 className="text-cyan-300 font-bold uppercase text-xs font-mono tracking-wider">
          🎲 Attribute Checks &amp; Saving Throws Mechanics
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 space-y-1">
            <div className="font-bold text-amber-300 font-mono text-[11px]">Base Check Formula &amp; Upgrades</div>
            <div className="text-slate-300 text-[11px]">
              <code className="text-cyan-300 font-mono">Base Score = 2 + (Attribute Score × 2)</code>
            </div>
            <div className="text-slate-400 text-[10px]">
              Directly upgrading an Attribute Check costs <strong className="text-amber-300 font-mono">1 CP per +1 point</strong> without needing to raise the base attribute.
            </div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 space-y-1">
            <div className="font-bold text-emerald-300 font-mono text-[11px]">General Checks vs Saving Throws</div>
            <div className="text-slate-300 text-[11px]">
              Roll is <code className="text-amber-300 font-mono">2d10 + Base Score + Modifiers</code>.
            </div>
            <div className="text-slate-400 text-[10px]">
              Used for un-skilled fallback tasks (General Checks) and resisting hazards/invocations/poisons (Saving Throws).
            </div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 space-y-1">
            <div className="font-bold text-purple-300 font-mono text-[11px]">Targeted vs Opposed Challenges</div>
            <div className="text-slate-400 text-[10px]">
              <strong>Targeted:</strong> Beat the Architect's Challenge Rating (CR).<br/>
              <strong>Opposed:</strong> Direct roll contest between personas (e.g. arm wrestling, battle of wills, social debate). Highest total wins.
            </div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 space-y-1">
            <div className="font-bold text-teal-300 font-mono text-[11px]">Skill Synergy</div>
            <div className="text-slate-400 text-[10px]">
              Logically connected skills aid saves (e.g., Medicine aids Fortitude vs disease, Athletics aids Reflex vs hazards, Perception aids Willpower vs illusions, Language aids Reason vs ancient scripts).
            </div>
          </div>
        </div>
      </div>
      <div className="bg-slate-800/70 border border-cyan-500/30 rounded-xl p-4 space-y-2">
        <div className="flex justify-between items-center">
          <h4 className="text-cyan-400 font-bold uppercase text-xs font-mono tracking-wider">Perception Sub-Ability &amp; Detection Types</h4>
          <span className="text-[10px] font-mono text-cyan-300">Base = Intellect + Wisdom</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="font-bold text-cyan-300">Alertness (Default)</div>
            <div className="text-slate-400 font-mono text-[10px]">Base + Alertness</div>
            <div className="text-[9.5px] text-slate-500">Traps, ambushes, hazards</div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="font-bold text-amber-300">Meta (Attune)</div>
            <div className="text-slate-400 font-mono text-[10px]">Base + Attune</div>
            <div className="text-[9.5px] text-slate-500">Magic/psionic auras</div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="font-bold text-emerald-300">Social (Insight)</div>
            <div className="text-slate-400 font-mono text-[10px]">Base + Insight</div>
            <div className="text-[9.5px] text-slate-500">Social cues &amp; lies</div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="font-bold text-blue-300">Technical (Tech)</div>
            <div className="text-slate-400 font-mono text-[10px]">Base + Technology</div>
            <div className="text-[9.5px] text-slate-500">Hardware &amp; sensor scans</div>
          </div>
        </div>
      </div>
      <div className="bg-slate-800/70 border border-emerald-500/30 rounded-xl p-4 space-y-2">
        <h4 className="text-emerald-400 font-bold uppercase text-xs font-mono tracking-wider">Derived Vitals Formulas</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="font-bold text-emerald-300">Health Pool</div>
            <div className="text-slate-400 font-mono text-[10px]">30 + Purchased (No HP)</div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="font-bold text-cyan-300">Vitality Pool</div>
            <div className="text-slate-400 font-mono text-[10px]">30 + Purchased (Buffer)</div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="font-bold text-amber-300">Karma Pool</div>
            <div className="text-slate-400 font-mono text-[10px]">Base 3 • +1/rank Karmic Blessing</div>
          </div>
        </div>
        <div className="p-2.5 rounded bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 space-y-1">
          <p><strong className="text-amber-300">Karma Reset:</strong> Resets to max (Default 3) at session start; does NOT regenerate via rest. Architect may award +1 for heroic actions.</p>
          <p><strong className="text-rose-300">Negative Karma (Karmic Debt):</strong> May spend into debt up to <code className="text-rose-200 font-mono">Charisma + 1</code>; Architect triggers Disadvantage, rerolls, or enemy perks.</p>
          <p><strong className="text-fuchsia-300">Plot Points:</strong> Separate temporary resource awarded by the Architect for active narrative engagement and setback compensation.</p>
        </div>
      </div>
    </div>
  ),

  skills: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        <strong className="text-cyan-300 font-mono">Skills</strong> represent learned expertise. When rolling skill tests, your persona adds <code className="text-amber-300 font-mono">Governing Attribute + Base Skill (0–20) + 1 Specialization (0–10)</code> to the 2d10 roll.
      </p>
      <div className="space-y-2">
        {[
          { label: 'Base Skill Ranks (0–20)', desc: '1 SP / 1 CP per rank (Creation Cap: Rank 11). Untrained (0), Novice (1–5), Trained (6–10), Expert (11–15), Master (16–20).' },
          { label: 'Specialization Sub-Skills (0–10)', desc: 'Built-up sub-skills (up to Rank 10 at 1 SP / 1 CP per rank; requires Base Rank 6+) adding directly to the Base Skill. Only one specialization applies per check, unlocking Grand Master (21–25) and Pinnacle (26–30).' },
          { label: 'Category Filter', desc: 'Browse skills filtered by Physical, Mental, Social, Combat, and Metafocus groups.' },
        ].map(f => (
          <div key={f.label} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3">
            <div className="text-amber-300 font-bold text-xs uppercase font-mono mb-0.5">{f.label}</div>
            <div className="text-slate-300 text-xs">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  ),

  abilities: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Abilities</strong> tab tracks supernatural talents, psionic disciplines, species features, and mechanical hindrances:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="font-bold text-emerald-300 font-mono uppercase mb-1">⚡ Features & Talents</div>
          <p className="text-slate-400 text-[11px]">Special combat maneuvers, cybernetic perks, and species adaptations costing CP.</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="font-bold text-red-300 font-mono uppercase mb-1">💔 Flaws & Hindrances</div>
          <p className="text-slate-400 text-[11px]">Physical vulnerabilities, psychological phobias, or bounty targets granting CP rebates.</p>
        </div>
      </div>
    </div>
  ),

  'combat-gear': (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Combat & Loadout</strong> tab manages offensive armaments and protective suits:
      </p>
      <div className="space-y-2 text-xs">
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3">
          <div className="font-bold text-amber-300 font-mono uppercase mb-1">🔫 Weaponry Matrix Loadout</div>
          <p className="text-slate-400 text-[11px]">Track damage formulas (e.g. 2d10+4), Rate of Fire (Single, Burst, Full Auto), optimal range, magazine capacity, and weapon mods.</p>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3">
          <div className="font-bold text-cyan-300 font-mono uppercase mb-1">🛡️ Armor & Defense Weave</div>
          <p className="text-slate-400 text-[11px]">Logs Armor Resistance (AR) against Kinetic, Energy, Thermal, and Psionic damage types with coverage area percentages.</p>
        </div>
      </div>
    </div>
  ),

  narrative: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Narrative</strong> system provides a 31-field structured story writer organized into four distinct modules:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="font-bold text-cyan-300 font-mono uppercase mb-1">📜 1. Biography & Identity (7 fields)</div>
          <p className="text-slate-400 text-[11px]">Backstory, Origin Story, Turning Points, Physicality, Speech & Demeanor, Public Profile, Hidden Secrets.</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="font-bold text-emerald-300 font-mono uppercase mb-1">🧠 2. Psychology & Persona (7 fields)</div>
          <p className="text-slate-400 text-[11px]">Core Beliefs, Moral Boundaries, Motivations, Fears & Phobias, Quirks & Habits, Traumas, Flaws.</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="font-bold text-amber-300 font-mono uppercase mb-1">👥 3. Factions & Connections (7 fields)</div>
          <p className="text-slate-400 text-[11px]">Faction Affiliations, Key Allies, Rivals & Enemies, Mentors & Protégés, Family, Contacts, Debts.</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="font-bold text-purple-300 font-mono uppercase mb-1">🛰️ 4. Logistics & Operations (10 fields)</div>
          <p className="text-slate-400 text-[11px]">Operational Assets, Safehouses, Vehicles, Financial Standing, Mission History, Directives, Architect Secrets, Milestones, Goals, Artifacts.</p>
        </div>
      </div>
      <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-3 text-xs text-slate-300 flex items-center gap-2">
        <Sparkles size={16} className="text-purple-400 shrink-0" />
        <span>Click the <strong className="text-purple-300 font-mono">🤖 BASTION</strong> button in the narrative tab to auto-generate or refine text snippets for any of the 31 fields using AI.</span>
      </div>
    </div>
  ),

  media: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Visuals & Token Studio</strong> page provides a dedicated asset manager for persona portraits, tactical VTT tokens, full-body standees, and reference artwork.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3 bg-slate-900 border border-cyan-500/40 rounded-xl space-y-1">
          <div className="text-cyan-300 font-bold">👤 3:4 Primary Portrait</div>
          <div className="text-slate-400">Headshot and bust portrait automatically rendered in party HUDs and roster cards.</div>
        </div>
        <div className="p-3 bg-slate-900 border border-cyan-500/40 rounded-xl space-y-1">
          <div className="text-cyan-300 font-bold">🛡️ 1:1 Tactical Token</div>
          <div className="text-slate-400">Circular pog with transparent alpha for VTT maps, stage placement, and combat tracking.</div>
        </div>
        <div className="p-3 bg-slate-900 border border-cyan-500/40 rounded-xl space-y-1">
          <div className="text-cyan-300 font-bold">🧍 1:2 Full Standee</div>
          <div className="text-slate-400">Full-body outfit and armor loadout visual for scale and equipment inspection.</div>
        </div>
        <div className="p-3 bg-slate-900 border border-cyan-500/40 rounded-xl space-y-1">
          <div className="text-cyan-300 font-bold">🖼️ Reference Gallery</div>
          <div className="text-slate-400">Concept art for vehicles, cyberware schematics, companions, or faction insignia.</div>
        </div>
      </div>
    </div>
  ),

  other: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Other</strong> tab tracks starships, vehicles, properties, active bounty contracts, and campaign notes.
      </p>
    </div>
  ),

  roster: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        The <strong className="text-cyan-300 font-mono">Roster</strong> enables persona management, cross-device cloud persistence, and public persona sharing:
      </p>
      <div className="space-y-2 text-xs">
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3">
          <div className="font-bold text-cyan-300 font-mono uppercase mb-0.5">☁️ Cloud Save & Sync</div>
          <p className="text-slate-400 text-[11px]">Syncs your personas securely to your authenticated account in Google Cloud Firestore.</p>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3">
          <div className="font-bold text-emerald-300 font-mono uppercase mb-0.5">🔗 Public Read-Only Share Links</div>
          <p className="text-slate-400 text-[11px]">Toggle public sharing to generate a secure shareable link for other players and GMs to inspect or clone your persona.</p>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3">
          <div className="font-bold text-amber-300 font-mono uppercase mb-0.5">💾 JSON Export & Import</div>
          <p className="text-slate-400 text-[11px]">Download standalone persona JSON backup files or import third-party persona folios.</p>
        </div>
      </div>
    </div>
  ),

  print: (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      <p>
        Click <strong className="text-cyan-300 font-mono">🖨️ Print Folio</strong> in the Folio header to render a clean, high-resolution physical tabletop persona folio formatted for standard letter/A4 paper and PDF printing.
      </p>
    </div>
  ),
};

export const FolioGuideModal = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState('overview');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 pt-8 sm:pt-12 md:pt-14 pb-12 overflow-y-auto select-none font-sans animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-[#0d1117] border border-cyan-500/50 rounded-2xl shadow-2xl shadow-black/80 w-[96vw] max-w-7xl max-h-[96vh] sm:max-h-[96dvh] flex flex-col font-sans overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-4 bg-slate-950/90 border-b border-cyan-900/60 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/50 flex items-center justify-center text-cyan-400">
              <Users size={18} />
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
                PERSONA FOLIO
              </div>
              <div className="text-sm font-bold text-white uppercase font-mono">
                Persona Folio User Guide &amp; Rules
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1200, 0.03);
                window.dispatchEvent(new CustomEvent('open-user-guide', { detail: { tab: 'folio' } }));
                onClose();
              }}
              className="px-3 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 rounded-lg text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5"
              title="Open in Comprehensive Master Guide"
            >
              <span>Full System Guide</span>
              <ExternalLink size={12} />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 px-3 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg text-xs font-mono font-bold uppercase transition-colors border border-slate-700"
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* 2-Pane Content */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {/* Left Sidebar */}
          <div className="w-56 sm:w-64 bg-[#090d16] border-r border-slate-800 flex flex-col shrink-0">
            <nav className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
              {SECTIONS.map(s => (
                <button
                  key={s.id}
                  onClick={() => {
                    AudioService.playTerminalBeep(1100, 0.02);
                    setActiveSection(s.id);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wide transition-all ${
                    activeSection === s.id
                      ? 'bg-cyan-950/90 text-cyan-300 border border-cyan-500/50 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Right Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0e17]">
            <div className="p-4 border-b border-slate-800/80 bg-slate-950/40">
              <h2 className="text-base font-bold text-white uppercase font-mono tracking-wider">
                {SECTIONS.find(s => s.id === activeSection)?.label}
              </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              {CONTENT[activeSection]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FolioGuideModal;
