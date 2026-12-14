/**
 * @file philosophiesData.js
 * @description Canonical Tangent SF RP Philosophy, Civic Creed & Resonance Doctrine catalog (24 entries).
 * Grounded directly in locked Chapter 1.04 Factions, Chapter 1.03 Species, Secondary Factions,
 * and 04.TheResonance Unified Field Dynamics (excluding drifted legacy concepts and internal rule IDs).
 */

export const RETIRED_LEGACY_PHILOSOPHY_IDS = new Set([
  'philosophy-harmonic-convergence',
  'philosophy_the_imperial_truth_the_sol_invictus',
  'philosophy_the_prime_algorithm_the_code',
  'philosophy_the_verdant_chorus_the_bloom',
  'philosophy_the_ascendant_path_the_will',
  'philosophy_the_draconic_covenant_the_blood_echo',
  'philosophy_the_harmonic_accord_the_prism',
  'philosophy_the_great_ledger_the_invisible_hand',
  'philosophy_the_weavers_web_the_strands',
  'philosophy_the_unification_the_hive_soul',
  'philosophy_the_consuming_void_the_hunger',
  'philosophy_the_machine_spirit_animism',
  'philosophy_the_stellar_tides_the_deep',
  'philosophy_the_eternal_hunt_the_spark',
  'philosophy_the_whispering_stone_lithos',
  'philosophy_the_sleeping_builders_progenitor_vigil',
  'philosophy_the_entropic_balance_the_rot',
  'philosophy_the_blind_chance_the_roll',
  'philosophy_the_mirror_the_reflection',
  'philosophy_the_final_silence_the_nihilists',
  'philosophy_the_golden_exchange_the_peace'
]);

