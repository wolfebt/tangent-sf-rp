/**
 * Semantic Rulebook Engine & RAG Index for Tangent SF RP
 * Indexes canonical core rules across all Operator and Architect rulebooks.
 */

import { getOpfsWorkerManager } from './opfsWorkerManager.ts';
import { queryOmnicortexRAG } from './omnicortexVectorRag.ts';

export const RULEBOOK_CORPUS = [
  {
    id: 'combat_resolution',
    topic: '2d10 Dual-Resolution & Critical Rolls',
    category: 'Combat & Resolution',
    source: 'docs/game_rules/operator/3.00 COMBAT.md',
    page: 27,
    keywords: ['2d10', 'dual', 'resolution', 'roll', 'check', 'critical', 'fumble', 'triumph', 'double', 'skill check', 'combat'],
    summary: 'Roll 2d10 + Skill Rank + Linked Attribute Modifier + Modifiers vs. Target Defense or Challenge Rating (CR). Defender wins all ties.',
    content: `All checks in Tangent SF RP utilize the 2d10 Dual-Resolution System.
- **Roll Formula:** 2d10 + Skill Rank + Attribute Modifier + Situational Modifiers vs. Target Defense / CR. Advantage or Disadvantage adds +1d10 keeping the highest or lowest 2 dice (3d10kh2 / 3d10kl2), cancelling 1-for-1.
- **Opposed Rolls:** Attacker's Check vs. Defender's Defense Check (2d10 + Agility + Defense Skill). Attacker wins on higher roll. DEFENDER WINS ALL TIES.
- **Unopposed Baseline:** Standard static difficulty baseline is CR 15 (Average difficulty for a typical medium target at short range, modified for target's Size, Range, and Movement).
- **Critical Triumph (Natural Double 10s / Expanded Threat 19, 18):** Adds +10 to the rolled dice value (e.g. 20 -> 30, 19 -> 29), doubles base weapon damage dice (2x), triggers a Critical Effect (+1 Karma on natural Double 10s), and routes according to lethality (lethal strikes & lethal crits hit Health directly; non-lethal stun/subdual crits hit Vitality first per LAW-06/LAW-10).
- **Critical Fumble (Natural Double 1s / Expanded Fumble 3, 4):** Replaces the rolled dice total with a flat -10 (Base Score - 10) and triggers a situational complication.
- **Margin of Success (MoS):** Exceeding the Target Defense by significant margins (+5 Superior, +10 Masterful) triggers amplified effects (e.g. automatic weapon hit accumulation, called shot direct penetration).`
  },
  {
    id: 'damage_pools',
    topic: 'Damage Classification: Vitality, Health & Synthetic Structure',
    category: 'Health & Damage',
    source: 'docs/game_rules/operator/1.00 INTRODUCTION.md & 3.00 COMBAT.md',
    page: 83,
    keywords: ['vitality', 'health', 'structure', 'synthetic', 'damage', 'lethal', 'non-lethal', 'nonlethal', 'fatigue', 'stamina', 'toughness', 'cuts', 'burns'],
    summary: 'Base 30 Vitality absorbs non-lethal wear; Base 30 Health absorbs lethal trauma (LAW-06/LAW-10); Synthetics use 60 SP. LAW-53 6-Layer Mitigation Stack.',
    content: `Tangent SF RP strictly differentiates non-lethal wear from lethal trauma (no HP):
- **🔵 Vitality Pool (Base 30 Vitality):** Physical poise, luck, and non-lethal buffer. Absorbs non-lethal stun/subdual attacks (including non-lethal crits), fatigue, toxins, Overchannel Burn (LAW-54), and 50% of Concussive damage (LAW-18, odd single point to Vitality first) before overflowing into Health at 0 Vitality. Stamina does NOT scale pool maximums; pools increase via Size, Traits, Features, or CP (1 CP = +5 pts).
- **🔴 Health Pool (Base 30 Health):** Physical trauma and lethal life force. Lethal weapon strikes, Bleed, and lethal Critical Hits bypass Vitality and strike Health directly (LAW-06 / LAW-10). Reaching 0 Health triggers the Mortality State.
- **🤖 Structure Pool (Synthetics & Mecha, Base 60 SP for Medium):** Synthetics, androids, vehicles, and mecha possess a unified Structure Pool (replacing Vitality and Health; 1 CP = +5 SP; up to 320 SP for FBC). Synthetics are IMMUNE to non-lethal damage, biological toxins, vacuum, and suffocation. Synthetic limbs possess 50% more durability threshold before being Disabled or Destroyed. Biological Mounts keep Vitality/Health (LAW-57).
- **🛡️ LAW-53 6-Layer Mitigation Stack (Floor 0 Damage):** Incoming damage resolves sequentially through: (1) Aura -> (2) Fields (max 1 Tech + 1 Meta Field stacked via Diminishing Returns; MP = 5 * Field DR * Scale) -> (3) Barrier -> (4) Armor Layers (Cross-Domain Diminishing Returns = Highest Layer DR + sum(ceil(Other Layer DR / 5)) across Bio/Cyber/Meta/Wearable minus Penetration) -> (5) Corpus -> (6) Stamina Toughness (actual STA score only, 0 floor).
- **⚡ Damage Types:** Kinetic (Blunt, Slashing, Piercing; Force ignores 1/2 DR), Energy (Fire, Cold, Sonic, Voltic, Corrosive, Disruptor), Radiation (Ra-D), and Mental/Planar (ignores physical armor).`
  },
  {
    id: 'massive_damage_death_clock',
    topic: 'The Mortality State, Bleeding Out & Stabilization',
    category: 'Health & Damage',
    source: 'docs/game_rules/operator/3.00 COMBAT.md',
    page: 255,
    keywords: ['mortality state', 'death clock', 'bleeding out', 'stability', 'stabilize', 'dying', 'incapacitated', 'stamina', 'unconscious', 'massive damage'],
    summary: 'When Health reaches 0, the operator enters the Mortality State: prone, incapacitated, bleeding out 1 Stability/turn until stabilized (CR 15 Medicine).',
    content: `Wound trauma and mortality mechanics in Tangent SF RP:
- **The Mortality State (0 Health):** When a character's Health Points reach 0, they immediately collapse:
  - **Prone & Incapacitated:** The operator falls prone and cannot take actions.
  - **Bleeding Out:** At the beginning of each of the character's turns, they suffer 1 point of Stability Damage.
  - **Stability Threshold:** A character possesses Stability Points equal to Stamina (STA) Score + 5.
  - **Death:** If Stability Points are reduced to 0, the character is permanently dead.
- **Stabilization & Recovery:** The character stops Bleeding Out and stabilizes if they receive metaphysical healing or a successful Medicine Check (CR 15) is made to aid them.
- **Limb Damage & Critical Injuries:** Called shots (-1 to -3 Strike) apply direct trauma to specific limbs (Disabled at >= 1/3 Max HP, Destroyed at >= 2/3 Max HP). Synthetic limbs have 50% higher damage thresholds.`
  },
  {
    id: 'action_economy',
    topic: 'Skill Tier Action Economy & Combat Turn Budget',
    category: 'Combat & Tactics',
    source: 'docs/game_rules/operator/3.00 COMBAT.md',
    page: 41,
    keywords: ['action', 'economy', 'turn', 'round', 'skill tier', 'standard', 'movement', 'reaction', 'active defense', 'focus'],
    summary: 'LAW-45 7-Action Successive Line (Action 1 +0 & Action 2 -5 at Rank 0+; 3rd-7th unlock at 10+/15+/20+/25+/30), Blitz Attack (LAW-47), and off-line Reactive Strikes (+0, LAW-48).',
    content: `Combat capability and action budget follow the LAW-45 7-Action Successive Line (NO Action Points / AP):
- **LAW-45 7-Action Successive Line:**
  - **Rank 0+ (Untrained Baseline):** Action 1 (+0) and ungated Action 2 (-5) (-2 unskilled combat penalty; +0 Focus).
  - **Rank 1–5 (Novice / Studied):** Action 1 (+0) & Action 2 (-5) (+2 Focus Bonus).
  - **Rank 6–10 (Professional / Trained):** Action 3 (-10) unlocks at Effective Rank 10+ (+3 Focus Bonus).
  - **Rank 11–15 (Expert):** Action 4 (-15) unlocks at Effective Rank 15+ (+4 Focus Bonus).
  - **Rank 16–20 (Master):** Action 5 (-20) unlocks at Effective Rank 20+ (+5 Focus Bonus).
  - **Rank 21–25 (Grand Master):** Action 6 (-25) unlocks at Effective Rank 25+ (+6 Focus Bonus).
  - **Rank 26–30 (Pinnacle):** Action 7 Max (-30) unlocks at Effective Rank 30 (+7 Focus Bonus).
- **Blitz Attack (LAW-47) & Reactive Strikes (LAW-48):** Blitz Attack grants 1 unpenalized, unindexed 1x Move action on an advance; Reactive Strikes and Active Defense operate off-line at +0 base score (1/round or 1 + AGI).
- **Standard Actions:** Attack, Active Defense, Aiming (+2 Strike per round, up to 1/2 Skill Rank), Called Shot (Torso 0, Legs -1, Head/Arms -2, Optics/Sensors/Weak Points -3), Feint (Bluff vs Insight).
- **Movement Actions:** Evasive Movement (+1 base Defense, +1 per 10ft speed used), Subtle movement (stealth), Bracing (negates heavy recoil, advantage vs trip/shove).`
  },
  {
    id: 'cover_evasion',
    topic: 'Cover, Evasion, EDGE & Defense Modifiers',
    category: 'Combat & Tactics',
    source: 'docs/game_rules/operator/3.00 COMBAT.md',
    page: 75,
    keywords: ['cover', 'evasion', 'defense', 'dc', 'cr', 'edge', 'half cover', 'full cover', 'aiming', 'flanking'],
    summary: 'Opposed Defense is 2d10 + Agility + Defense Skill (Defender wins ties); Unopposed baseline is CR 15. Half Cover grants +2; Full Cover grants +4; Aiming grants +2/round.',
    content: `Target Defense and tactical EDGE modifiers:
- **Active Opposed Defense:** 2d10 + Agility modifier + Defense Skill Rank + Situational Modifiers (Defender wins all ties).
- **Unopposed Static Baseline:** CR 15 for a Medium target at Short range (modified by Size, Range, Movement, and Cover).
- **Cover Modifiers:**
  - **Half Cover:** +2 bonus to Defense / CR (low walls, crates, dense foliage).
  - **Full Cover:** +4 bonus to Defense / CR or total line-of-sight blockage.
- **Moving Target Modifiers:**
  - Running: -2 attack penalty for ranged fire.
  - Moving 20+ ft in a round: +2 Defense / CR.
  - Moving 40+ ft in a round: +4 Defense / CR.
  - Total Defense / Dodge: +4 Defense (spends action to focus on evasion).
- **Tactical EDGE Modifiers:**
  - **Aiming:** +2 Strike per round of steadying aim (up to 1/2 Skill Rank).
  - **Flanking:** +2 Strike bonus when allies position on opposing sides of target.
  - **Advancing Target:** Target approaching without cover grants extra attack at -5 Strike.
  - **Retreating Target:** Target fleeing area without evasion grants extra attack at -5 Strike.`
  },
  {
    id: 'essence_burn',
    topic: 'Metaphysics Triad, Essence Pool, Surge & Strain',
    category: 'Metaphysics & Psionics',
    source: 'docs/game_rules/operator/4.00 METAPHYSICS.md',
    page: 1,
    keywords: ['essence', 'burn', 'strain', 'surge', 'triad', 'attune', 'discipline', 'invocation', 'metaphysics', 'potency'],
    summary: 'The Triad governs casting (0 KP per LAW-20): Attune, Discipline, Invocation. Universal 1d8 scaling (LAW-52); Overchannel Burn hits Vitality first (LAW-54).',
    content: `The Metaphysics framework operates on the Triad system (0 Karma Points per LAW-20):
- **The Triad:**
  - **Attune (Accuracy/Channeling):** Governing attribute/skill for channeling metaphysical energy (CR 5-10 = 0, CR 15 = 1, +1 per +5 CR).
  - **Discipline (Domain):** The 6 metaphysical disciplines: Dimension, Energy, Entropy, Illusion, Matter, and Mental.
  - **Invocation (Expression) & Universal 1d8 Scaling (LAW-52):** All invocations scale uniformly on 1d8 base + 1d8/Stage (1-4) + 1d8/Invocation Rank (d6 Small AoE, d4 Large AoE).
- **Essence Pool, Surge & Overchannel Burn (LAW-54):**
  - Essence Pool = Sum of all 6 Core Attributes + Permanent Attune Rank (min 1 when Awakened).
  - Channeling past 0 Essence incurs **Overchannel Burn**: 2 unmitigated Vitality damage per 1 Essence overdrawn (bypasses Armor DR/Stamina; depletes Vitality first and overflows to Health at 0 Vitality) + Fortitude Save CR 10 + Overchanneled.
  - Failing a casting check deals Internalized Strain (1 Non-Lethal damage per 5 pts under CR).
- **Metafocus Level (ML):** Scales from ML 0 (Null/Mundane) to ML 5 (Cosmic / Deific Ascendant; ML 6 NPC only).`
  },
  {
    id: 'karma_system',
    topic: 'Karma System, Heroic Luck & Karmic Debt',
    category: 'Karma & Fate',
    source: 'docs/game_rules/operator/1.01.Karma.md & 00.02 LAW-20',
    page: 58,
    keywords: ['karma', 'fate', 'luck', 'reroll', 'i got this', 'not what i meant', 'shake it off', 'second wind', 'by will alone', 'triumph', 'debt', 'hindrance', 'law-20'],
    summary: 'Operators start with Base 3 Karma points, refreshing per session (not rest). 5 canonical spending actions (1 KP each; 0 KP on Metaphysics per LAW-20). Karmic Debt caps at Charisma + 1.',
    content: `Karma represents the flow of destiny and heroic luck in Tangent SF RP (Metaphysics NEVER costs Karma Points per LAW-20):
- **Pool Size:** Base 3 Karma points for all operators. Refreshes at the start of each game session (does NOT recover via short or long rest).
- **The 5 Canonical Karma Spending Actions (1 KP each):**
  1. *"I Got This" (Advantage):* Declare before rolling to gain Advantage on any single roll (attacks, saves, skills, or damage).
  2. *"Not What I Meant" (Reroll):* Declare immediately after a roll to discard and reroll an ability or non-combat skill check (must accept 2nd roll).
  3. *"Shake it Off" (Condition Mitigation):* Declare anytime afflicted to reduce a condition's severity by 1 stage (e.g., Major to Minor for Poisoned, Stunned, Blinded).
  4. *"Second Wind" (Rapid Focus):* 1 full minute of focus replaces a Light Rest, refreshing daily limited-use abilities, special attacks, and traits.
  5. *"By Will Alone" (Narrative Agency):* Declare with Architect approval to push limits, attempt an impossible action, or emulate a feature for a scene.
- **Critical Triumph Replenishment:** Rolling a natural Critical Triumph (Double 10s) awards +1 Karma (up to maximum pool).
- **Karmic Debt:** In desperate moments, an operator can spend into negative Karma up to Charisma score + 1, triggering Architect-imposed complications.`
  },
  {
    id: 'economatrix_pricing',
    topic: 'Economatrix TSC Valuation Equation & Wealth Mechanics',
    category: 'Economy & Equipment',
    source: 'docs/game_rules/operator/2.00 ECONOMATRIX.md & architect/02 ECONOMY AND WEALTH.md',
    page: 1,
    keywords: ['economy', 'price', 'credits', 'tsc', 'cr', 'valuation', 'wealth score', 'liquidity gap', 'financial status', 'tech level', 'meta level', 'micro-modifier'],
    summary: 'TSC Valuation V = round(10 * 4^floor(CR/5) * MicroModifier[CR mod 5]) determined solely by Crafting CR. Golden Rule: Purchase CR = Crafting CR <= Wealth Score.',
    content: `Canonical Economatrix and Wealth System:
- **Complexity Determines Value:** Item cost is determined solely by its final Crafting CR (which incorporates base chassis size, modifications, Meta-Tech imbuements, cultural skin, and any TL/ML design modifiers).
- **TSC Valuation Equation:** Base_5 = floor(CR / 5) * 5; Value V = round(10 * 4^(Base_5 / 5) * MicroModifier[CR - Base_5]) Credits, where MicroModifier = { -1: 0.75, 0: 1.00, +1: 1.30, +2: 1.75, +3: 2.30, +4: 3.00 } and Purchase CR = Crafting CR.
  - CR 0 = 10 Cr (Pauper ration, basic battery)
  - CR 5 = 40 Cr (Basic tool, simple blade)
  - CR 10 = 160 Cr (Standard sidearm, light ballistic armor)
  - CR 15 = 640 Cr (Plasma carbine, cybernetic oculars)
  - CR 18 = 1,472 Cr (640 * 2.30 micro-modifier)
  - CR 20 = 2,560 Cr (Assault mecha hardpoint, starfighter thruster)
  - CR 25 = 10,240 Cr (Heavy combat vehicle, planetary sensor)
  - CR 30 = 40,960 Cr (Light starship hull, industrial refinery module)
  - CR 32 = 71,680 Cr (40,960 * 1.75 micro-modifier)
- **The Golden Rule:** Any requisition with Purchase CR <= operator's Wealth Score (WS) succeeds automatically without rolling or reducing liquid Credits.
- **Materials & Salvage:** Pristine Crafting Materials cost 50% of final Credit Value; Scavenged Scrap yields 10% liquidation value and requires 5x Credit Value in unrefined scrap mass.
- **12-Tier Financial Status Hierarchy:** From Tier 0 (Indebted, WS 0) to Tier 11 (Faction Ruler, WS 50+).`
  },
  {
    id: 'skills_and_specializations',
    topic: 'Skills (Base 0–20), Specializations (1–10) & 60 Free Background SP',
    category: 'Character Creation & Skills',
    source: 'docs/game_rules/operator/1.07 SKILLS.md',
    page: 1,
    keywords: ['skills', 'specialization', 'specializations', 'rank', 'creation cap', '150 cp', '60 sp', 'background', 'grand master', 'pinnacle'],
    summary: 'Base Skill Ranks span 0–20 (Creation Cap Rank 11) at 1 SP/CP per rank; Specializations (Rank 1–10, prereq Base 6+) add directly to Base Skill to unlock Ranks 21–30. LAW-04 grants 60 SP + 6 Free Background Traits + -1 CP Recommended Features.',
    content: `Canonical Skill & Specialization Architecture (150-CP Character Economy):
- **Base Skill Ranks (0–20):** Purchased 1-for-1 at 1 SP or 1 CP per rank. Character creation cap is Rank 11 (Stage 3: Expert); natural Base Skill ceiling is Rank 20 (Stage 4: Master).
- **Specializations (Rank 1–10 Sub-Skills):** Require Base Skill Rank 6+ (Professional) and cost 1 SP/CP per rank. Specializations do NOT grant a flat +2 bonus; instead, 1 viable Specialization adds its Rank (1–10) directly to the Base Skill Rank, unlocking Stage 5: Grand Master (21–25) and Stage 6: Pinnacle (26–30).
- **60 Free Background SP & 6 Free Background Traits (LAW-04):** Operators receive 20 Faction SP + 20 Origin SP + 20 Occupation SP = 60 Free Skill Points, plus 6 Free Background Traits (2 Faction + 2 Origin + 2 Occupation) and -1 CP discount on all Recommended Features at 0 CP cost during creation.`
  },
  {
    id: 'starship_bridge',
    topic: 'Starship Bridge Stations, Subsystem Targeting & 14-Tier Scaling',
    category: 'Vehicles & Starships',
    source: 'docs/game_rules/operator/1.10 SCALING.md & 3.00 COMBAT.md',
    page: 1,
    keywords: ['starship', 'bridge', 'vehicle', 'helm', 'tactical', 'engineering', 'ewar', 'subsystems', 'shields', 'scaling'],
    summary: '14-Tier Scaling matrix (Miniscule to Mega Colossal). 4 Bridge Stations (Helm, Tactical, Engineering, Science/EWAR) manage shipboard operations.',
    content: `Vehicle and capital starship combat operations in Tangent SF RP:
- **14-Tier Scaling Matrix:** Ranges from Tier 0 (Miniscule / Micro-Drone) through Medium (60 SP base) up to Mega Colossal (x320 multiplier). Scale multipliers apply to weapon damage dice, structure points, speed, and proximity blast damage.
- **Bridge Stations:**
  - **Helm Station:** Evasive maneuvers (+Defense), vector propulsion, intercept courses.
  - **Tactical Station:** Primary energy volleys, point-defense interceptors, called subsystem targeting.
  - **Engineering Station:** Power routing between Shields, Thrusters, and Weapons; emergency damage control.
  - **Science / EWAR Station:** Electronic counter-measures (ECM), sensor locks, cyber-warfare firewall intrusion.
- **Subsystem Degradation:** Bridge, Thrusters, Shields, Weapons, Reactor Core, and Life Support degrade from Operational -> Damaged (-2 check penalty, 50% capacity) -> Destroyed (Offline).`
  }
];