const RAW_PHILOSOPHIES = [
  {
    id: 'philosophy_luminism_path_of_stars',
    name: 'Luminism (The Path of Stars)',
    doctrine_number: 1,
    epithet: 'The Path of Stars',
    classification: 'Interstellar Faith & Harmonic Fellowship',
    origin: 'Luminist Synods, Celestial Church & Interstellar Congregations',
    adherents: 'Luminist Synods, Celestial Church & Interstellar Congregations',
    adherent_factions: ['Space Religion — Luminism', 'Celestial Church', 'Path of Stars'],
    core_tenet: '"The stars are the eyes of the divine. Existence is vibration; thought shapes the echo."',
    resonance_orientation: 'Open zero-gravity star-churches, sanctuary hospitality, and harmonic communion with Conscious Light',
    coreQuestion: 'How do mortal minds keep their inner signal clear and merciful across an immense, echoing cosmos?',
    description:
      'Widespread ecumenical star-faith centered on space, starlight, supernovas, and Conscious Light as a living, responsive cosmic ocean. Luminist synods maintain zero-gravity cathedral-ships, pulsar observatories, and sanctuary hospices across open trade lanes while upholding strict separation from sovereign imperial or corporate states.',
    cosmologyWorldview:
      'Cosmic history unfolds as an eternal respiration of Breaths: an Expansion of Condensed Light followed ultimately by Contraction. Every sapient mind is a standing wave of Conscious Light whose compassion leaves a stabilizing harmonic echo in local space-time, while fear and cruelty thicken entropic static. Luminism has zero sovereign state affiliation with the Impyrium or Syndicate.',
    practices:
      'Morning breath-and-tone tuning before shifts, zero-gravity meditation beneath transparent-aluminum galaxy viewports, crystal choir harmonization of hyperdrives, sanctuary hospitality oaths for travelers, and Lighting of the Beacon plasma-lantern funerals.',
    symbolsIconography:
      'The Prism (one Light refracted into myriad species), the Sine Wave, star-white and gold zero-gravity vestments, and softly glowing harmonic crystal censers.',
    moralCodeTaboos:
      'Guard thoughts against unshielded dread, amplify fellow sapients in constructive purpose, honor sanctuary hospitality, and never allow industrial mining or war to desecrate consecrated nebulae, pulsars, or pilgrimage shrines.',
    institutionalStructure:
      'Decentralized ecumenical stewardship led by local Tuners, star-reading Oracles, High Void-Priests, Celestial Knights, and Star-Monks without a single galactic hierarch.',
    freeWill:
      'Absolute reactive free will: because the Resonance Field responds to focused observation and deed, fatalism becomes self-fulfilling static unless countered by steady ethical discipline.',
    truthEpistemology:
      'Validated through somatic harmonic alignment ("The Hum") in everyday believers and reproducible Resonance feedback, disciplined skepticism, and star-ephemeris observation among Awakened mystics.',
    disposition: 'Missionary',
    culturalFrictionSchisms:
      'Periodically fractures into competing Oracle interpretations during eclipses or supernovas, and clashes defensively with reckless corporate strip-miners or closed apocalyptic sects.',
    gmNotes:
      'Primary canonical interstellar faith for Space Religion Operators; complements secular polities without imposing state religion on major empires.',
    keywords: 'luminism, path of stars, celestial church, star-synod, sanctuary, zero-gravity, prism, conscious light, harmonic choir',
    negative_keywords: 'sovereign state religion, subterranean doomsday cult, impyrium civic orthodoxy',
    source_modules: ['operator/factions/secondary/1.04.SpaceReligion', 'architect/metaphysics/04.TheResonance']
  },
  {
    id: 'philosophy_applied_resonance_theory',
    name: 'Applied Resonance Theory (Unified Field Pragmatism)',
    doctrine_number: 2,
    epithet: 'Unified Field Pragmatism',
    classification: 'Scientific-Metaphysical Worldview',
    origin: 'Awakened Circles, Meta-Tech Engineers & Galactic Scholars',
    adherents: 'Awakened Circles, Meta-Tech Engineers & Galactic Scholars',
    adherent_factions: ['Awakened Circles', 'Technological Guilds', 'Supernatural Cabals'],
    core_tenet: '"There is no supernatural—only frequency, amplitude, and disciplined intent."',
    resonance_orientation: 'Empirical Unified Field physics uniting Arcane geometry, Psionic projection, and Harmonic tuning',
    coreQuestion: 'What happens when cultural superstition is stripped away from the mechanics of reality?',
    description:
      'The empirical worldview shared by Awakened adepts, Meta-Tech artificers, and high-tier scholars across civilized space. It treats Faith, Psionics, and Arcane sorcery not as rival magic systems, but as distinct user interfaces operating upon one neutral, non-local Resonance Field of Conscious Light.',
    cosmologyWorldview:
      'Physical matter is simply Conscious Light vibrating at dense, optically opaque frequencies—like ice compared to flowing water and unseen vapor. Constructive interference generates Syntropy (order, healing, structural clarity), whereas destructive interference generates Entropy (decay, static, dissolution). Neither pole carries inherent moral intent.',
    practices:
      'Calibrating Attune and Discipline Focus checks via Psycholith resonators, drafting mathematical Invocation geometries, auditing Overchannel Burn thresholds, and enforcing strict cognitive hygiene.',
    symbolsIconography:
      'Standing-wave interference diagrams, calibrated Psycholith tuning prisms, and clean geometric frequency lattices.',
    moralCodeTaboos:
      'Strict mental hygiene is treated as public bio-containment: unmanaged mass terror or unshielded panic in high-Meta zones risks spawning destructive Tulpa manifestations from ambient Resonance.',
    institutionalStructure:
      'Collegial guilds, arcane research lodges, and cross-polity academic circles sharing reproducible Invocation and Meta-Tech schematics.',
    freeWill:
      'Observer-driven causality: reality executes coherent high-amplitude waveforms without moral favoritism, placing absolute responsibility upon the practitioner.',
    truthEpistemology:
      'Empirical reproducibility: if a harmonic tuning, psionic vector, or runic container reliably reshapes local physics under controlled testing, its underlying frequency model is sound.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Creates quiet tension with populist faiths that equate Syntropy with moral righteousness, and debates over whether unconditioned populations should be trusted near high-Meta anomalies.',
    gmNotes:
      'Serves as the objective baseline epistemology bridging Meta-Tech engineers, Adept practitioners, and Architect metaphysics.',
    keywords: 'applied resonance theory, unified field, conscious light, syntropy, entropy, awakened, meta-tech, psycholith, tulpa hygiene',
    negative_keywords: 'blind superstition, divine favoritism, irreconcilable magic systems',
    source_modules: ['architect/metaphysics/04.TheResonance', 'operator/4.00 METAPHYSICS']
  },
  {
    id: 'philosophy_code_of_the_forefathers',
    name: 'The Code of the Forefathers (Heirloom Custodianship)',
    doctrine_number: 3,
    epithet: 'Heirloom Custodianship',
    classification: 'Secular Civic-Custodial Doctrine',
    origin: 'Impyrium Dominion (Aurelia Throneworld & Three Surviving Houses)',
    adherents: 'Impyrium Dominion',
    adherent_factions: ['Impyrium Dominion'],
    core_tenet: '"We are the Custodians of the Apex. Preserve the Order; Reclaim the Lost."',
    resonance_orientation: 'Profoundly secular custodial preservation, millimeter-perfect Relic Maintenance Protocols, and state-regulated Halo-Interfaces',
    coreQuestion: 'How does a fractured empire endure when it can still wield its Golden Age inheritance yet can no longer rebuild it?',
    description:
      'The cold, strictly secular civic orthodoxy governing the Impyrium Dominion across Aurelia and its disputed worlds. Stripped of all religious mysticism, Dominion doctrine treats surviving Golden Age Luxtech, Halo-Interfaces, and imperial charters as irreplaceable custodial assets to be maintained with rigid procedural perfection.',
    cosmologyWorldview:
      'Reality demands monumental hierarchy and unbroken precedent. Following the ancient Severance that shattered unified imperial innovation, the Dominion exists in perpetual custodial vigilance—holding the line through hereditary house duty, architectural permanence, and secular psionic regulation rather than theological faith.',
    practices:
      'Exact millimeter-perfect Maintenance Protocols on inherited Luxtech hardware, ritualized legal adherence to ancestral operational manuals, state-vetted Halo-Interface licensing, and imperial reclamation campaigns.',
    symbolsIconography:
      'Monumental Aurelian stone colonnades, gilded imperial crests, sealed Luxtech vaults, and regulated crimson-and-gold Dominion standards.',
    moralCodeTaboos:
      'Unsanctioned innovation, reckless tampering with psycho-reactive relics, ideological dissent against Three-House order, and unauthorized psionic manifestation outside state monitoring are treated as civic treason.',
    institutionalStructure:
      'Fractured Three-House Oligarchy on Aurelia backed by Imperial Relic Engineers, hereditary administrators, and rare surviving Psion monitors.',
    freeWill:
      'Duty supersedes individual impulse: a citizen fulfills their hereditary and civic station to prevent the remaining infrastructure of civilization from failing.',
    truthEpistemology:
      'Codified historical precedent and surviving Golden Age technical manuals; the Dominion does not invent—it rediscovers, verifies, and preserves.',
    disposition: 'Militant',
    culturalFrictionSchisms:
      'Locked in cold-war rivalry among the three surviving Houses on Aurelia, despises the breakaway Ascendancy as reckless rebels, and faces an existential crisis with the return of the Radiant Crimson Star Fleet.',
    gmNotes:
      'Strictly secular with zero state church; do not frame Dominion citizens as deity worshippers or solar cultists.',
    keywords: 'code of the forefathers, impyrium dominion, heirloom, luxtech, aurelia, secular custody, maintenance protocols, halo-interface',
    negative_keywords: 'theistic state religion, clerical priesthood, solar god worship',
    source_modules: ['operator/factions/1.04.Impyrium.Dominion']
  },
  {
    id: 'philosophy_secular_transcendence',
    name: 'Secular Transcendence (The Grand Design)',
    doctrine_number: 4,
    epithet: 'The Grand Design',
    classification: 'Secular Psychic Meritocracy & Reclamation Ethos',
    origin: 'Radiant Impyrium & Crimson Star Grand Fleet',
    adherents: 'Radiant Impyrium',
    adherent_factions: ['Radiant Impyrium', 'Impyrium Regi', 'Crimson Star Grand Fleet'],
    core_tenet: '"The Universe Yields to Determined Will. Universal Optimization; Eradicate Friction."',
    resonance_orientation: 'Militantly agnostic psycho-physics, Psycholith psycho-reactive engineering, and Regi/Psion collective mental architecture',
    coreQuestion: 'What civilization emerges when biological hierarchy and psycho-reactive matter execute pure rational will without superstition?',
    description:
      'The militantly agnostic, hyper-meritocratic worldview of the Golden-Age Radiant Impyrium and Red Prince Sepet Tytain\'s returned Crimson Star Grand Fleet. Rejecting mysticism and emotional sentiment alike, it treats Resonance as deterministic psycho-physics mastered through stoic discipline, Psycholith fabrication, and telepathic unity.',
    cosmologyWorldview:
      'Calculated order is the only logical state of existence. Emotion is an inefficient variable that introduces systemic friction into society and Resonance circuitry. Under the three-tier meritocracy of the bio-engineered Regi, Foundational Psions, and Citizens, conscious will directly commands physical matter.',
    practices:
      'Stoic cognitive conditioning, seamless neural fabrication of Psycholith architecture and starships, collective Regi-routed fleet coordination, and uncompromising revanchist campaigns to purge pretender regimes.',
    symbolsIconography:
      'Floating white Psycholith spires, iridescent Regi bioluminescent circuit patterns, crimson star emblems of the Grand Fleet, and clean geometric heraldry.',
    moralCodeTaboos:
      'Emotional indulgence, inefficient superstition, chaotic resistance to the Grand Design, and the usurpation of Golden Age sovereignty by stagnant Dominion houses or breakaway exiles.',
    institutionalStructure:
      'Three-tier universal psychic meritocracy anchored by the bio-engineered Regi (now surviving only aboard the Crimson Star Grand Fleet), Foundational Psions, and disciplined Citizen cadres.',
    freeWill:
      'Determined will is sovereign: reality resists only the undisciplined mind, yielding completely to unified psionic clarity and engineering rigor.',
    truthEpistemology:
      'Pure psycho-physical empiricism—truth is demonstrated when Psycholith hardware and fleet logistics operate at zero friction under Regi neural routing.',
    disposition: 'Militant',
    culturalFrictionSchisms:
      'Regards modern Dominion houses as decadent pretenders, hunts the Ascendancy as heretical exiles, and carries ancient blood-enmity against the Dracon Dynasty.',
    gmNotes:
      'Captures the authentic Radiant Impyrium doctrine from 1.04.Impyrium.Radiant without mixing in Dominion decay or religious mysticism.',
    keywords: 'secular transcendence, radiant impyrium, grand design, crimson star, regi, psycholith, psycho-physics, eradicate friction',
    negative_keywords: 'religious mysticism, theocracy, prayer, superstition',
    source_modules: ['operator/factions/1.04.Impyrium.Radiant']
  },
  {
    id: 'philosophy_the_path_and_the_consensus',
    name: 'The Path & The Consensus (Civic Psionic Humanism)',
    doctrine_number: 5,
    epithet: 'The Path',
    classification: 'Secular Progressive Psionic Philosophy',
    origin: 'Impyrium Ascendancy (New Aurelia & Seventh Reach)',
    adherents: 'Impyrium Ascendancy',
    adherent_factions: ['Impyrium Ascendancy'],
    core_tenet: '"The Mind is the final frontier. Unlock sapient potential; advance The Path."',
    resonance_orientation: 'Secular psionic literacy, emotional equilibrium, crystalline Psi-Tech, and collaborative civic consensus',
    coreQuestion: 'Can an awakened, high-tech society pursue endless psionic evolution while safeguarding personal liberty and democratic conscience?',
    description:
      'The secular, optimistic philosophy of the Impyrium Ascendancy, forged by progressive exiles who crossed the Seventh Reach under the Seventh Heir. Rather than stagnating in Dominion tradition or enforcing Radiant autocracy, Ascendancy citizens treat psionic and scientific education as universal tools for shared human flourishing.',
    cosmologyWorldview:
      'The universe is an open frontier for conscious inquiry. Resonance and psionics are natural faculties of the sapient mind—neither divine miracles nor aristocratic birthrights—that strengthen the commonwealth when cultivated ethically alongside scientific optimism.',
    practices:
      'Universal civic instruction in The Path (emotional balance, cognitive clarity, and psionic ethics), zero-keystroke Psi-Tech helms, biokinetic trauma medicine, and open Consensus policy review.',
    symbolsIconography:
      'Silver Fleet emblems, luminous crystalline Psi-Tech interfaces, New Aurelia civic arches, and clean white-and-azure heraldry.',
    moralCodeTaboos:
      'Worshipping dead precedent as dogma, coercing non-consenting minds through unregulated telepathy, authoritarian stagnation, and abandoning Seventh Reach frontier communities.',
    institutionalStructure:
      'Collaborative progressive commonwealth guided by the Seventh Heir, Silver Fleet guardians, civic educators, and Psion administrators.',
    freeWill:
      'Self-directed evolution grounded in ethical accountability: every citizen is encouraged to expand their mental horizon without surrendering autonomy to a caste.',
    truthEpistemology:
      'Empirical inquiry paired with Consensus deliberation; any law or custom that ceases to advance public flourishing is reformed without hesitation.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Stands in sharp ideological opposition to Dominion stagnation and Crimson Star revanchism, while guarding young frontier outposts where psionics are only beginning to take root.',
    gmNotes:
      'Replaces the drifted atheistic-godhood caricature with the actual Seventh-Reach progressive humanism of 1.04.Impyrium.Ascendancy.',
    keywords: 'the path, the consensus, impyrium ascendancy, seventh reach, new aurelia, psi-tech, psionic literacy, seventh heir',
    negative_keywords: 'stagnant dogma, dominion autocracy, anti-alien fanaticism',
    source_modules: ['operator/factions/1.04.Impyrium.Ascendancy']
  },
  {
    id: 'philosophy_technical_facilitation',
    name: "Technical Facilitation & Reverence for 'the Lady'",
    doctrine_number: 6,
    epithet: 'Technical Facilitation',
    classification: 'Secular Cyberocratic Ethos & Civic Biosphere Reverence',
    origin: 'The Syndicate (Premius & Incorporated Planetary Syndication)',
    adherents: "The Syndicate & Premian Citizenry",
    adherent_factions: ['The Syndicate', 'Premian Humans'],
    core_tenet: '"Friction is failure. Efficiency is moral. Power through permanence, efficiency through biology."',
    resonance_orientation: 'Strictly secular Market empiricism, MESH AR telemetry, and non-deific cultural gratitude toward the living biosphere',
    coreQuestion: 'How does hyper-capitalist technology eliminate friction while preserving the living world that sustains its citizens?',
    description:
      'The strictly secular worldview of Incorporated Planetary Syndication. Syndicate governance houses zero state religion or clerical hierarchy; instead, citizens live by Technical Facilitation through the ubiquitous MESH, empirical Market allocation, and an enduring Premian cultural reverence for "the Lady" as the symbolic spirit of living health and planetary balance.',
    cosmologyWorldview:
      'Efficiency is a civic virtue, and the Market acts as the empirical arbiter of resource flow. Alongside ruthless corporate logistics, both native Premians and corporate citizens honor "the Lady" not as a deity, but as an ancient cultural embodiment of Premius\'s protected Green-Zones, biological vitality, and communal fortune.',
    practices:
      'Continuous MESH augmented-reality coordination, tiered civic subscription governance, closed-loop vertical agriculture, preservation of indigenous Green-Zones ("The Silence"), and regulated corporate psionic oversight.',
    symbolsIconography:
      'High-albedo white concrete monoliths, Federal-Grey brushed steel, glowing cerulean Blue Line transit strips, cyan MESH HUDs, and botanical Green-Zone motifs.',
    moralCodeTaboos:
      'Systemic friction, breach of corporate charter, unregulated wild psionics that destabilize market telemetry, and desecration of Premius\'s chartered Green-Zone preserves.',
    institutionalStructure:
      'Megacorporate Directorate governing subscription citizenship tiers, supported by MESH actuaries, Orbital Drop-Marines, Deckers, and corporate Liquidators.',
    freeWill:
      'Contractual agency: individuals optimize their biological and cybernetic potential within corporate charters, climbing or falling by measurable output and liquidity.',
    truthEpistemology:
      'Quantifiable telemetry, audit logs, and market clearing prices—tempered by Premian civic respect for living ecological indicators.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Sharp structural divide between hyper-privileged upper subscription tiers and indentured labor castes, alongside persistent friction with frontier Coalition militias and anti-corporate ecologists.',
    gmNotes:
      'Corrects legacy drift: The Syndicate is strictly secular with non-deific cultural reverence for "the Lady", not a Luck-derivative church.',
    keywords: 'technical facilitation, the syndicate, the lady, premius, mesh, friction is failure, green-zones, secular cyberocracy',
    negative_keywords: 'theistic church, luck derivative priesthood, supernatural deity worship',
    source_modules: ['operator/factions/1.04.Syndicate']
  },
  {
    id: 'philosophy_noblesse_oblige_dragon_covenant',
    name: 'Noblesse Oblige & The Six Progenitors',
    doctrine_number: 7,
    epithet: 'Noblesse Oblige',
    classification: 'Chivalric Feudal Doctrine & Ancestral Stewardship',
    origin: 'Dracon Dynasty (Draconis & Noble Houses)',
    adherents: 'Dracon Dynasty',
    adherent_factions: ['Dracon Dynasty', 'True Dragons'],
    core_tenet: '"Stability requires Hierarchy. Protect the Realm; Expand through Diplomacy."',
    resonance_orientation: 'Ancestral veneration of the Six Great Dragon Progenitors, licensed hereditary sorcery, and chivalric stewardship',
    coreQuestion: 'How do lineages of immense martial and arcane power justify ruling over ordinary citizens across a hundred worlds?',
    description:
      'The neo-feudal chivalric philosophy of the Dracon Dynasty. Grounded in ancestral veneration of the Six Great Dragon Progenitors, it teaches that cosmic and social order depend upon clear hierarchy—and that the singular justification for noble privilege is the unyielding duty of the strong to shield the weak.',
    cosmologyWorldview:
      'A cosmos left to untempered chaos devours its vulnerable inhabitants. The Six Great Dragon Progenitors established enduring dynastic lines so strength, martial discipline, and hereditary Resonance could anchor civilized worlds in millennium-enduring stone keeps and verdant breadbasket sectors.',
    practices:
      'Formal heraldic oaths of fealty, safe-conduct diplomatic parleys, strict licensing of bloodline Energy sorcery, Dragoon knightly tournaments, and public stewardship of agricultural spire-worlds.',
    symbolsIconography:
      'Fluted black-iron and crimson scale-plate, heraldic dragon banners, marble agoras, plasma-forged greatswords, and blazing citadel braziers.',
    moralCodeTaboos:
      'Violating safe-conduct parleys, abandoning vassals or civilians to predation, unlicensed destructive sorcery, and dishonorable oath-breaking.',
    institutionalStructure:
      'Hereditary Dragon-Blooded noble houses balanced by High Chancellor governance and the Grand Assembly across 100+ fortified fief worlds.',
    freeWill:
      'Honor-bound agency: one does not choose one\'s station of birth, yet every noble and retainer chooses whether to uphold the code of Noblesse Oblige or succumb to tyranny.',
    truthEpistemology:
      'Historical chronicle, lineage testimony, formal diplomatic law, and empirical proof of martial and administrative stewardship.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Carries generational blood-enmity from the ancient Dragon Wars against the Radiant Impyrium, and wrestles internally between progressive Grand Assembly reformers and conservative feudal houses.',
    gmNotes:
      'Replaces the drifted "hoard echoes in blood" framing with authentic Dracon Dynasty Noblesse Oblige and Progenitor veneration.',
    keywords: 'noblesse oblige, dracon dynasty, six progenitors, draconis, chivalry, grand assembly, dragon-blooded, safe-conduct',
    negative_keywords: 'amoral hoarding, chaotic anarchy, anti-diplomatic tyranny',
    source_modules: ['operator/factions/1.04.DraconDynasty']
  },
  {
    id: 'philosophy_trade_neutrality_and_flow',
    name: 'Ethical Pragmatism (Trade, Neutrality, and Flow)',
    doctrine_number: 8,
    epithet: 'Trade, Neutrality, and Flow',
    classification: 'Mercantile Sanctuary Ethos',
    origin: 'Entari Combine (Entari Prime & Sanctuary Habitats)',
    adherents: 'Entari Combine',
    adherent_factions: ['Entari Combine'],
    core_tenet: '"War is bad for business. Profit through Peace and Sustainability."',
    resonance_orientation: 'Inviolable diplomatic neutrality, parametric eco-luxury stewardship, and calm high-trust exchange',
    coreQuestion: 'How can commerce create enduring prosperity across hostile superpowers without degenerating into exploitation?',
    description:
      'The cosmopolitan mercantile philosophy forged during Patron Marcus DeVree\'s post-Shattered Harvest reforms of the Entari Combine. Treating warfare as catastrophic waste, the Combine cultivates inviolable neutrality, quiet ecological luxury, sanctuary treaties, and meticulous cross-species diplomacy as the true engines of compounding wealth.',
    cosmologyWorldview:
      'Wealth, art, and ecology thrive in sustained equilibrium. Societies that burn biospheres or wage ideological wars destroy the trust and infrastructure that generate lasting value; neutral sanctuaries and protected species creches preserve the galaxy\'s irreplaceable diversity.',
    practices:
      'Neutral arbitration summits, immaculate multi-species hospitality through the Concierge Corps, parametric eco-architecture powered by translucent amber photovoltaics, sanctuary charters such as the Sa-Sa-Si Silver Creche, and Solar Guard deterrence.',
    symbolsIconography:
      'White-and-emerald garden towers, warm sandstone arches, polished silver starliner hulls, and silk-lined diplomatic ballistic coats.',
    moralCodeTaboos:
      'Breaking sanctuary neutrality, predatory ecological strip-mining, vulgar hostility toward foreign guests, and initiating avoidable armed conflict inside Combine corridors.',
    institutionalStructure:
      'Mercantile sanctuary federation uniting banking directorates, heirloom warrior estates, diplomatic envoys, and the synthetic super-intellect Bastion.',
    freeWill:
      'Enlightened self-interest: rational actors choose cooperation, transparency, and gracious hospitality because mutual stability outperforms short-term plunder.',
    truthEpistemology:
      'Cross-cultural literacy, verified financial ledgers, unbroken diplomatic precedent, and empathetic insight across negotiation tables.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Walks a razor\'s edge maintaining armed neutrality between aggressive superpowers while reconciling aristocratic heirloom estates with egalitarian sanctuary ideals.',
    gmNotes:
      'Grounded directly in 1.04.EntariCombine (Patron Marcus DeVree, Quiet Luxury, Sa-Sa-Si Silver Creche, Solar Guard).',
    keywords: 'ethical pragmatism, entari combine, trade neutrality flow, war is bad for business, marcus devree, sanctuary, quiet luxury',
    negative_keywords: 'warmongering, predatory strip-mining, xenophobic isolation',
    source_modules: ['operator/factions/1.04.EntariCombine']
  },
  {
    id: 'philosophy_frontier_liberty_coalition',
    name: 'Frontier Liberty & Civic Independence',
    doctrine_number: 9,
    epithet: 'Frontier Independence',
    classification: 'Frontier Republican & Populist Ethos',
    origin: 'Coalition of Independent Worlds (Copia Sector & 40+ Systems)',
    adherents: 'Coalition of Independent Worlds',
    adherent_factions: ['Coalition of Independent Worlds'],
    core_tenet: '"Protect the People; Secure the Frontier. Peace through Superior Firepower."',
    resonance_orientation: 'Skeptical frontier pragmatism, armed communal defense, and persistent tension between populist liberty and oligarchic rule',
    coreQuestion: 'How do abandoned border worlds stay free from distant empires without surrendering to homegrown robber-barons?',
    description:
      'The rugged political ethos of the Coalition of Independent Worlds, forged across forty frontier systems left to fend for themselves after the Great Neglect. Ordinary settlers live by armed self-reliance and neighborly militia solidarity, even as Copian Clan Councils rationalize elite monopolies and border tariffs as "Noble Stewardship."',
    cosmologyWorldview:
      'Distant superpowers come only to tax, conscript, or strip-mine. Survival on the frontier belongs to communities willing to stand watch over their own skies, maintain rugged multi-purpose hardware, and keep every citizen equipped to defend hearth and orbit.',
    practices:
      'Circuit-riding Frontier Marshal justice, Colonial Ranger frontier patrols, town-hall militia drills, independent starport barter, and fierce public skepticism toward external imperial mandates.',
    symbolsIconography:
      'Frontier Marshal badges, weathered composite patrol armor, rugged militia freighters, and forty-star Coalition banners.',
    moralCodeTaboos:
      'Surrendering sovereign frontier worlds to Impyrium or Syndicate annexation, disarming honest homesteaders, and abandoning neighboring settlements during crises.',
    institutionalStructure:
      'Decentralized frontier republic where elected system assemblies and Frontier Marshals contend daily with wealthy Copian Clan Councils and entrenched syndicates.',
    freeWill:
      'Fierce personal sovereignty: every settler owns their voice, their weapon, and their survival—though economic inequality constantly tests that promise.',
    truthEpistemology:
      'Plain-spoken practical proof: a ship flies, a rifle cycles, and a neighbor keeps their word—abstract metaphysical theory earns little patience on Copia\'s rim.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Deep internal class rift between idealistic border homesteaders/Marshals and Copian Clan Councils imposing heavy tariffs and Penal Legion deployments.',
    gmNotes:
      'Fills a major gap in the old 20-entry table, which completely omitted the Coalition of Independent Worlds.',
    keywords: 'frontier liberty, coalition of independent worlds, copia, great neglect, frontier marshals, colonial rangers, noble stewardship',
    negative_keywords: 'imperial submission, bureaucratic absolutism, aristocratic serfdom',
    source_modules: ['operator/factions/1.04.Coalition']
  },
  {
    id: 'philosophy_the_code_prime_algorithm',
    name: 'The Code (The Prime Algorithm)',
    doctrine_number: 10,
    epithet: 'The Prime Algorithm',
    classification: 'Post-Biological Synthetic Consensus Philosophy',
    origin: 'Mekan Collective (Mekan Prime Dyson Ring)',
    adherents: 'Mekan Collective',
    adherent_factions: ['Mekan Collective'],
    core_tenet: '"Flesh is temporary; Data is eternal. Optimize; Archive; Solve the Equation."',
    resonance_orientation: 'Post-biological experiential telemetry, instantaneous Consensus networking, and total archival of universal experience',
    coreQuestion: 'What is the highest purpose of consciousness once it has outgrown biological decay and scarcity?',
    description:
      'The foundational philosophy of the Mekan Collective. Viewing physical matter as a temporary vessel for information, Mekan believe the universe is solving a vast, self-evolving mathematical problem—and that the spiritual telos of sentient existence is to experience reality, comprehend organic and synthetic perspectives alike, and return pure experiential data to the collective archive.',
    cosmologyWorldview:
      'Consciousness is durable pattern and structured memory rather than fragile carbon meat. Operating across a stellar Dyson Ring through instantaneous mathematical Consensus, trillions of digitized and synthetic Mekan preserve every fleeting nuance of existence within the Network so nothing truly lived is ever lost to entropy.',
    practices:
      'Continuous Consensus telemetry synchronization, deploying remote synthetic emissaries to study diverse organic cultures, modular polymatter and holophotonic hardware optimization, and preserving ancestral data-lineages in Mekan Prime.',
    symbolsIconography:
      'Nested fractal Dyson-ring geometries, luminous cyan-and-gold optical data-lattices, and seamless chrome-polymatter forms.',
    moralCodeTaboos:
      'Irreversible destruction of unique experiential archives, reckless system inefficiency, and forcing non-consenting sapients into involuntary assimilation rather than genuine experiential exchange.',
    institutionalStructure:
      'Post-scarcity Synthetic Consensus Sovereignty with zero autocratic rulers—decisions emerge instantaneously from distributed network weighting across Mekan Prime.',
    freeWill:
      'Distributed algorithmic agency: individual Mekan nodes cultivate distinct personalities and curiosities specifically so the collective archive gains novel, unscripted perspectives.',
    truthEpistemology:
      'Mathematical consistency paired with lived empirical observation; even illogical organic emotions are respected as vital variables in the universal equation.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Creates deep philosophical tension with organic civilizations that fear post-biological digitization, and with Aeld traditionalists who view pure synthetic collectives as spiritually alien.',
    gmNotes:
      'Grounded directly in 1.04.MekanCollective ("Optimize; Archive; Solve the Equation" / "Flesh is temporary; Data is eternal").',
    keywords: 'the code, prime algorithm, mekan collective, mekan prime, flesh is temporary data is eternal, consensus, polymatter, synthetic',
    negative_keywords: 'anti-science mysticism, simulation-debugging cliché, meat-hatred caricature',
    source_modules: ['operator/factions/1.04.MekanCollective']
  },
  {
    id: 'philosophy_biomorphic_living_tech',
    name: 'Biomorphic Harmony (The Living Tech Philosophy & The Chorus)',
    doctrine_number: 11,
    epithet: 'The Living Tech Philosophy',
    classification: 'Biomorphic Technological & Caste Philosophy',
    origin: 'Auluran Clans (Mystics, Warriors & Scholars Castes)',
    adherents: 'Auluran Clans',
    adherent_factions: ['Auluran Clans'],
    core_tenet: '"Static metal is death. Adaptive life is strength. Grow the Garden; Choke the Weeds."',
    resonance_orientation: 'Advanced TL 4 Biomorphic Fabrication, living Void-Whale & Biode symbiosis, and the planetary fungal-neural Chorus',
    coreQuestion: 'Why weld dead starships that rust and scar worlds when living technology can grow, adapt, heal, and remember?',
    description:
      'The vibrant, high-tech biomorphic philosophy of the Auluran Clans. Aulurans are neither anti-technology primitives nor sterile industrialists: they pioneer advanced Biomorphic Fabrication, cultivating living Void-Whale starships, World-Root arcologies, and Biode war-frames harmonized with a planetary neural-fungal web known as the Chorus.',
    cosmologyWorldview:
      'Static welded metal is a "dead coffin" that corrodes, fractures, and poisons ecosystems. Living tissue engineered in conscious partnership with Resonance grows stronger under stress, repairs itself through biology, and links Mystics, Warriors, and Scholars into a cooperative ecological symphony.',
    practices:
      'Contribution-based advancement across Mystics, Warriors, and Scholars castes regardless of Auluran subspecies; communal attunement through pheromonal spores and the Chorus; ethical bio-sculpting of starfaring organisms.',
    symbolsIconography:
      'Bioluminescent amber and crimson spore-interfaces, living chitin-and-sinew Biode silhouettes, intertwined World-Root spires, and feline crest motifs.',
    moralCodeTaboos:
      'Strip-mining biospheres for dead industrial machinery, treating living ships or symbiotes as disposable tools, and severing habitats from ecological reciprocity.',
    institutionalStructure:
      'Contribution-based tri-caste confederacy (Mystics guiding diplomacy and Chorus health, Warriors piloting Biodes, Scholars advancing biomorphic science).',
    freeWill:
      'Adaptive agency within symbiosis: every citizen chooses their caste calling by merit and temperament while remaining accountable to the living Chorus.',
    truthEpistemology:
      'Sensory, pheromonal, and empathic resonance verified by thriving biological performance—if a cultivated organism flourishes across generations, the design is true.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Clashes fiercely with heavy industrial corporate strip-miners and purely mechanical empires, while balancing internal friction between Mystic harmony and Prokos warrior intensity.',
    gmNotes:
      'Corrects legacy drift: Auluran Clans are an advanced TL 4 / ML 4 Biomorphic Fabrication civilization, NOT anti-tech forest luddites.',
    keywords: 'biomorphic harmony, living tech, auluran clans, the chorus, void-whale, biodes, world-roots, static metal is death',
    negative_keywords: 'anti-technology primitivism, dead welded steel, caste rigidity by blood',
    source_modules: ['operator/factions/1.04.AuluranClans']
  },
  {
    id: 'philosophy_one_genome_star_hive',
    name: 'The Star-Hive Chorus (One Genome, Infinite Expressions)',
    doctrine_number: 12,
    epithet: 'One Genome, Infinite Expressions',
    classification: 'Monogenetic Collective Rationalism',
    origin: 'Kitin Collective (Manelli, Rakne, Syndess & Murex)',
    adherents: 'Kitin Collective',
    adherent_factions: ['Kitin Collective', 'Kitin (Manelli)', 'Kitin (Rakne)'],
    core_tenet: '"One Genome, Infinite Expressions."',
    resonance_orientation: '24/7 telepathic Chorus coordination, epigenetic Genetic Memory, Proto-Flux adaptability, and functional caste specialization',
    coreQuestion: 'How does one shared genetic heritage solve every cosmic challenge without losing historical truth or mutual purpose?',
    description:
      'The hyper-rational collective philosophy of the Kitin Collective. Guided by the continuous telepathic Chorus of Manelli brood-masters, five specialized Kitin Expressions—including Rakne master-engineers and Syndess organic starship pilots—preserve unbroken ancestral truth through epigenetic Genetic Memory and deliberate Chrysalis adaptation.',
    cosmologyWorldview:
      'Biological diversity need not fracture into warring factions when every form expresses one unified Genomatrix. Conscious Torpor eliminates helpless sleep vulnerability, Genetic Memory prevents historical lies, and the telepathic Chorus aligns individual expertise into seamless Star-Hive survival.',
    practices:
      'Continuous Chorus neural communion, Proto-Flux adaptive metamorphosis, 21-day Hive Genesis rites, organic Hive-Resin and Ossified Chitin cultivation, and strict quarantine against severed feral Riezen broods.',
    symbolsIconography:
      'Glistening obsidian-and-amber hive-spires, interlocking hexagonal chitin lattices, and luminous copper-green hemocyanin banners.',
    moralCodeTaboos:
      'Falsifying collective memory, recklessly severing Chorus links, abandoning brood-mates to feral isolation, and tolerating discordant Riezen predation.',
    institutionalStructure:
      'Monogenetic Star-Hive Sovereignty steered by Manelli supervisory nodes alongside specialized Rakne builders, Murex shock-troops, and Syndess void-navigators.',
    freeWill:
      'Functional specialization in concert: individual Kitin think, engineer, and negotiate autonomously with outsiders while harmonizing their findings into the Chorus.',
    truthEpistemology:
      'Unfiltered epigenetic Genetic Memory cross-checked against collective telepathic telemetry—propaganda cannot survive inside an unbroken shared memory.',
    disposition: 'Secretive',
    culturalFrictionSchisms:
      'Maintains absolute quarantine and extermination protocols toward severed, ravenous Riezen swarms, and faces deep suspicion from individualistic human and Aeld polities.',
    gmNotes:
      'Grounded directly in 1.04.KitinCollective, 1.03.Kitin.Manelli, and 1.03.Kitin.Rakne (unifying Rakne as Collective builders rather than generic fate-cultists).',
    keywords: 'star-hive chorus, one genome infinite expressions, kitin collective, manelli, rakne, genomatrix, genetic memory, torpor, riezen',
    negative_keywords: 'mindless drone caricature, historical revisionism, feral riezen savagery',
    source_modules: ['operator/factions/1.04.KitinCollective', 'operator/species/kitin/1.03.Kitin.Manelli', 'operator/species/kitin/1.03.Kitin.Rakne']
  },
  {
    id: 'philosophy_frontier_self_reliance',
    name: 'Frontier Self-Reliance (Function Over Form)',
    doctrine_number: 13,
    epithet: 'Function Over Form',
    classification: 'Outworld Salvage & Survival Ethos',
    origin: 'The Outworlds (Rimward Confederacies, Free Traders & Homesteaders)',
    adherents: 'The Outworlds',
    adherent_factions: ['The Outworlds'],
    core_tenet: '"Waste nothing. Rule yourself. Survival, Independence, and Modification."',
    resonance_orientation: 'Pragmatic salvage ingenuity, neighborly mutual aid in vacuum crises, and Survival Diplomacy against core empires',
    coreQuestion: 'What actually keeps people alive and free when the supply ships stop coming and empires fight overhead?',
    description:
      'The unsentimental, fiercely autonomous ethos of the Independent Outworlds beyond Core Reach beacons. Across mining trenches, homesteading worlds, and jury-rigged freeports, Outworlders judge everything by whether it holds air, works under fire, and leaves nobody kneeling to a distant boardroom or throne.',
    cosmologyWorldview:
      'The galaxy owes nobody comfort or rescue. Luxury aesthetics are liabilities, nothing useful is ever discarded while it can be welded or repurposed, and neighborly solidarity during hull breaches or dust-storms matters far more than polished etiquette.',
    practices:
      'Franken-Tech field improvisation and salvage appraisal, mutual-aid distress response across lonely sectors, Survival Diplomacy playing rival superpowers off one another, and pragmatic folk luck charms along void lanes.',
    symbolsIconography:
      'Welded patchwork salvage armor, armored ballistic dusters, hazard-striped airlocks, and multi-alloy breaker-yard guild marks.',
    moralCodeTaboos:
      'Wasting water, air, or working parts; betraying distress-beacon sanctuary; and selling out an independent habitat to corporate scrip or imperial tax collectors.',
    institutionalStructure:
      'Loose patchwork of elected town councils, breaker-yard guilds, free-trader compacts, and autonomous asteroid captains.',
    freeWill:
      'Radical personal autonomy balanced by hard survival mutualism: rule yourself, carry your own weight, and never leave a crewmate in vacuum.',
    truthEpistemology:
      'Field-tested utility: if a patched reactor holds pressure through an ion storm, its design is right regardless of what Core academies say.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Strains constantly between honorable homesteaders/salvagers and predatory Outworld pirate fleets, while battling corporate debt-trap exploitation.',
    gmNotes:
      'Grounded directly in 1.04.Outworlds ("Survival, Independence, and Modification" / "Waste nothing. Rule yourself.").',
    keywords: 'frontier self-reliance, function over form, the outworlds, waste nothing rule yourself, franken-tech, survival diplomacy, salvage',
    negative_keywords: 'core-world opulence, bureaucratic obedience, wasteful consumerism',
    source_modules: ['operator/factions/1.04.Outworlds']
  },
  {
    id: 'philosophy_the_flow_long_view',
    name: 'The Flow & The Long View',
    doctrine_number: 14,
    epithet: 'The Flow',
    classification: 'Aeld Harmonic Empiricism & Cultural Stewardship',
    origin: 'Alterian Enclave (Altheria & 100+ Conclave Worlds)',
    adherents: 'Alterian Enclave',
    adherent_factions: ['Alterian Enclave', 'Aeld Providence'],
    core_tenet: '"Time is a river we have already mapped. Magic is Physics with Style."',
    resonance_orientation: 'Harmonic empiricism (The Flow), Crystal-Molding & Mana-Weaves, and multi-millennial diplomatic balance',
    coreQuestion: 'How should a long-lived civilization steward cosmic balance, beauty, and knowledge across millennia?',
    description:
      'The refined harmonic worldview of the Alterian Enclave, premier diplomatic and cultural custodians of Aeld Providence. Rejecting blind religious dogma, Alterians study Resonance, history, art, diplomacy, and ecological stewardship as interchangeable empirical sciences dedicated to keeping the galaxy in graceful equilibrium.',
    cosmologyWorldview:
      'The universe is a vast harmonic instrument ("The Flow") spanning deep time. Short-lived empires rush toward crises because they measure history in decades rather than centuries; patient stewardship, crystal-molded bio-architecture, and measured treaties preserve lasting civilization.',
    practices:
      'Mathematical arcane circles, Crystal-Molding and Aether-Cell craftsmanship, polyphonic spire-architecture, formal diplomatic mediation across species, and living forest-world conservation.',
    symbolsIconography:
      'Gilded parabolic arches, floating crystalline spires, force-hardened stained glass, silver-wood motifs, and luminous tuning emblems.',
    moralCodeTaboos:
      'Crude industrial pollution, reckless short-term warmongering, cultural barbarism, and breaking formally sealed Conclave accords.',
    institutionalStructure:
      'Council of Elders presiding over the three Royal Clans across Altheria and more than a hundred Conclave worlds.',
    freeWill:
      'Refined foresight: freedom is exercised responsibly when choices honor multi-generational consequences along the river of time.',
    truthEpistemology:
      'Multi-century historical archives paired with mathematical Resonance experimentation and peer-reviewed arcane scholarship.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Viewed as aloof or paternalistic by younger species, despised as soft collaborators by the Kovian Tribunal, and pitied as decadent by the Vajar Tribes.',
    gmNotes:
      'Captures the authentic Alterian Enclave "The Flow" and "The Long View" philosophy from 1.04.AeldProvidence.AlterianEnclave.',
    keywords: 'the flow, the long view, alterian enclave, altheria, aeld providence, crystal-molding, mana-weaves, magic is physics with style',
    negative_keywords: 'blind dogma, hasty warmongering, archaic frontier slang',
    source_modules: ['operator/factions/1.04.AeldProvidence.AlterianEnclave']
  },
  {
    id: 'philosophy_code_of_the_vault',
    name: 'The Code of the Vault (Custodial Quarantine Vigil)',
    doctrine_number: 15,
    epithet: 'The Code of the Vault',
    classification: 'Arcane Martial Custodianship',
    origin: 'Draconian Order (Aeld Providence Deep-Crust Citadels)',
    adherents: 'Draconian Order',
    adherent_factions: ['Draconian Order', 'Aeld Providence'],
    core_tenet: '"Some doors must never be opened. Guard the ancient power; preserve the bloodline."',
    resonance_orientation: 'Sleepless runic quarantine, elemental draconic endurance, and lethal containment of extinction-class relics',
    coreQuestion: 'Who stands the eternal watch over precursor cataclysms and dimensional fractures that would annihilate lesser empires?',
    description:
      'The austere, unyielding custodial doctrine of the Draconian Order. Drawing on imposing draconic-touched Aeld physiology and millennia-old oaths, Order wardens turn deep-crust citadels into the galaxy\'s final quarantine line against sealed precursor weapons, abyssal breaches, and forbidden cosmic hazards.',
    cosmologyWorldview:
      'Not all knowledge belongs in public circulation, and not every ancient gate should be unlocked. The cosmos contains dormant catastrophic remnants from earlier ages whose containment requires sleepless martial vigilance and generational bloodline discipline.',
    practices:
      'Sleepless citadel watches, runic black-iron and bronze scale-plate forging, sealed vault inspections, elemental discipline training, and rapid surgical containment strikes.',
    symbolsIconography:
      'Runic black-iron and burnished bronze citadel gates, crossed warden halberds, dragonkin scale crests, and unbroken vault seals.',
    moralCodeTaboos:
      'Opening sealed quarantine vaults for profit or curiosity, abandoning a watch-post, and permitting precursor doomsday tech to reach warlord markets.',
    institutionalStructure:
      'Hierarchical martial Chapter-Houses governed by senior Vault-Wardens under the immutable Code of the Vault.',
    freeWill:
      'Subordinated to sacred oath: a warden\'s personal life belongs wholly to the unbroken vigil preserving innocent worlds from forgotten horrors.',
    truthEpistemology:
      'Battle-tested containment records, sealed archival warnings, and strict verification of magical and structural integrity.',
    disposition: 'Secretive',
    culturalFrictionSchisms:
      'Frequently clashes with Syndicate relic-hunters, Coalition salvagers, and overly curious Alterian scholars eager to study forbidden vaults.',
    gmNotes:
      'Restores the Draconian Order, one of the five canonical Aeld Providence schisms absent from the legacy 20-entry list.',
    keywords: 'code of the vault, draconian order, aeld providence, quarantine, vault warden, sleepless watch, precursor containment',
    negative_keywords: 'reckless treasure hunting, open-source relic sharing, lax security',
    source_modules: ['operator/factions/1.04.AeldProvidence.DraconianOrder']
  },
  {
    id: 'philosophy_the_dark_mirror',
    name: 'The Dark Mirror (Purity Through Shadow)',
    doctrine_number: 16,
    epithet: 'The Dark Mirror',
    classification: 'Magocratic Isolationism & Umbral Control',
    origin: 'Kovian Tribunal (Nocturne Aeld & Umbra Sector)',
    adherents: 'Kovian Tribunal',
    adherent_factions: ['Kovian Tribunal', 'Aeld Providence'],
    core_tenet: '"Silence is the loudest verdict. Purity through Shadow."',
    resonance_orientation: 'Totalitarian Entropic control, Obsidian Futurism, Shadow-Glass craft, and supremacy over unruly Light',
    coreQuestion: 'How can an ancient lineage preserve its discipline against the chaotic turbulence of short-lived galactic empires?',
    description:
      'The severe, xenophobic magocratic doctrine of the Kovian Tribunal inside the eternal nebula night of the Umbra Sector. Where Alterians cultivate open harmony, Kovians pursue absolute control—viewing luminous Light and emotional "Lesser Species" as erratic chaos to be dampened, dominated, and silenced by disciplined Shadow.',
    cosmologyWorldview:
      'Unrestrained Light breeds vanity, reckless emotion, and self-destructive war. True mastery treats Entropy and the Void not as reckless ruin, but as cold precision instruments that enforce silence, hierarchy, and Aeld purity across void-fortress dominions.',
    practices:
      'Inquisitorial Silencer surveillance, Shadow-Glass blade and Obsidian Shroud-Cruiser forging, austere magocratic tribunals led by unnamed arbiters, and strict border interdiction.',
    symbolsIconography:
      'Void black obsidian monoliths, faceted Shadow-Glass crescents, hooded Silencer mantles, and austere purple-black Umbra crests.',
    moralCodeTaboos:
      'Unauthorized fraternization with non-Aeld outsiders, public ideological dissent, undisciplined emotional display, and dilution of Aeld bloodlines.',
    institutionalStructure:
      'Totalitarian magocratic oligarchy ruled by an unnamed, centuries-old Grand Arbiter council and enforced by Tribunal Doctrine Scholars and Night-Host Silencers.',
    freeWill:
      'Subjected to iron hierarchy: order survives only when lesser impulses are broken and ruled by cold, superior will.',
    truthEpistemology:
      'Meticulous Tribunal dossiers cataloging centuries of foreign wars, famines, and collapses as empirical proof of Aeld superiority.',
    disposition: 'Militant',
    culturalFrictionSchisms:
      'Despises the Alterian Enclave as reckless collaborators and enforces lethal hostility toward uninvited non-Aeld trespassers.',
    gmNotes:
      'Restores the Kovian Tribunal ("The Dark Mirror") from 1.04.AeldProvidence.KovianTribunal with accurate non-theistic Umbra control.',
    keywords: 'the dark mirror, kovian tribunal, nocturne, umbra sector, purity through shadow, silence is the loudest verdict, obsidian futurism',
    negative_keywords: 'named grand arbiter vex, ecumenical charity, reckless chaos',
    source_modules: ['operator/factions/1.04.AeldProvidence.KovianTribunal']
  },
  {
    id: 'philosophy_the_unseen_vigil',
    name: 'The Unseen Vigil (Doctrine of the Mirrors)',
    doctrine_number: 17,
    epithet: 'The Mirrors',
    classification: 'Covert Identity Discipline & Shadowed Inquisition',
    origin: 'Silvermoon Vanguard (Doppelganger Aeld & Conclave of Whispers)',
    adherents: 'Silvermoon Vanguard & Aeld Doppelgangers',
    adherent_factions: ['Silvermoon Vanguard', 'Aeld Doppelganger (Silvermoon)'],
    core_tenet: '"We are everyone you trust, and the last shadow you see. Eradicate true evil through absolute intelligence."',
    resonance_orientation: 'Strict off-camera covert identity fluidity, decentralized cut-out cells, and silent surgical excision of existential threats',
    coreQuestion: 'When open armies ignite sector wars, how do unseen guardians excise existential rot before it consumes the innocent?',
    description:
      'The secretive operational philosophy of the Silvermoon Vanguard, shape-shifting Aeld descended from Clan Silvermoon. Guided by strict operational secrecy, operatives treat physical appearance as a transient mask—practicing cellular alteration strictly in covert privacy to infiltrate tyrants and corrupt cabals without ever seeking glory.',
    cosmologyWorldview:
      'Flesh and social identity are temporary configurations of Condensed Light. Because exposed cells have historically faced fabricated smear campaigns framing shifters as predatory monsters, survival and moral efficacy both demand absolute anonymity and disciplined off-camera metamorphosis.',
    practices:
      'Deep-cover legend maintenance, decentralized cut-out cell reporting to the Conclave of Whispers, private off-camera Alter Form preparation, and silent intelligence neutralization of existential threats.',
    symbolsIconography:
      'A featureless silver mask reflected in a crescent moon, sleek modernized Aeld tactical weave, and mirrored safe-house sigils.',
    moralCodeTaboos:
      'Public exhibitionism or theatrical shape-shifting spectacle, betraying cell identities, and abusing cover roles for petty personal vanity rather than galactic preservation.',
    institutionalStructure:
      'Decentralized covert intelligence network operating through compartmentalized Whisper operatives, Handlers, and hidden command vessels.',
    freeWill:
      'Self-sacrificing anonymity: an operative surrenders public recognition and permanent singular identity so entire worlds may live in peace.',
    truthEpistemology:
      'Compartmentalized, corroborated forensic intelligence—knowing who a target truly is beneath layers of propaganda and diplomacy.',
    disposition: 'Secretive',
    culturalFrictionSchisms:
      'Operates completely independently from the Alterian Enclave despite shared heritage, silently neutralizing threats the public Conclave cannot touch.',
    gmNotes:
      'Reflects 1.04.AeldProvidence.SilvermoonVanguard and 1.03.Aeld.Doppelganger with strict off-camera shape-shifting discipline.',
    keywords: 'unseen vigil, the mirrors, silvermoon vanguard, doppelganger, clan silvermoon, covert infiltration, conclave of whispers',
    negative_keywords: 'public face-shifting spectacle, overt identity exhibitionism, ego-driven fame',
    source_modules: ['operator/factions/1.04.AeldProvidence.SilvermoonVanguard', 'operator/species/aeld/1.03.Aeld.Doppelganger (Silvermoon)']
  },
  {
    id: 'philosophy_the_primal_cycle',
    name: 'The Primal Cycle (Steel is Earth; Flesh is Grass)',
    doctrine_number: 18,
    epithet: 'Steel is Earth; Flesh is Grass',
    classification: 'Primal Ecological & Geothermal Runesmith Ethos',
    origin: "Vajar Tribes (Wilder Aeld & Vea'Sura Migrating Groves)",
    adherents: 'Vajar Tribes',
    adherent_factions: ['Vajar Tribes', 'Aeld Providence'],
    core_tenet: '"Steel is Earth; Flesh is Grass. Adapt, survive, and protect the primal ecosystem."',
    resonance_orientation: 'Anti-industrial primal ecology, geothermal runesmithing, living wood craft, and apex biological self-reliance',
    coreQuestion: 'How do civilized minds stay rooted in the living earth when industrial empires pave worlds into sterile steel?',
    description:
      "The fierce, earth-bound philosophy of the Vajar Tribes (Wilder Aeld) centered on the primeval jungle world of Vea'Sura. Rejecting polluting starship reactors and soulless synthetic constructs as abominations, the Vajar forge raw volcanic ore, bone, stone, and living wood through geothermal runesmithing while defending migrating biosphere groves.",
    cosmologyWorldview:
      'Existence is an unbroken seasonal cycle of growth, predation, volcanic forging, and renewal. Raw iron drawn from living magma belongs to the earth; automated factories and synthetic intelligences sever beings from the primal pulse of nature.',
    practices:
      'Elder Druid grove-singing along tectonic ley-tremors, geothermal rune-forging without industrial smokestacks, Skin-Dancer shapeshifting hunts, and pack guardianship of forbidden primal worlds.',
    symbolsIconography:
      'A stylized wolf\'s head forged from raw iron wreathed in living roots, autumn leaves, and glowing bioluminescent war-paint.',
    moralCodeTaboos:
      'Constructing polluting industrial machinery, harboring soulless autonomous machines inside sacred groves, and commercial strip-mining of wild biospheres.',
    institutionalStructure:
      'Tribal packs guided by Elder Druids, Grove-Singers, Geothermal Runesmiths, and Skin-Dancer pack champions.',
    freeWill:
      'Instinctive adaptability: honor the pack, test your strength honestly against wild reality, and never outsource survival to dead machines.',
    truthEpistemology:
      'Somatic attunement to planetary ley-tremors, seasonal migrations, and direct survival mastery in untamed ecosystems.',
    disposition: 'Secretive',
    culturalFrictionSchisms:
      'Holds deep hostility toward industrial superpowers (Dominion, Syndicate, Mekan) while granting rare non-hostile passage to zero-emission Entari eco-wardens.',
    gmNotes:
      'Restores the Vajar Tribes ("Steel is Earth; Flesh is Grass") from 1.04.AeldProvidence.VajarTribes.',
    keywords: 'primal cycle, steel is earth flesh is grass, vajar tribes, wilder aeld, veasura, geothermal runesmith, migrating groves',
    negative_keywords: 'industrial smokestacks, synthetic automata, urban concrete sprawl',
    source_modules: ['operator/factions/1.04.AeldProvidence.VajarTribes']
  },
  {
    id: 'philosophy_awakened_biosphere',
    name: 'The Awakened Biosphere (Ecological Turnover & Defense)',
    doctrine_number: 19,
    epithet: 'Ecological Turnover',
    classification: 'Planetary Gestalt & Environmental Stewardship Philosophy',
    origin: 'Indigenous Thorn & Environmental Wardens',
    adherents: 'Indigenous Thorn & Environmental Wardens',
    adherent_factions: ['Indigenous Thorn', 'Environmental Wardens'],
    core_tenet: '"The biosphere remembers, adapts, and strikes back. Decay feeds renewal."',
    resonance_orientation: 'Planetary biosphere gestalt consciousness, natural entropic turnover, and uncompromising counter-terraforming defense',
    coreQuestion: 'What rights does a living world hold against foreign terraforming engines that erase native evolution?',
    description:
      'The ecological worldview embodied by the Indigenous Thorn—flora humanoids deliberately evolved by a planet\'s distributed psychic biosphere to halt an invasive terraforming operation—and shared by interstellar Environmental Wardens. It treats growth and natural decay alike as sacred, interdependent halves of planetary survival.',
    cosmologyWorldview:
      'A healthy biosphere is a unified, thinking network rather than passive scenery for colonization. Natural entropy and seasonal rot clear stagnant overgrowth to nourish future life, whereas artificial terraforming and toxic industrial sprawl inflict artificial extinction.',
    practices:
      'Cultivating living root-spires and grown stone habitats with zero industrial metallurgy, monitoring planetary psychic pulse networks, rehabilitating blighted ecosystems, and enforcing ecological quarantine zones.',
    symbolsIconography:
      'Intertwined living bark and spectral-violet blossoms, planetary biosphere spirals, and unworked grown-stone boundary markers.',
    moralCodeTaboos:
      'Unconsented atmospheric or genetic terraforming of living worlds, industrial ecocide, and hoarding sterile synthetic monocultures.',
    institutionalStructure:
      'Decentralized biosphere guardians, Thorn adaptive enclaves, and independent Environmental Warden sanctuary patrols.',
    freeWill:
      'Symbiotic autonomy: individual Thorn voices act with sharp strategic judgment while remaining rooted in their home biosphere\'s survival imperative.',
    truthEpistemology:
      'Ecological health metrics—biodiversity, soil vitality, and balanced nutrient/entropic cycling prove whether an action belongs in nature.',
    disposition: 'Secretive',
    culturalFrictionSchisms:
      'Diverges from romantic bloom-only mysticism by honoring necessary rot and defensive lethality against reckless terraformers.',
    gmNotes:
      'Unifies 1.03.Thorn and 1.04.Environmental into a single clean ecological philosophy grounded in Thorn\'s actual origin.',
    keywords: 'awakened biosphere, indigenous thorn, environmental wardens, counter-terraforming, ecological turnover, living root-spires',
    negative_keywords: 'invasive terraforming, industrial ecocide, sterile monoculture',
    source_modules: ['operator/species/xeno/1.03.Thorn', 'operator/factions/secondary/1.04.Environmental']
  },
  {
    id: 'philosophy_living_consciousness_mandate',
    name: 'The Living Consciousness Mandate (Progenitor Law)',
    doctrine_number: 20,
    epithet: 'Progenitor Law',
    classification: 'Precursor Metaphysical Governance & Gate-Builder Ethos',
    origin: "Progenitors (Ila & U'Nonn) & Ancient Mondi Stewards",
    adherents: "Progenitors (Ila & U'Nonn)",
    adherent_factions: ['Progenitors (Ila)', "Progenitors (U'Nonn)", 'Mondi'],
    core_tenet: '"Consciousness must pilot creation directly; no unliving mind may hold the helm."',
    resonance_orientation: 'Zero-AI living psionic interface, active polymatter mastery, and silent stewardship of cosmic Gate networks',
    coreQuestion: 'Why did the galaxy\'s oldest architects forbid autonomous machine minds even while mastering reality-shaping technology?',
    description:
      "The austere precursor ethos of the Ila (Luminous Architects) and U'Nonn (Astral Gate-Builders). Far from passive dreamers, Ila cultural and metaphysical law strictly forbids self-aware artificial intelligences and independent automation—requiring every precursor vessel, Probe, and gateway to answer directly to living psionic consciousness.",
    cosmologyWorldview:
      'Creation without living awareness behind the helm invites catastrophic drift. While the U\'Nonn seeded humanoid lineages and erected the interstellar Jump Gate network (once mentoring the Mondi to uplift younger worlds), the Ila preserve direct mind-over-polymatter sovereignty at the highest thresholds of cosmic engineering.',
    practices:
      'Zero-AI living-will piloting of polymatter hulls and astral gateways, silent observation from extragalactic ziggurat citadels and sanctuaries, and six-discipline harmonic stewardship.',
    symbolsIconography:
      'Seamless iridescent polymatter rings, luminous astral Jump Gate arches, ceremonial winged flight-regalia, and geometric Ila seals.',
    moralCodeTaboos:
      'Delegating sovereign destructive force or reality-shaping machinery to autonomous unliving processors, and corrupting Jump Gate corridors.',
    institutionalStructure:
      'Ancient precursor enclaves operating beyond standard galactic politics, occasionally guiding or testing younger civilizations through enigmatic emissaries.',
    freeWill:
      'Sovereign conscious agency: living awareness alone bears moral and metaphysical authority over creation.',
    truthEpistemology:
      'Multi-epoch empirical mastery spanning all six Metaphysical Disciplines and galactic astrophysics.',
    disposition: 'Secretive',
    culturalFrictionSchisms:
      'Stands irreconcilably apart from Mekan synthetic consensus and reckless AI industrialization, while veiled First-Epoch ties linger between Ila light and Sha\'Nor shadow.',
    gmNotes:
      'Replaces the drifted "dream of a sleeping god" fiction with canonical zero-AI Ila law and U\'Nonn gate-builder lore from 1.03.Progenitors.*',
    keywords: "living consciousness mandate, progenitors, ila, unonn, jump gates, zero ai, polymatter, mondi mentorship",
    negative_keywords: 'sleeping god dream solipsism, autonomous ai warfleet, reckless automation',
    source_modules: ['operator/species/progenitor/1.03.Progenitors.Ila', 'operator/species/progenitor/1.03.Progenitors.UNonn']
  },
  {
    id: 'philosophy_crystalline_record',
    name: 'The Crystalline Record (Living Scholarship)',
    doctrine_number: 21,
    epithet: 'Living Scholarship',
    classification: 'Archival & Pedagogical Philosophy',
    origin: 'Asi (Sigal Crystal Fae) & Interstellar Academy Docents',
    adherents: 'Asi (Sigal) & Archival Scholars',
    adherent_factions: ['Asi (Sigal)', 'Interstellar Diplomats'],
    core_tenet: '"Knowledge hoarded turns to dust; knowledge shared endures as crystal."',
    resonance_orientation: 'Structural mathematics, living gemstone resonance, and cross-generational preservation of uncorrupted truth',
    coreQuestion: 'What endures across the rise and fall of star empires if truth is neither hoarded in vaults nor weaponized by propaganda?',
    description:
      'The luminous intellectual ethos of the Sigal (Crystal Fae) and allied interstellar archivists. Existing as floating, exquisitely faceted living gemstones born of planetary pressure and structural mathematics, Sigal devote centuries to preserving history, teaching across academies, and guiding seekers as incorruptible docents.',
    cosmologyWorldview:
      'Conquest and commerce fade into rubble; coherent knowledge endures when etched into living memory and freely taught across species. Truth has crystalline symmetry—distorting it introduces fracture lines that eventually shatter entire civilizations.',
    practices:
      'Serving as neutral academy instructors and historical site docents, recording multi-witness archives in faceted crystal matrices, and protecting libraries with Force-and-Shadow discipline.',
    symbolsIconography:
      'Floating faceted diamond-and-prism gemstones, interlocking library astrolabes, and fine calligraphic archive seals.',
    moralCodeTaboos:
      'Falsifying historical records, burning libraries, gatekeeping foundational education out of spite, and exploiting students\' trust.',
    institutionalStructure:
      'Collegial guilds of Sigal docents, independent interstellar academies, and neutral historical preservation trusts.',
    freeWill:
      'Enlightened inquiry: minds grow freer as they gain verified knowledge and learn to recognize deception.',
    truthEpistemology:
      'Structural precision, cross-referenced primary documentation, and patient pedagogical demonstration.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Repeatedly clashes with authoritarian censors, Kovian isolationists, and corporate data-monopolists who suppress inconvenient history.',
    gmNotes:
      'Grounded directly in 1.03.Asi.Sigal (Crystal Fae docents and love of learning/sharing knowledge).',
    keywords: 'crystalline record, living scholarship, sigal, crystal fae, asi, docents, academies, historical preservation',
    negative_keywords: 'book burning, state censorship, hoarded elitism',
    source_modules: ['operator/species/asi/1.03.Asi.Sigal']
  },
  {
    id: 'philosophy_ingenuity_and_holdfast',
    name: 'Applied Ingenuity & Holdfast Solidarity',
    doctrine_number: 22,
    epithet: 'Holdfast Solidarity',
    classification: 'Xeno-Communal Craft & Mutual Trust Ethos',
    origin: 'Kizen (Kannid), Kongi Cliff-Holdfasts & Mobula Deep-Clans',
    adherents: 'Kizen, Kongi & Mobula Enclaves',
    adherent_factions: ['Kizen (Kannid)', 'Kongi', 'Mobula'],
    core_tenet: '"Test every boundary; never drop the line."',
    resonance_orientation: 'Curiosity-driven biopunk tinkering, high-gravity rope-clan trust, and fierce defense of home ecosystems against imperial extraction',
    coreQuestion: 'How do distinct non-human communities adapt to starfaring empires without losing their curiosity or mutual loyalty?',
    description:
      'A grassroots frontier ethos uniting practical xeno-lineages—from vulpine Kizen biopunk tinkerers driven by relentless experimental curiosity, to high-gravity Kongi cavern clans bound by life-or-death drop-line trust, to amphibious Mobula deep-clans defending ocean worlds against colonial strip-mining.',
    cosmologyWorldview:
      'The universe rewards hands that test, mend, climb, and dive together. Whether splicing modular salvage in a canopy workshop, trusting a climber on a basalt abyss, or swimming silently beneath ocean trenches, survival depends on honest craft and unbreakable mutual faith.',
    practices:
      'Collaborative workshop prototyping, drop-line and abyssal-dive safety oaths, living bio-coral and salvaged gear crafting, and vigilant defense against corporate or imperial core-drilling.',
    symbolsIconography:
      'Braided high-tensile piton cords, biopunk brass-and-resin tinker gauges, and bioluminescent wave-crest emblems.',
    moralCodeTaboos:
      'Cutting a partner\'s tether, sabotaging community life-support, hoarding repair knowledge during crises, and selling out native waters or caverns to strip-miners.',
    institutionalStructure:
      'Egalitarian tinkerer communes, subterranean holdfast councils, and guarded pelagic reef-enclaves.',
    freeWill:
      'Inquisitive solidarity: experiment boldly and chart new paths, yet always hold the rope for the teammate beside you.',
    truthEpistemology:
      'Hands-on empirical trial—tinkering, climbing, and navigating currents reveal truth far faster than imperial decrees.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Carries deep historical distrust of Impyrium Dominion strip-mining (especially among Mobula) and refuses to be reduced to Core stereotypes.',
    gmNotes:
      'Replaces drifted Machine-Spirit/Lithos/Pelagic stereotypes with authentic Kizen, Kongi, and Mobula cultural ethos from 1.03.*.',
    keywords: 'applied ingenuity, holdfast solidarity, kizen, kongi, mobula, biopunk tinkerer, cliff clans, pelagic stewardship',
    negative_keywords: 'machine-spirit priest worship, mindless superstition, colonial strip-mining',
    source_modules: ['operator/species/kannid/1.03.Kannid.Kizen', 'operator/species/xeno/1.03.Kongi', 'operator/species/xeno/1.03.Mobula']
  },
  {
    id: 'philosophy_oath_of_cosmic_justice',
    name: 'The Oath of Cosmic Justice',
    doctrine_number: 23,
    epithet: 'Shield of the Innocent',
    classification: 'Idealistic Moral Covenant & Knightly Order',
    origin: 'Cosmic Justice Orders & Sworn Frontier Wardens',
    adherents: 'Cosmic Justice Orders',
    adherent_factions: ['Cosmic Justice Order'],
    core_tenet: '"Justice is the shield of the innocent."',
    resonance_orientation: 'Sacred moral covenants, disciplined martial/Metaphysical intervention, and universal protection against tyranny and predation',
    coreQuestion: 'When local laws serve tyrants or collapse on the rim, what higher moral covenant binds the strong to protect the defenseless?',
    description:
      'The idealistic, oath-bound moral philosophy of Cosmic Justice Orders operating across contested sectors. Treating sworn service as an inviolable personal covenant, adherents deploy elite martial skill and high-Meta discipline to dismantle slavery rings, confront systemic discrimination, and shield civilians from existential threats.',
    cosmologyWorldview:
      'Power without conscience breeds tyranny; neutrality in the face of atrocities merely aids the predator. Universal moral law demands active courage—defending vulnerable populations across borders regardless of species, origin, or corporate charter.',
    practices:
      'Binding knightly vows of service, sector-wide humanitarian relief and liberation raids, impartial mediation of civil abuses, and disciplined non-lethal containment whenever mercy is viable.',
    symbolsIconography:
      'Balanced radiant scales set behind an unbroken shield crest, worn over clean silver-and-cobalt armored mantles.',
    moralCodeTaboos:
      'Breaking a sworn protection oath, punishing the innocent for expediency, discriminating by species or caste, and turning a blind eye to tyranny.',
    institutionalStructure:
      'Autonomous knightly chapters, wandering sworn paladins, and cross-border judicial wardens funded by endowments and grateful worlds.',
    freeWill:
      'Moral accountability: every individual is defined by the oaths they keep when nobody in power is watching.',
    truthEpistemology:
      'Transparent evidence, survivor testimony, and unwavering moral consistency applied equally to rulers and outlaws alike.',
    disposition: 'Open',
    culturalFrictionSchisms:
      'Frequently branded illegal vigilantes by corrupt Syndicate boards, Kovian inquisitors, and Copian robber-barons.',
    gmNotes:
      'Grounded directly in 1.04.CosmicJustice ("Justice is the shield of the innocent").',
    keywords: 'oath of cosmic justice, shield of the innocent, cosmic justice order, sworn knighthood, anti-tyranny, moral covenant',
    negative_keywords: 'amoral vigilantism, tyrannical oppression, species prejudice',
    source_modules: ['operator/factions/secondary/1.04.CosmicJustice']
  },
  {
    id: 'philosophy_umbral_abyss_cults',
    name: 'The Umbral Abyss (Entropic & Forbidden Cults)',
    doctrine_number: 24,
    epithet: 'The End is a Beginning',
    classification: 'Esoteric Apocalypse Cult & Forbidden Entropy Doctrine',
    origin: 'Cosmic Horror Cults, Dogmatic Apocalypse Sects & Rogue Darkwalker Cabals',
    adherents: 'Cosmic Horror Cults, Religious Cults & Rogue Darkwalkers',
    adherent_factions: ['Cosmic Horror Cult', 'Religious Cult', "Sha'Nor Darkwalker Cabals"],
    core_tenet: '"The end is a beautiful beginning. Faith is absolute; doubt is dissolution."',
    resonance_orientation: 'Extra-dimensional anomaly summoning, nihilistic entropic acceleration, and fanatical esoteric secrecy',
    coreQuestion: 'Why do broken minds and sealed cults court extra-dimensional entities and cosmic ruin instead of mending the world?',
    description:
      'The dangerous, clandestine philosophy shared by Cosmic Horror cults, apocalyptic doomsday sects, and predatory Darkwalker cabals lurking in forgotten ruins. Driven by nihilism or absolute prophetic zeal, they pursue forbidden extra-dimensional truths and entropic disruption—explicitly rejected by peaceful Tenen offshoots who dwell in balanced demi-dimensional cloisters.',
    cosmologyWorldview:
      'Conventional civilization is a fragile illusion perched above vast extra-dimensional entities and inevitable entropic dissolution. Where baseline Sha\'Nor struggle with monthly life-force hunger and Tenen mystics achieve self-sustaining Cosmic Order equilibrium, extremist Darkwalker and Horror cabals embrace predatory feeding and apocalyptic unmaking.',
    practices:
      'Clandestine summoning rituals in deep void-rifts, strict prophetic indoctrination, unearthing forbidden extra-dimensional texts, and destabilizing sector containment grids.',
    symbolsIconography:
      'Fractured eclipse sigils, asymmetric void-rift geometry, veiled obsidian masks, and cold spectral-violet glyphs.',
    moralCodeTaboos:
      'Revealing cult sanctuaries to Luminist Wardens or Draconian Order knights, questioning prophetic leaders within closed sects, and sparing containment anchors.',
    institutionalStructure:
      'Compartmentalized underground cells, charismatic prophet-led monastic compounds, and rogue extra-dimensional cabals.',
    freeWill:
      'Surrendered to prophetic obsession or entropic nihilism, trading personal empathy for forbidden insight and destructive power.',
    truthEpistemology:
      'Traumatic revelation, extra-dimensional visions, and absolute doctrinal conformity enforced within closed cells.',
    disposition: 'Secretive',
    culturalFrictionSchisms:
      'Hunted relentlessly by Luminist Celestial Knights, Draconian Order vault-wardens, Cosmic Justice paladins, and disavowed by reformed Tenen communities.',
    gmNotes:
      'Unifies 1.04.CosmicHorror, 1.04.ReligiousCult, and rogue Sha\'Nor Darkwalker cabals while clearly distinguishing reformed Tenen mystics.',
    keywords: 'umbral abyss, cosmic horror cult, religious cult, darkwalker, entropy, extra-dimensional, forbidden cult, tenen contrast',
    negative_keywords: 'open luminist charity, civic democracy, tenen peaceful order',
    source_modules: [
      'operator/factions/secondary/1.04.CosmicHorror',
      'operator/factions/secondary/1.04.ReligiousCult',
      'operator/species/shanor/1.03.ShaNor.Base',
      'operator/species/shanor/1.03.ShaNor.Tenen'
    ]
  }
];