export function queryRulebook(queryString, options = {}) {
  if (!queryString || !queryString.trim()) {
    return RULEBOOK_CORPUS;
  }

  const terms = queryString.toLowerCase().trim().split(/\s+/);

  const scored = RULEBOOK_CORPUS.map(entry => {
    let score = 0;
    const text = `${entry.topic} ${entry.category} ${entry.source} ${entry.summary} ${entry.content} ${entry.keywords.join(' ')}`.toLowerCase();

    terms.forEach(term => {
      if (entry.topic.toLowerCase().includes(term)) score += 10;
      if (entry.keywords.some(k => k.includes(term))) score += 8;
      if (entry.summary.toLowerCase().includes(term)) score += 5;
      if (text.includes(term)) score += 2;
    });

    return { ...entry, score };
  }).filter(e => e.score > 0);

  // Bridge with Omnicortex Vector RAG for broader rulebook recall while preserving top corpus priority
  try {
    const ragMatches = queryOmnicortexRAG(queryString, {
      topK: options.topK ?? 4,
      role: options.role,
    });
    const seenIds = new Set(scored.map(s => s.id));
    for (const { chunk, score: ragScore } of ragMatches) {
      if (!seenIds.has(chunk.id)) {
        seenIds.add(chunk.id);
        scored.push({
          id: chunk.id,
          topic: chunk.title,
          category: chunk.category,
          source: chunk.citation || 'Omnicortex Compendium',
          page: 1,
          keywords: chunk.tags || [],
          summary: chunk.formula || chunk.title,
          content: chunk.text,
          score: Math.round(ragScore * 5)
        });
      }
    }
  } catch {
    // Graceful fallback if vector store is initializing
  }

  return scored.sort((a, b) => b.score - a.score);
}