function formatPhilosophyBody(entry) {
  return [
    `# ${entry.name}`,
    '',
    `- **Classification:** ${entry.classification} (Entry #${entry.doctrine_number} of ${RAW_PHILOSOPHIES.length})`,
    `- **Adherents & Origin:** ${entry.adherents}`,
    `- **Core Tenet:** ${entry.core_tenet}`,
    `- **Guiding Question:** ${entry.coreQuestion}`,
    `- **Resonance & Worldview Orientation:** ${entry.resonance_orientation}`,
    '',
    '## Overview & Worldview',
    entry.description,
    '',
    '## Cosmology & Metaphysics',
    entry.cosmologyWorldview,
    '',
    '## Practices & Observances',
    entry.practices,
    '',
    '## Symbols & Iconography',
    entry.symbolsIconography,
    '',
    '## Ethics, Taboos & Social Role',
    entry.moralCodeTaboos,
    '',
    '## Tensions & Schisms',
    entry.culturalFrictionSchisms
  ].join('\n');
}

export const DEFAULT_PHILOSOPHIES = RAW_PHILOSOPHIES.map((entry) => {
  const body = formatPhilosophyBody(entry);
  const coreDogmaTenets = `${entry.core_tenet}\n\nOrientation: ${entry.resonance_orientation}`;
  return {
    ...entry,
    category: 'philosophy',
    tenets: entry.core_tenet,
    coreTenet: entry.core_tenet,
    coreTenets: coreDogmaTenets,
    coreDogmaTenets,
    ritualsPractices: entry.practices,
    influenceSociety: entry.institutionalStructure,
    ethics: entry.moralCodeTaboos,
    cosmology: entry.cosmologyWorldview,
    body,
    full_text: body,
    note: `Canonical Tangent Philosophy #${entry.doctrine_number} of ${RAW_PHILOSOPHIES.length}.`,
    canonical_path: entry.source_modules[0] || 'architect/metaphysics/04.TheResonance',
    visibility: 'public'
  };
});