/**
 * Indexes the canonical rulebook corpus into an active OPFS SQLite worker via FTS5
 */
export async function indexRulesInOpfsWorker(worker) {
  if (!worker || typeof worker.postMessage !== 'function') return false;

  return new Promise((resolve) => {
    const queryId = `fts_idx_${Date.now()}`;
    const handler = (e) => {
      if (e.data?.queryId === queryId) {
        worker.removeEventListener('message', handler);
        resolve(e.data?.rows?.[0] || true);
      }
    };
    worker.addEventListener('message', handler);
    worker.postMessage({
      type: 'FTS_INDEX_RULES',
      queryId,
      rules: RULEBOOK_CORPUS.map(r => ({
        id: r.id,
        title: r.topic,
        category: r.category,
        content: `${r.summary}\n${r.content}`
      }))
    });
  });
}

/**
 * Normalizes an OPFS SQLite FTS5 result row so callers receive both FTS fields
 * and rulebook corpus fields seamlessly.
 */
function normalizeFtsRow(row) {
  const title = row?.title || row?.topic || '';
  const excerpt = row?.excerpt || row?.summary || row?.content || '';
  return {
    ...row,
    id: row?.id,
    title,
    topic: row?.topic || title,
    category: row?.category || 'rules',
    excerpt,
    summary: row?.summary || excerpt,
    content: row?.content || excerpt,
    rank: row?.rank ?? 0,
    score: row?.score ?? (typeof row?.rank === 'number' ? -row.rank : 1)
  };
}

/**
 * Asynchronously searches rules using OPFS SQLite FTS5 if available,
 * delegating to OpfsWorkerManager by default with seamless fallback to in-memory scoring.
 */
export async function searchRulesFtsAsync(queryString, worker = null, limit = 10) {
  if (!queryString || !queryString.trim()) {
    return RULEBOOK_CORPUS.slice(0, limit);
  }

  // Prefer OpfsWorkerManager when no explicit custom worker is injected
  if (!worker) {
    try {
      const results = await getOpfsWorkerManager().searchFts(queryString, limit);
      if (Array.isArray(results) && results.length > 0) {
        return results.map(normalizeFtsRow);
      }
    } catch {
      // Fallback to in-memory queryRulebook below
    }
    return queryRulebook(queryString).slice(0, limit);
  }

  if (typeof worker.postMessage === 'function') {
    try {
      const results = await new Promise((resolve, reject) => {
        const queryId = `fts_q_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        const timer = setTimeout(() => {
          worker.removeEventListener?.('message', handler);
          reject(new Error('FTS query timeout'));
        }, 1500);

        const handler = (e) => {
          if (e.data?.queryId === queryId) {
            clearTimeout(timer);
            worker.removeEventListener?.('message', handler);
            resolve(e.data?.rows || []);
          }
        };
        worker.addEventListener?.('message', handler);
        worker.postMessage({
          type: 'FTS_SEARCH',
          queryId,
          query: queryString,
          limit
        });
      });

      if (Array.isArray(results) && results.length > 0) {
        return results.map(normalizeFtsRow);
      }
    } catch {
      // Fallback on timeout or worker error
    }
  }

  // Fallback to in-memory queryRulebook
  return queryRulebook(queryString).slice(0, limit);
}
