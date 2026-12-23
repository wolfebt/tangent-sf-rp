export const ADE_CONSOLIDATED_LOREBOOK_FIELDS = {
    oneLinePitch: { type: 'textarea', label: 'One-Line Pitch / Core Hook' },
    primaryTriggers: { type: 'tags', label: 'Primary Trigger Keywords' },
    secondaryTriggers: { type: 'tags', label: 'Secondary Trigger Keywords (AND)' },
    triggerRegex: { type: 'text', label: 'Advanced Regex Pattern' },
    loreSnippet: { type: 'textarea', label: 'Dynamic Lorebook Injection Snippet' },
    injectionPriority: { type: 'number', label: 'Injection Priority (1-10)', default: 5 },
    conditionExpression: { type: 'text', label: 'Story Flag Gate Condition' },
    alwaysActive: { type: 'boolean', label: 'Always Active (Pin to Context)' }
};

export const ADE_CONSOLIDATED_PROPERTY_FIELDS = {
    propertySubcategory: {
        type: 'select',
        label: 'Property Subcategory',
        options: ['weaponry', 'armoring', 'augmentations', 'gear', 'mecha', 'architecture', 'technology', 'other']
    },
    functionPurpose: { type: 'textarea', label: 'Function & Operational Purpose' },
    mechanismPowerSource: { type: 'textarea', label: 'Mechanism, Power Source & Physics' },
    originHistory: { type: 'textarea', label: 'Origin, Maker & Provenance' },
    aestheticForm: { type: 'textarea', label: 'Aesthetic Form & Sensory Signature' },
    narrativeSignificance: { type: 'textarea', label: 'Narrative Significance & Plot Role' },
    limitationsCosts: { type: 'textarea', label: 'Operational Limitations, Risks & Costs' },
    societalImpact: { type: 'textarea', label: 'Societal & Strategic Impact' },
    interactiveType: {
        type: 'select',
        label: 'VTT Interactive Object Type',
        options: ['none', 'loot_chest', 'terminal', 'door', 'hazard', 'shrine', 'vehicle']
    },
    vttInteractionDC: { type: 'number', label: 'VTT Interaction / Lock / Hack DC' },
    lootTable: { type: 'textarea', label: 'Contained Loot / Data Payload' }
};

export const ADE_CONSOLIDATED_METAPHYSICS_FIELDS = {
    metaphysicsSubcategory: {
        type: 'select',
        label: 'Metaphysics Subcategory',
        options: ['invocations', 'disciplines', 'special_abilities']
    },
    manifestationSensory: { type: 'textarea', label: 'Sensory Manifestation & Resonance Signature' },
    strainBacklash: { type: 'textarea', label: 'Strain, Overchanneling & Backlash Risks' },
    originLore: { type: 'textarea', label: 'Metaphysical Origin, Phenomenon & Lore' }
};

export const categoryConfig = {
    compendium: {
        label: 'COMPENDIUM',
        viewType: 'wiki',
        hideFromMenu: true,
        fields: {
            name: { type: 'text', required: true },
            entry_type: { 
                type: 'select', 
                label: 'Entry Type', 
                options: ['General Lore', 'Core Rule', 'Game Mechanic', 'System Guide', 'Worldbuilding'], 
                default: 'General Lore' 
            },
            description: { type: 'textarea', aiEnabled: true, label: 'Description / Overview' },
            mechanic: { type: 'textarea', label: 'Mechanics (BASTION Rules)' },
            guide: { type: 'textarea', label: 'Gameplay Instructions' },
            note: { type: 'textarea', label: 'Designer / Architect Notes' },
            parent: { type: 'select', source: 'compendium', label: 'Parent Article', manageable: false },
            order: { type: 'number', label: 'Display Order', default: 0 },
        }
    },
    species: {
        label: 'SPECIES',
        viewType: 'table',
        directory_columns: ['name', 'parent_species', 'type', 'size', 'movement', 'inherent_attribute_modifiers', 'stigma', 'cp', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Name' },
            title: { type: 'text', label: 'Formal Title / Subspecies' },
            parent_species: { 
                type: 'select', 
                source: 'species_lineage',
                manageable: true,
                label: 'Lineage', 
                options: [
                    'Aeld (Elven Bloodlines)',
                    'Asi (Fey Lineages)',
                    'Aulurans (Cat Folk)',
                    'Humans (Gen-E)',
                    'Humans (Variants)',
                    'Independent Xenotypes',
                    'Kannid',
                    'Kitin (Genomatrix Collective)',
                    'Orll',
                    'Progenitors (Ancients)',
                    "Sha'Nor (Void Lineages)",
                    'Synthetics (Artificial Lifeforms)'
                ] 
            },
            description: { type: 'textarea', aiEnabled: true, label: 'Description' },
            stigma: { type: 'text', label: 'Social Stigma' },
            homeworld: { type: 'text', label: 'Homeworld' },
            tech_level: { type: 'number', label: 'Tech Level (TL)' },
            meta_level: { type: 'number', label: 'Meta Level (ML)' },
            type: { type: 'multiselect', source: 'species_type', label: 'Type', manageable: true },
            size: { 
                type: 'select', 
                source: 'species_size', 
                label: 'Size', 
                isMulti: false, 
                manageable: true,
                options: [
                    'Miniscule',
                    'Fine',
                    'Diminutive',
                    'Tiny',
                    'Small',
                    'Medium',
                    'Large',
                    'Huge',
                    'Gargantuan',
                    'Colossal',
                    'Enormous',
                    'Titanic',
                    'Super Gargantuan',
                    'Mega Colossal'
                ]
            },
            movement: { type: 'multiselect', source: 'species_movement', label: 'Movement', manageable: true },
            trait: { type: 'multiselect', source: 'trait', label: 'Traits', manageable: true },
            inherent_attribute_modifiers: { type: 'attribute_modifiers', label: 'Attribute Modifiers' },
            specific_skill_bonuses: { type: 'skill_bonuses', label: 'Skill Bonuses' },
            inherent_features: { type: 'multiselect', source: 'features', label: 'Inherent Features' },
            modifiers: { type: 'modifiers_list', label: 'Modifiers & Bonuses' },
            cp: { type: 'number', label: 'Character Points (CP)', default: 0 },
            body: { type: 'textarea', label: 'Full Lore & Profile (Markdown)', aiEnabled: true },
            note: { type: 'textarea', label: 'Architect Notes' },
            recommended_factions: { type: 'multiselect', source: 'factions', label: 'Recommended Factions', manageable: true },
            recommended_origins: { type: 'multiselect', source: 'origins', label: 'Recommended Origins', manageable: true },
            recommended_occupations: { type: 'multiselect', source: 'occupations', label: 'Recommended Occupations', manageable: true },
            recommended_skills: { type: 'multiselect', source: 'skills', label: 'Recommended Skills', manageable: true },
            recommended_features: { type: 'multiselect', source: 'features', label: 'Recommended Features', manageable: true },
            physiologyBiology: { type: 'textarea', label: 'Physiology, Anatomy & Biology' },
            cultureSociety: { type: 'textarea', label: 'Culture, Psychology & Social Norms' },
            communicationLanguage: { type: 'textarea', label: 'Communication & Language' },
            dietaryLifecycle: { type: 'textarea', label: 'Dietary Needs & Lifecycle' },
            roleInSetting: { type: 'textarea', label: 'Role in Galactic Setting' },
            keywords: { type: 'text', label: 'Guidance Keywords' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    species_lineage: {
        label: 'SPECIES LINEAGES',
        viewType: 'table',
        hideFromMenu: true,
        directory_columns: ['name', 'cp', 'base_chassis', 'inherent_traits', 'subspecies', 'stigma', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Lineage Name' },
            cp: { type: 'number', label: 'Base Heritage Cost (CP)', default: 0 },
            bp: { type: 'number', label: 'Legacy BP', default: 0 },
            base_chassis: { type: 'text', label: 'Base Chassis Type' },
            inherent_traits: { type: 'text', label: 'Base Heritage Traits & Package' },
            subspecies: { type: 'text', label: 'Canonical Subspecies & Castes' },
            stigma: { type: 'text', label: 'Default Social Stigma / Rebate' },
            tech_level: { type: 'number', label: 'Typical Tech Level (TL)', default: 3 },
            meta_level: { type: 'number', label: 'Typical Meta Level (ML)', default: 0 },
            description: { type: 'textarea', aiEnabled: true, label: 'Lineage Overview & Evolutionary Lore' },
            mechanic: { type: 'textarea', label: 'Lineage Base Heritage Mechanics' },
            body: { type: 'textarea', aiEnabled: true, label: 'Full Lineage Compendium Profile (Markdown)' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    species_type: {
        label: 'TYPES',
        viewType: 'table',
        hideFromMenu: true,
        directory_columns: ['name', 'cp', 'senses', 'immunities', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Type Name' },
            cp: { type: 'number', label: 'Character Points (CP)', default: 0 },
            bp: { type: 'number', label: 'Legacy BP', default: 0 },
            senses: { type: 'text', label: 'Senses' },
            immunities: { type: 'text', label: 'Immunities & Defenses' },
            fortification: { type: 'text', label: 'Fortification' },
            incorporeal: { type: 'text', label: 'Incorporeal' },
            traits: { type: 'text', label: 'Inherent Traits' },
            physiology: { type: 'text', label: 'Physiology' },
            description: { type: 'textarea', aiEnabled: true, label: 'Description' },
            mechanic: { type: 'textarea', label: 'Game Mechanics' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    species_size: {
        label: 'SIZES',
        viewType: 'table',
        hideFromMenu: true,
        directory_columns: ['name', 'cp', 'scaling_display', 'strength_mod', 'combat_mod', 'stealth_mod', 'height_length_range', 'weight_range', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Size Category' },
            cp: { type: 'number', label: 'Character Points (CP)', default: 0 },
            bp: { type: 'number', label: 'Legacy BP', default: 0 },
            scaling: { type: 'number', label: 'Scaling Ratio' },
            scaling_display: { type: 'text', label: 'Scaling Display' },
            strength_mod: { type: 'number', label: 'Strength Modifier' },
            combat_mod: { type: 'number', label: 'Combat Modifier' },
            stealth_mod: { type: 'number', label: 'Stealth Modifier' },
            height_length_range: { type: 'text', label: 'Height/Length Range' },
            weight_range: { type: 'text', label: 'Weight Range' },
            reach: { type: 'text', label: 'Reach' },
            description: { type: 'textarea', aiEnabled: true, label: 'Description' },
            mechanic: { type: 'textarea', label: 'Game Mechanics' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    species_movement: {
        label: 'MOVEMENTS',
        viewType: 'table',
        hideFromMenu: true,
        directory_columns: ['name', 'cp', 'speed', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Movement Mode' },
            cp: { type: 'number', label: 'Character Points (CP)', default: 0 },
            bp: { type: 'number', label: 'Legacy BP', default: 0 },
            speed: { type: 'number', label: 'Speed (ft)' },
            base_speed: { type: 'text', label: 'Speed Display / Pace' },
            description: { type: 'textarea', aiEnabled: true, label: 'Description' },
            mechanic: { type: 'textarea', label: 'Game Mechanics' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    trait: {
        label: 'SPECIES TRAITS',
        parent: 'species',
        viewType: 'table',
        directory_columns: ['name', 'cp', 'trait_tier', 'classification', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Trait Name' },
            trait_type: { type: 'select', label: 'Trait Type', options: ['Species Trait'], default: 'Species Trait' },
            trait_tier: { type: 'select', label: 'Trait Tier', options: ['Basic', 'Advanced', 'Elite'], default: 'Basic' },
            tier: { type: 'select', label: 'Legacy Tier', options: ['Basic', 'Advanced', 'Elite'], default: 'Basic' },
            classification: { type: 'select', label: 'Classification / Domain', options: ['Defensive', 'Offensive', 'Physical', 'Social', 'Trained', 'Magical/Psionic', 'Sensory', 'Mental', 'Combat', 'Movement', 'Metaphysical', 'General'] },
            type: { type: 'select', label: 'Category / Domain', options: ['Defensive', 'Offensive', 'Physical', 'Social', 'Trained', 'Magical/Psionic', 'Sensory', 'Mental', 'Combat', 'Movement', 'Meta', 'General'] },
            isPurchasable: { type: 'radio', label: 'Purchasable by Character', options: ['No', 'Yes'], default: 'No' },
            cpCost: { type: 'select', label: 'CP Cost (if Purchasable)', options: [1, 2, 4], default: 1 },
            cp: { type: 'number', label: 'Character Points (CP)', default: 1 },
            bp: { type: 'number', label: 'Legacy BP', default: 1 },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            description: { type: 'textarea', aiEnabled: true, label: 'Description' },
            mechanic: { type: 'textarea', label: 'Game Mechanics' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    factions: {
        label: 'FACTIONS',
        viewType: 'table',
        directory_columns: ['name', 'faction_type', 'archetype', 'tech_level', 'meta_level', 'prominent_species', 'description'],
        fields: {
            name: { type:'text', required: true},
            faction_type: { type: 'text', label: 'Classification / Type' },
            prominent_species: { type: 'text', label: 'Prominent Species' },
            capital_world: { type: 'text', label: 'Capital / Key World' },
            description: { type:'textarea', aiEnabled: true },
            society: { type: 'select', source: 'societies', label: 'Society & Governance Sphere', manageable: true },
            synthetic_intelligence: { type: 'select', source: 'society_synthetic_intelligence', label: 'Synthetic Intelligence Sphere', manageable: true },
            agriculture: { type: 'select', source: 'society_agriculture', label: 'Agriculture Sphere', manageable: true },
            architecture_sphere: { type: 'select', source: 'society_architecture', label: 'Architecture Sphere', manageable: true },
            biotechnology: { type: 'select', source: 'society_biotechnology', label: 'Biotechnology Sphere', manageable: true },
            commerce: { type: 'select', source: 'society_commerce', label: 'Commerce Sphere', manageable: true },
            communication: { type: 'select', source: 'society_communication', label: 'Communication Sphere', manageable: true },
            computation: { type: 'select', source: 'society_computation', label: 'Computation Sphere', manageable: true },
            devices: { type: 'select', source: 'society_devices', label: 'Devices Sphere', manageable: true },
            education: { type: 'select', source: 'society_education', label: 'Education Sphere', manageable: true },
            energy: { type: 'select', source: 'society_energy', label: 'Energy Sphere', manageable: true },
            manufacturing: { type: 'select', source: 'society_manufacturing', label: 'Manufacturing Sphere', manageable: true },
            materials: { type: 'select', source: 'society_materials', label: 'Materials Sphere', manageable: true },
            medicine: { type: 'select', source: 'society_medicine', label: 'Medicine Sphere', manageable: true },
            meta_sciences: { type: 'select', source: 'society_meta_sciences', label: 'Meta Sciences Sphere', manageable: true },
            science: { type: 'select', source: 'society_science', label: 'Science Sphere', manageable: true },
            transportation: { type: 'select', source: 'society_transportation', label: 'Transportation Sphere', manageable: true },
            weaponry_sphere: { type: 'select', source: 'society_weaponry', label: 'Weaponry Sphere', manageable: true },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers & Bonuses' },
            attitude: { type: 'textarea' },
            goals: { type: 'textarea' },
            social_strengths: { type: 'textarea' },
            social_weaknesses: { type: 'textarea' },
            archetype: { type: 'text', label: 'Archetype / Philosophy' },
            tech_level: { type: 'number', label: 'Tech Level (TL 0-5)', default: 3 },
            meta_level: { type: 'number', label: 'Meta Level (ML 0-5)', default: 0 },
            wealth_modifier: { type: 'number', min: -4, max: 8, default: 0, label: 'Wealth Modifier (-4 to +8 WS)' },
            ideology_economic: { type: 'number', min: -5, max: 5, default: 0, label: 'Ideology: Economic Axis (-5 Collectivist to +5 Corporatist)' },
            ideology_authority: { type: 'number', min: -5, max: 5, default: 0, label: 'Ideology: Authority Axis (-5 Anarchic to +5 Totalitarian)' },
            ideology_technocratic: { type: 'number', min: -5, max: 5, default: 0, label: 'Ideology: Technocratic Axis (-5 Bioconservative to +5 Transhumanist)' },
            ideology_metaphysical: { type: 'number', min: -5, max: 5, default: 0, label: 'Ideology: Metaphysical Axis (-5 Materialist to +5 Esoteric)' },
            ideology_diplomatic: { type: 'number', min: -5, max: 5, default: 0, label: 'Ideology: Diplomatic Axis (-5 Isolationist to +5 Hegemonic)' },
            skill_package: { type: 'multiselect', source: 'skills', label: 'Skill Package (Fixed 20 SP Pool)', manageable: true },
            recommended_species: { type: 'multiselect', source: 'species', label: 'Recommended Species', manageable: true },
            recommended_origins: { type: 'multiselect', source: 'origins', label: 'Recommended Origins', manageable: true },
            recommended_occupations: { type: 'multiselect', source: 'occupations', label: 'Recommended Occupations', manageable: true },
            recommended_skills: { type: 'multiselect', source: 'skills', label: 'Recommended Skills', manageable: true },
            recommended_features: { type: 'multiselect', source: 'features', label: 'Recommended Features (-1 CP)', manageable: true },
            traits: { type: 'multiselect', source: 'traits', label: 'Faction Traits', manageable: true },
            bonus_features: { type: 'multiselect', source: 'traits', label: 'Bonus Features & Faction Traits', manageable: true },
            keywords: { type: 'text', label: 'Guidance Keywords' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            colloquialisms: { type: 'text', label: 'Colloquialisms' },
            symbol_sigil: { type: 'text', label: 'Symbol / Sigil' },
            driving_mandate: { type: 'textarea', label: 'Driving Mandate' },
            motto: { type: 'text', label: 'Motto' },
            core_beliefs: { type: 'textarea', label: 'Core Beliefs' },
            social_structure: { type: 'textarea', label: 'Social Structure' },
            outsider_view: { type: 'textarea', label: 'View on Outsiders' },
            law_order: { type: 'textarea', label: 'Law & Order' },
            government_type: { type: 'text', label: 'Government Type' },
            leadership: { type: 'text', label: 'Leadership' },
            succession: { type: 'text', label: 'Succession' },
            primary_exports: { type: 'text', label: 'Primary Exports' },
            economic_model: { type: 'text', label: 'Economic Model' },
            military_doctrine: { type: 'textarea', label: 'Military Doctrine' },
            key_units: { type: 'textarea', label: 'Key Units' },
            naval_assets: { type: 'textarea', label: 'Naval Assets' },
            design_language: { type: 'textarea', label: 'Design Language' },
            architecture: { type: 'textarea', label: 'Architecture' },
            gear_aesthetic: { type: 'textarea', label: 'Gear Aesthetic' },
            lighting_mood: { type: 'textarea', label: 'Lighting / Mood' },
            image_prompt: { type: 'textarea', label: 'Image Prompt' },
            publicAgenda: { type: 'textarea', label: 'Public Agenda & Face' },
            hiddenAgenda: { type: 'textarea', label: 'Hidden Agenda & Classified Goals' },
            notableFigures: { type: 'textarea', label: 'Notable Figures & Operatives' },
            territoriesAssets: { type: 'textarea', label: 'Controlled Territories & Strategic Assets' },
            alliesEnemies: { type: 'textarea', label: 'Allies, Rivals & Diplomatic Friction' },
            plotHooks: { type: 'textarea', label: 'Campaign Plot Hooks' },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    origins: {
        label: 'ORIGINS',
        viewType: 'table',
        directory_columns: ['name', 'habitat', 'skill_points', 'society_skills', 'archetypes', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Origin Name' },
            habitat: { 
                type: 'select', 
                label: 'Habitat Classification / Biome', 
                options: [
                    'Planetary Biome',
                    'Aquatic & Oceanic',
                    'Frontier Outpost',
                    'Sanctuary & Arcane',
                    'Death World & Extreme',
                    'Industrial Heavy',
                    'Resort & Paradise',
                    'Military Stronghold',
                    'Science & Laboratory',
                    'Deep Void & Station',
                    'Sprawl & Arcology',
                    'Other'
                ],
                default: 'Planetary Biome'
            },
            society_skills: { type: 'multiselect', source: 'skills', label: 'Society Skills (Fixed 20 SP Pool)', manageable: true },
            archetypes: { type: 'multiselect', source: 'archetypes', label: 'Typical Archetypes / Roles', manageable: true },
            traits: { type: 'multiselect', source: 'traits', label: 'Origin Traits', manageable: true },
            recommended_species: { type: 'multiselect', source: 'species', label: 'Recommended Species', manageable: true },
            recommended_factions: { type: 'multiselect', source: 'factions', label: 'Recommended Factions', manageable: true },
            recommended_occupations: { type: 'multiselect', source: 'occupations', label: 'Recommended Occupations', manageable: true },
            recommended_skills: { type: 'multiselect', source: 'skills', label: 'Recommended Society Skills', manageable: true },
            recommended_features: { type: 'multiselect', source: 'features', label: 'Recommended Features (-1 CP Discount)', manageable: true },
            keywords: { type: 'tags', label: 'Positive Directives / Keywords', placeholder: 'e.g. subterranean, mining, low-gravity' },
            negative_keywords: { type: 'tags', label: 'Negative Directives / Railguards', placeholder: 'e.g. aquatic, zero-g, stealth' },
            description: { type: 'textarea', aiEnabled: true, label: 'Technical Overview & Environment' },
            full_text: { type: 'textarea', label: 'Full Rules Text & Lore (1.05 Origins.md)' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    occupations: {
        label: 'OCCUPATIONS',
        viewType: 'table',
        directory_columns: ['name', 'field', 'skill_points', 'professional_skills', 'recommended_features', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Occupation Name' },
            field: { 
                type: 'select', 
                label: 'Career Category / Field',
                options: [
                    'Arcane & Psionic',
                    'Military & Security',
                    'Corporate & Commerce',
                    'Underworld & Covert',
                    'Technical & Crafting',
                    'Academic & Science',
                    'Frontier & Exploration',
                    'Civilian & Labor',
                    'General / Other'
                ],
                default: 'General / Other'
            },
            professional_skills: { type: 'multiselect', source: 'skills', label: 'Professional Skills (Fixed 20 SP Pool)', manageable: true },
            recommended_species: { type: 'multiselect', source: 'species', label: 'Recommended Species', manageable: true },
            recommended_factions: { type: 'multiselect', source: 'factions', label: 'Recommended Factions', manageable: true },
            recommended_origins: { type: 'multiselect', source: 'origins', label: 'Recommended Origins', manageable: true },
            recommended_skills: { type: 'multiselect', source: 'skills', label: 'Recommended Professional Skills', manageable: true },
            recommended_features: { type: 'multiselect', source: 'features', label: 'Recommended Features (-1 CP Discount)', manageable: true },
            keywords: { type: 'tags', label: 'Positive Directives / Keywords', placeholder: 'e.g. covert, tactical, cybernetic' },
            negative_keywords: { type: 'tags', label: 'Negative Directives / Railguards', placeholder: 'e.g. brute force, heavy armor, primitive' },
            traits: { type: 'multiselect', source: 'traits', label: 'Occupational Traits', manageable: true },
            archetypes: { type: 'multiselect', source: 'archetypes', label: 'Associated Archetypes', manageable: true },
            description: { type: 'textarea', aiEnabled: true, label: 'Technical Overview & Career Dossier' },
            full_text: { type: 'textarea', label: 'Full Rules Text & Lore (1.06 Occupations.md)' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    archetypes: {
        label: 'ARCHETYPES',
        viewType: 'table',
        directory_columns: ['name', 'sphere', 'core_concept', 'primary_attribute', 'secondary_attribute', 'tactical_role'],
        fields: {
            name: { type: 'text', required: true, label: 'Archetype Name' },
            sphere: { 
                type: 'select', 
                label: 'Sphere / Focus', 
                options: [
                    'Sentinels (The Stabilizers)',
                    'Operatives (The Artisans)',
                    'Visionaries (The Idealists)',
                    'Savants (The Rationals)'
                ],
                required: true 
            },
            core_concept: { type: 'text', label: 'Core Concept' },
            quote: { type: 'text', label: 'Mantra / Quote' },
            primary_attribute: { 
                type: 'select', 
                label: 'Primary Attribute (+3 / 15 CP)',
                options: ['Intellect', 'Wisdom', 'Charisma', 'Strength', 'Agility', 'Stamina']
            },
            secondary_attribute: { 
                type: 'select', 
                label: 'Secondary Attribute (+2 / 10 CP)',
                options: ['Intellect', 'Wisdom', 'Charisma', 'Strength', 'Agility', 'Stamina']
            },
            essential_skills: { type: 'multiselect', source: 'skills', label: 'Essential Skills (Priority 4 Trained + 6 Novice)', manageable: true },
            signature_traits: { type: 'multiselect', source: 'traits', label: 'Signature Traits (1 CP)', manageable: true },
            traits: { type: 'multiselect', source: 'traits', label: 'Signature Traits (1 CP)', manageable: true },
            signature_features: { type: 'multiselect', source: 'traits', label: 'Signature Traits (Legacy Alias)', manageable: true },
            tactical_role: { type: 'textarea', label: 'Tactical Role & Field Operations' },
            recommended_species: { type: 'multiselect', source: 'species', label: 'Recommended Species', manageable: true },
            recommended_occupations: { type: 'multiselect', source: 'occupations', label: 'Recommended Occupations', manageable: true },
            recommended_origins: { type: 'multiselect', source: 'origins', label: 'Recommended Origins', manageable: true },
            recommended_factions: { type: 'multiselect', source: 'factions', label: 'Recommended Factions', manageable: true },
            recommended_skills: { type: 'multiselect', source: 'skills', label: 'Recommended Skills', manageable: true },
            recommended_features: { type: 'multiselect', source: 'features', label: 'Recommended Features', manageable: true },
            bp_chassis: { type: 'number', label: 'Chassis Allocation Budget (CP)', default: 80 },
            description: { type: 'textarea', aiEnabled: true, label: 'Full Description & Flavor' },
            full_text: { type: 'textarea', label: 'Full Rules Text & Lore (1.02 Archetypes.md)' },
            note: { type: 'textarea', label: 'Architect Notes' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' }
        }
    },
    skills: {
        label: 'SKILLS',
        viewType: 'table',
        directory_columns: ['name', 'type', 'subtype', 'governing_attribute', 'description'],
        fields: {
            name: { type:'text', required: true},
            type: { type: 'select', options: ['mental', 'physical', 'social', 'combat', 'meta'], required: true },
            subtype: { type: 'select', options: ['core', 'discipline', 'knowledge', 'vocation', 'manipulation', 'expression', 'archaic', 'modern', 'advanced'] },
            governing_attribute: { type: 'text', label: 'Governing Ability / Attribute' },
            specialties: { type: 'text', label: 'Skill Specialties (1 CP / Rank)' },
            is_specialization: { type: 'boolean', label: 'SPECIALIZATION' },
            base_skill: { type: 'select', source: 'skills', label: 'BASE SKILL' },
            description: { type:'textarea', aiEnabled: true, label: 'Canonical Skill Description' },
            mechanic: { type: 'textarea', label: 'Mechanics & Specialties (1.07 Skills)' },
            full_text: { type: 'textarea', label: 'Full Canonical Rulebook Entry (1.07 Skills.md)' },
            recommended_tl: { type: 'multiselect', source: 'technology', label: 'Recommended Tech Level (TL)', manageable: true },
            recommended_ml: { type: 'multiselect', source: 'meta_level', label: 'Recommended Meta Level (ML)', manageable: true },
            tech_level: { type: 'select', label: 'Tech Level', options: [0, 1, 2, 3, 4, 5] },
            meta_level: { type: 'select', label: 'Meta Level', options: [0, 1, 2, 3, 4, 5] },
            keywords: { type: 'text', label: 'Guidance Keywords (+Weight in AI)' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards (-Weight / Exclusions)' },
            note: { type: 'textarea' }
        }
    },
    features: {
        label: 'FEATURES',
        viewType: 'table',
        directory_columns: ['name', 'type', 'prerequisites', 'description', 'cp'],
        fields: {
            name: { type:'text', required: true},
            type: { type: 'select', options: ['ability', 'combat', 'discipline', 'general', 'karma', 'skill', 'special'] },
            cp: { type: 'number', label: 'Character Point (CP) Cost', default: 3 },
            prerequisites: { type: 'text', label: 'Prerequisites (1.08 Features)' },
            description: { type:'textarea', aiEnabled: true, label: 'Canonical Feature Description' },
            mechanic: { type: 'textarea', label: 'Mechanics & Benefit (1.08 Features)' },
            rules: { type: 'textarea', label: 'Special Rules & Notes' },
            full_text: { type: 'textarea', label: 'Full Canonical Rulebook Entry (1.08 Features.md)' },
            recommended_tl: { type: 'multiselect', source: 'technology', label: 'Recommended Tech Level (TL)', manageable: true },
            recommended_ml: { type: 'multiselect', source: 'meta_level', label: 'Recommended Meta Level (ML)', manageable: true },
            keywords: { type: 'text', label: 'Guidance Keywords (+Weight in AI)' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards (-Weight / Exclusions)' },
            tech_level: { type: 'select', label: 'Tech Level', options: [0, 1, 2, 3, 4, 5] },
            meta_level: { type: 'select', label: 'Meta Level', options: [0, 1, 2, 3, 4, 5] },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true},
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            note: { type: 'textarea' },
            multi: { type: 'boolean', label: 'Multi' },
            staged: { type: 'boolean', label: 'Staged' }
        }
    },
    traits: {
        label: 'TRAITS',
        viewType: 'table',
        directory_columns: ['name', 'trait_type', 'classification', 'cp', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Trait Name' },
            trait_type: {
                type: 'select',
                label: 'Trait Pillar / Source',
                options: ['Origin Trait', 'Occupational Trait', 'Archetype Trait', 'Faction Trait'],
                default: 'Origin Trait',
                required: true
            },
            classification: {
                type: 'select',
                label: 'Classification / Domain',
                options: ['General', 'Social', 'Mental', 'Physical', 'Combat', 'Technical', 'Metaphysical'],
                default: 'General'
            },
            trait_tier: {
                type: 'select',
                label: 'Trait Tier',
                options: ['Pillar (1 CP)', 'Origin (1 CP)', 'Occupational (1 CP)', 'Faction (1 CP)', 'Archetype Signature (1 CP)'],
                default: 'Pillar (1 CP)'
            },
            cp: { type: 'number', label: 'Character Point (CP) Cost', default: 1 },
            bp: { type: 'number', label: 'Legacy BP', default: 1 },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            description: { type: 'textarea', aiEnabled: true, label: 'Canonical Trait Description' },
            mechanic: { type: 'textarea', label: 'Mechanics & Benefit' },
            rules: { type: 'textarea', label: 'Special Rules & Notes' },
            keywords: { type: 'text', label: 'Guidance Keywords (+Weight in AI)' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards (-Weight / Exclusions)' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    augmentation_type: {
        label: 'AUGMENTATION TYPES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    body_location: {
        label: 'BODY LOCATIONS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    disciplines: {
        label: 'DISCIPLINES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            metafocus_skills: { type: 'multiselect', source: 'skills', label: 'Metafocus Skills', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            ...ADE_CONSOLIDATED_METAPHYSICS_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    disadvantages: {
        label: 'DISADVANTAGES',
        viewType: 'table',
        directory_columns: ['name', 'disadvantage_type', 'classification', 'description', 'cp'],
        fields: {
            name: { type:'text', required: true},
            disadvantage_type: {
                type: 'select',
                label: 'Disadvantage Type',
                options: ['Personal Hindrance', 'Species Disadvantage', 'Quirk'],
                default: 'Personal Hindrance'
            },
            classification: {
                type: 'select',
                label: 'Severity / Classification',
                options: ['Minor', 'Major', 'Severe'],
                default: 'Minor'
            },
            cp_granted: { type: 'number', label: 'CP Granted / Rebate', default: 1 },
            description: { type:'textarea', aiEnabled: true},
            tech_level: { type: 'select', label: 'Tech Level', options: [0, 1, 2, 3, 4, 5] },
            meta_level: { type: 'select', label: 'Meta Level', options: [0, 1, 2, 3, 4, 5] },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            cp: { type: 'number', label: 'CP Rebate', default: 1 },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' }
        }
    },
    modular_characters: {
        label: 'MODULAR CHARACTERS',
        viewType: 'table',
        subItems: ['modular_characters', 'companions'],
        directory_columns: ['name', 'threatTier', 'competencyRole', 'designation', 'bossType'],
        fields: {
            name: { type: 'text', required: true, label: 'Operator / Archetype Name' },
            threatTier: { type: 'number', label: 'Threat Tier (0-20)' },
            role: {
                type: 'select',
                label: 'Canonical MCM Role',
                options: [
                    'Tank', 'Juggernaut', 'Duelist', 'Ranger', 'Sniper', 'Skirmisher',
                    'Tactician', 'Saboteur', 'Adept', 'Controller', 'Psion',
                    'Socialite / Envoy / Broker', 'Spy', 'Healer', 'Biochemist / Combat Medic',
                    'Scholar', 'Pathfinder',
                    'Bruiser', 'Striker', 'Assassin', 'Gunslinger', 'Blaster', 'Buffer', 'Commander', 'Summoner'
                ]
            },
            competencyRole: { 
                type: 'select', 
                label: 'Competency Role',
                options: [
                    'Tank', 'Juggernaut', 'Duelist', 'Ranger', 'Sniper', 'Skirmisher',
                    'Tactician', 'Saboteur', 'Adept', 'Controller', 'Psion',
                    'Socialite / Envoy / Broker', 'Spy', 'Healer', 'Biochemist / Combat Medic',
                    'Scholar', 'Pathfinder',
                    'Bruiser', 'Striker', 'Assassin', 'Gunslinger', 'Blaster', 'Buffer', 'Commander', 'Summoner'
                ] 
            },
            chassis_mode: {
                type: 'select',
                label: 'Chassis Mode',
                options: ['Biological', 'Synthetic / Construct', 'Non-Corporeal / Cosmic Entity'],
                default: 'Biological'
            },
            designation: { type: 'select', label: 'Designation', options: ['Adversary', 'Ally', 'Companion', 'Neutral'] },
            bossType: { type: 'select', label: 'Chassis Type', options: ['Minion', 'Standard', 'Boss', 'Mastermind'] },
            sizeCategory: { type: 'select', label: 'Size Category', options: ['Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal'] },
            isSynthetic: { type: 'checkbox', label: 'Is Synthetic?' },
            tacticalBehaviors: { type: 'multiselect', source: 'traits', manageable: true, label: 'Tactical Behaviors' },
            tech_level: { type: 'number', label: 'Tech Level (TL 0-5)' },
            meta_level: { type: 'number', label: 'Meta Level (ML 0-5)' },
            craft_dc: { type: 'number', label: 'Encounter / Threat DC' },
            vitalityPoints: { type: 'number', label: 'Vitality Pool (VP - Organic)' },
            healthPoints: { type: 'number', label: 'Health Pool (HP - Organic)' },
            structurePoints: { type: 'number', label: 'Structure Pool (SP - Synthetic)' },
            armorDR: { type: 'number', label: 'Armor / Chassis DR' },
            appearance: { type: 'textarea', label: 'Physical Appearance & Silhouette' },
            voiceMannerisms: { type: 'textarea', label: 'Voice, Cadence & Mannerisms' },
            motivationsGoals: { type: 'textarea', label: 'Motivations, Drives & Goals' },
            secretAgenda: { type: 'textarea', label: 'Secret Agenda / Twist' },
            relationships: { type: 'textarea', label: 'Key Relationships & Faction Ties' },
            npcRoutine: { type: 'textarea', label: 'NPC Tactical Routine / Script (JSON)' },
            description: { type: 'textarea', aiEnabled: true, label: 'Appearance, Behavioral AI & Motives' },
            mechanic: { type: 'textarea', label: 'Combat Behaviors, Special Traits & Loot' },
            note: { type: 'textarea', label: 'Architect Notes' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    companions: {
        label: 'COMPANIONS & FAMILIARS',
        parent: 'modular_characters',
        viewType: 'table',
        directory_columns: ['name', 'companion_type', 'form_package', 'size', 'owner_tier', 'companion_rank', 'cp', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Companion / Familiar Name' },
            companion_type: {
                type: 'select',
                label: 'Companion Type',
                options: ['Biological Beast', 'Synthetic Drone / Automaton', 'Metaphysical Familiar / Spirit', 'Symbiont', 'Mount / Steed'],
                default: 'Biological Beast'
            },
            form_package: {
                type: 'select',
                label: 'Form Package',
                options: ['Quadruped / Predator', 'Avian / Flyer', 'Serpentine / Coiler', 'Insectoid / Arachnid', 'Aquatic / Amphibian', 'Hover Drone / Sphere', 'Bipedal Construct', 'Amorphous / Spectral'],
                default: 'Quadruped / Predator'
            },
            function_packages: {
                type: 'multiselect',
                label: 'Function Packages',
                options: ['Recon / Scout', 'Guardian / Shield', 'Combat / Striker', 'Medical / Support', 'Technical / Splicer', 'Mount / Carrier', 'Arcane / Focus Conduit', 'Stealth / Infiltrator']
            },
            size: {
                type: 'select',
                source: 'species_size',
                label: 'Size Category',
                options: ['Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge'],
                default: 'Small'
            },
            owner_tier: { type: 'number', min: 1, max: 6, default: 1, label: 'Owner Tier (1-6)' },
            companion_rank: { type: 'number', min: 1, max: 10, default: 1, label: 'Companion Rank (1-10)' },
            extra_features: { type: 'multiselect', source: 'trait', manageable: true, label: 'Extra Features & Traits' },
            cp: { type: 'number', default: 3, label: 'Character Points (CP)' },
            description: { type: 'textarea', aiEnabled: true, label: 'Description & Bond Lore' },
            mechanic: { type: 'textarea', label: 'Companion Mechanics, Telemetry & Actions' },
            note: { type: 'textarea', label: 'Architect Notes' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    world_design: {
        label: 'WORLD DESIGN',
        isParent: true,
        viewType: 'landing',
        subItems: ['planetary_design', 'world', 'universe', 'philosophy', 'factions', 'technology', 'setting', 'scene'],
        subcategories: {
            planetary_design: { label: 'PLANETARY SPECS' },
            world: { label: 'WORLDS' },
            universe: { label: 'UNIVERSE' },
            philosophy: { label: 'PHILOSOPHY & CREEDS' },
            factions: {
                label: 'FACTIONS',
                viewType: 'table',
                directory_columns: ['name', 'faction_type', 'archetype', 'tech_level', 'meta_level', 'prominent_species', 'description']
            },
            technology: { label: 'TECHNOLOGY' },
            setting: { label: 'SETTING' },
            scene: { label: 'SCENE (AIME)' }
        }
    },
    planetary_design: {
        label: 'PLANETARY SPECS',
        viewType: 'table',
        parent: 'world_design',
        directory_columns: ['name', 'starClass', 'orbitalZone', 'size', 'atmosphere', 'tech_level', 'meta_level', 'population'],
        fields: {
            name: { type: 'text', required: true, label: 'Planet / System Name' },
            starClass: { type: 'select', label: 'Star Class', options: ['O', 'B', 'A', 'F', 'G', 'K', 'M', 'D', 'Black Hole', 'Neutron', 'Nebula'] },
            orbitalZone: { type: 'select', label: 'Orbital Zone', options: ['Inner (Hot)', 'BioZone (Habitable)', 'Outer (Cold)', 'Halo (Deep Space)'] },
            size: { type: 'number', min: 0, max: 15, label: 'Size / Gravity Tier (0-15)' },
            size_code: { type: 'number', min: 0, max: 15, label: 'Size Code (0-15)' },
            atmosphere: { type: 'number', min: 0, max: 15, label: 'Atmosphere Code (0-15)' },
            atmosphere_code: { type: 'number', min: 0, max: 15, label: 'Atmosphere Code (0-15)' },
            hydrography: { type: 'number', min: 0, max: 100, label: 'Hydrography (0-100%)' },
            biosphere: { type: 'select', label: 'Biosphere / Life', options: ['None', 'Microbial', 'Vegetative', 'Arthropoid', 'Reptilian', 'Avian/Mammal', 'Sophont'] },
            population: { type: 'number', min: 0, max: 15, label: 'Population Code (0-15)' },
            population_code: { type: 'number', min: 0, max: 15, label: 'Population Code (0-15)' },
            tech_level: { type: 'number', min: 0, max: 5, label: 'Tech Level (TL 0-5)' },
            meta_level: { type: 'number', min: 0, max: 6, label: 'Metafocus Level (ML 0-6)' },
            government: { type: 'number', min: 0, max: 15, label: 'Government Code (0-15)' },
            lawLevel: { type: 'number', min: 0, max: 15, label: 'Law Level Code (0-15)' },
            starport: { type: 'select', label: 'Starport Class', options: ['A', 'B', 'C', 'D', 'E', 'X'] },
            tradeCodes: { type: 'multiselect', source: 'traits', manageable: true, label: 'Trade Classifications' },
            factionArchetype: { type: 'text', label: 'Faction / Cultural Aesthetic' },
            wealthModifier: { type: 'number', label: 'Wealth Modifier' },
            description: { type: 'textarea', aiEnabled: true, label: 'Overview / History' },
            quirks: { type: 'textarea', label: 'Planetary Quirks / Hazards' },
            adventureHooks: { type: 'textarea', label: 'Adventure Hooks' },
            highConcept: { type: 'textarea', label: 'High Concept & Planetary Identity' },
            planetaryGeography: { type: 'textarea', label: 'Planetary Geography & Biomes' },
            societiesGovernance: { type: 'textarea', label: 'Societies, Governance & Factions' },
            economyResources: { type: 'textarea', label: 'Economy, Trade & Strategic Resources' },
            majorConflicts: { type: 'textarea', label: 'Major Planetary Conflicts' },
            physicsMetaphysics: { type: 'textarea', label: 'Local Physics & Metaphysical Anomalies' },
            historicalTimeline: { type: 'textarea', label: 'Historical Timeline' },
            note: { type: 'textarea', label: 'Architect Notes' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    technology: {
        label: 'Technology',
        hideFromMenu: true,
        viewType: 'table',
        directory_columns: ['name', 'tech_level', 'meta_level', 'craft_dc', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Technology Profile Designation' },
            domain: { type: 'text', label: 'Technological Domain / Discipline' },
            tech_level: { type: 'number', label: 'Tech Level (TL 0-5)', default: 3 },
            meta_level: { type: 'number', label: 'Meta Level (ML 0-5)', default: 0 },
            craft_dc: { type: 'number', label: 'Technological Complexity DC' },
            costs: { type: 'costs_map', label: 'Valuation & Fabrication Costs' },
            availability: { type: 'select', source: 'availability', manageable: true },
            description: { type: 'textarea', aiEnabled: true, label: 'Technical Specifications & Domain Capabilities' },
            mechanic: { type: 'textarea', label: 'Operational Rules & System Effects' },
            note: { type: 'textarea', label: 'Architect Notes' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_PROPERTY_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    economatrix: {
        label: 'ECONOMATRIX',
        hideFromMenu: true,
        viewType: 'table',
        directory_columns: ['name', 'economic_type', 'base_cost'],
        fields: {
            name: { type: 'text', required: true, label: 'Asset / Entity Name' },
            economic_type: { 
                type: 'select', 
                label: 'Economic Type',
                options: ['Commodity', 'Trade Route', 'Lifestyle', 'Resource Unit', 'Financial Status', 'Other'] 
            },
            base_cost: { type: 'number', label: 'Base Cost / Wealth Score' },
            trade_code_modifiers: { type: 'textarea', label: 'Trade Code Modifiers' },
            description: { type: 'textarea', aiEnabled: true },
            mechanic: { type: 'textarea', label: 'Economic Mechanics' },
            note: { type: 'textarea' }
        }
    },
    metaphysics: {
        label: 'METAPHYSICS',
        isParent: true,
        viewType: 'landing',
        subItems: ['invocations', 'special_abilities'],
    },
    invocations: {
        label: 'INVOCATIONS',
        parent: 'metaphysics',
        viewType: 'table',
        directory_columns: ['name', 'description', 'discipline', 'meta_skill', 'design_dc'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea', aiEnabled: true },
            discipline: { type: 'select', source: 'disciplines', manageable: true },
            meta_skill: { type: 'select', source: 'skills', label: 'Meta Skill' },
            area: { type: 'multiselect', source: 'area', manageable: true },
            effect: { type: 'multiselect', source: 'effect', manageable: true },
            range: { type: 'multiselect', source: 'range', manageable: true },
            target: { type: 'multiselect', source: 'target', manageable: true },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            critical_details: { type: 'critical_details', label: 'Critical Details' },
            costs: { type: 'costs_map', label: 'Resource Expenditures & AP' },
            design_dc: { type: 'readonlytext', label: 'DESIGN DC' },
            recommended_species: { type: 'multiselect', source: 'species', label: 'Recommended Species', manageable: true },
            recommended_factions: { type: 'multiselect', source: 'factions', label: 'Recommended Factions', manageable: true },
            recommended_origins: { type: 'multiselect', source: 'origins', label: 'Recommended Origins', manageable: true },
            recommended_occupations: { type: 'multiselect', source: 'occupations', label: 'Recommended Occupations', manageable: true },
            keywords: { type: 'tags', label: 'Positive Directives / Keywords', placeholder: 'e.g. psionic, warp, dimensional, entropy' },
            negative_keywords: { type: 'tags', label: 'Negative Directives / Railguards', placeholder: 'e.g. kinetic, brute, tech' },
            mechanic: { type: 'textarea' },
            tech_level: { type: 'select', label: 'Tech Level', options: [0, 1, 2, 3, 4, 5] },
            meta_level: { type: 'select', label: 'Meta Level', options: [0, 1, 2, 3, 4, 5] },
            cast_time: { type: 'text', label: 'Cast Time' },
            duration: { type: 'text', label: 'Duration' },
            note: { type: 'textarea' },
            ...ADE_CONSOLIDATED_METAPHYSICS_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    special_abilities: {
        label: 'SPECIAL ABILITIES',
        parent: 'metaphysics',
        viewType: 'table',
        directory_columns: ['name', 'description', 'discipline', 'meta_skill', 'design_dc'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea', aiEnabled: true },
            discipline: { type: 'select', source: 'disciplines', manageable: true },
            meta_skill: { type: 'select', source: 'skills', label: 'Meta Skill' },
            area: { type: 'multiselect', source: 'area', manageable: true },
            effect: { type: 'multiselect', source: 'effect', manageable: true },
            range: { type: 'multiselect', source: 'range', manageable: true },
            target: { type: 'multiselect', source: 'target', manageable: true },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            critical_details: { type: 'critical_details', label: 'Critical Details' },
            costs: { type: 'costs_map', label: 'Resource Expenditures & AP' },
            design_dc: { type: 'readonlytext', label: 'DESIGN DC' },
            recommended_species: { type: 'multiselect', source: 'species', label: 'Recommended Species', manageable: true },
            recommended_factions: { type: 'multiselect', source: 'factions', label: 'Recommended Factions', manageable: true },
            recommended_origins: { type: 'multiselect', source: 'origins', label: 'Recommended Origins', manageable: true },
            recommended_occupations: { type: 'multiselect', source: 'occupations', label: 'Recommended Occupations', manageable: true },
            keywords: { type: 'tags', label: 'Positive Directives / Keywords', placeholder: 'e.g. innate, biometabolism, natural weapon' },
            negative_keywords: { type: 'tags', label: 'Negative Directives / Railguards', placeholder: 'e.g. synthetic, spell-focus' },
            mechanic: { type: 'textarea' },
            tech_level: { type: 'select', label: 'Tech Level', options: [0, 1, 2, 3, 4, 5] },
            meta_level: { type: 'select', label: 'Meta Level', options: [0, 1, 2, 3, 4, 5] },
            note: { type: 'textarea' },
            ...ADE_CONSOLIDATED_METAPHYSICS_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    augmentations: {
        label: 'AUGMENTATIONS',
        parent: 'personal_property',
        viewType: 'table',
        directory_columns: ['name', 'stage', 'type', 'tech_level', 'sp', 'dr', 'design_dc'],
        fields: {
            name: { type: 'text', required: true, label: 'Augmentation Name' },
            stage: { type: 'select', options: ['Negligible', 'Standard', 'Heavy', 'Extreme'], label: 'Augmentation Stage', default: 'Standard' },
            type: { type: 'select', source: 'augmentation_type', manageable: true, label: 'Category' },
            location: { type: 'multiselect', source: 'body_location', manageable: true },
            description: { type: 'textarea' },
            tech_level: { type: 'number', label: 'Tech Level (TL)' },
            meta_level: { type: 'number', label: 'Meta Level (ML)' },
            recommended_tl: { type: 'multiselect', source: 'technology', label: 'Recommended Tech Level (TL)', manageable: true },
            recommended_ml: { type: 'multiselect', source: 'meta_level', label: 'Recommended Meta Level (ML)', manageable: true },
            keywords: { type: 'text', label: 'Guidance Keywords (+Weight in AI)' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards (-Weight / Exclusions)' },
            costs: { type: 'costs_map', label: 'Costs, Strain & CP' },
            sockets: { type: 'sockets_group', label: 'Sockets & Allocation' },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            sp: { type: 'number', label: 'Structure Points (SP)' },
            dr: { type: 'number', label: 'Damage Resist (DR)' },
            stigma: { type: 'select', options: ['None', 'Minor', 'Moderate', 'Severe'], label: 'Stigma Threshold' },
            design_dc: { type: 'number', label: 'Crafting CR / Wealth Score' },
            classification: { type: 'multiselect', source: 'classification', manageable: true, label: 'Classification' },
            creator: { type: 'multiselect', source: 'creator', manageable: true },
            design: { type: 'multiselect', source: 'design', manageable: true },
            component: { type: 'multiselect', source: 'component', manageable: true },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            ...ADE_CONSOLIDATED_PROPERTY_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    personal_property: {
        label: 'PROPERTY',
        isParent: true,
        viewType: 'landing',
        subItems: ['gear', 'weaponry', 'armoring', 'augmentations', 'mecha', 'architecture', 'other'],
    },
    gear: {
        label: 'Gear',
        viewType: 'table',
        parent: 'personal_property',
        directory_columns: ['name', 'category', 'size', 'tech_level', 'meta_level', 'craft_dc'],
        fields: {
            name: { type: 'text', required: true, label: 'Item Name' },
            category: { type: 'select', source: 'gear_category', manageable: true, label: 'Gear Category' },
            size: { type: 'select', options: ['Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Mecha', 'Structure'], label: 'Size Category' },
            faction_skin: { type: 'select', source: 'factions', manageable: true, label: 'Manufacturer (Cultural Skin)' },
            base_dc: { type: 'number', label: 'Base CR' },
            craft_dc: { type: 'number', label: 'Crafting CR / Wealth Score' },
            tech_level: { type: 'number', label: 'Tech Level (TL)' },
            meta_level: { type: 'number', label: 'Meta Level (ML)' },
            recommended_tl: { type: 'multiselect', source: 'technology', label: 'Recommended Tech Level (TL)', manageable: true },
            recommended_ml: { type: 'multiselect', source: 'meta_level', label: 'Recommended Meta Level (ML)', manageable: true },
            keywords: { type: 'text', label: 'Guidance Keywords (+Weight in AI)' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards (-Weight / Exclusions)' },
            costs: { type: 'costs_map', label: 'Costs & Economy' },
            sockets: { type: 'sockets_group', label: 'Sockets Allocation' },
            modifications: { type: 'modifications_list', label: 'Modifications & Enhancements' },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            skill_modifiers: { type: 'modifiers_list', label: 'Skill Modifiers' },
            weight: { type: 'number', label: 'Weight (kg)' },
            sp: { type: 'number', label: 'Structure Points (SP)' },
            dr: { type: 'number', label: 'Damage Resist (DR)' },
            workspace_scale: { type: 'select', options: ['Basic Kit', 'Full Set', 'Dedicated Shop', 'Full Facility', 'Belt', 'Pack', 'Case', 'Room', 'Campus'], label: 'Workspace Scale' },
            computer_pr: { type: 'number', label: 'Processor Rating (PR)' },
            software_level: { type: 'number', label: 'Software Level' },
            epr_rating: { type: 'number', label: 'EPR Rating' },
            supply_die: { type: 'select', options: ['None', 'd4', 'd6', 'd8', 'd10', 'd12', 'd20'], label: 'Supply Die' },
            enhancement_type: { type: 'select', options: ['Passive', 'Active', 'Symbiotic'], label: 'Meta-Tech Type' },
            invocation_rank: { type: 'number', label: 'Invocation Rank' },
            scale_tier: { type: 'select', options: ['Personal', 'Vehicle', 'Strategic'], label: 'Scale Tier' },
            daily_charges: { type: 'number', label: 'Daily Charges' },
            description: { type: 'textarea' },
            availability: { type: 'select', source: 'availability', manageable: true },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            ...ADE_CONSOLIDATED_PROPERTY_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    weaponry: {
        label: 'Weaponry',
        viewType: 'table',
        parent: 'personal_property',
        directory_columns: ['name', 'tech_level', 'meta_level', 'damage', 'classification', 'effect', 'design_dc'],
        fields: {
            name: { type: 'text', required: true, label: 'Weapon Name' },
            description: { type: 'textarea' },
            tech_level: { type: 'number', label: 'Tech Level (TL)' },
            meta_level: { type: 'number', label: 'Meta Level (ML)' },
            recommended_tl: { type: 'multiselect', source: 'technology', label: 'Recommended Tech Level (TL)', manageable: true },
            recommended_ml: { type: 'multiselect', source: 'meta_level', label: 'Recommended Meta Level (ML)', manageable: true },
            keywords: { type: 'text', label: 'Guidance Keywords (+Weight in AI)' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards (-Weight / Exclusions)' },
            costs: { type: 'costs_map', label: 'Weapon Costs & Economy' },
            sockets: { type: 'sockets_group', label: 'Sockets & Allocation' },
            modifications: { type: 'modifications_list', label: 'Modifications & Attachments' },
            critical_details: { type: 'critical_details', label: 'Critical Details' },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            skill_modifiers: { type: 'modifiers_list', label: 'Skill Modifiers' },
            availability: { type: 'select', source: 'availability', manageable: true },
            design_dc: { type: 'readonlytext', label: 'DESIGN DC' },
            size: { type: 'multiselect', source: 'species_size', manageable: true },
            weight: { type: 'number' },
            quality: { type: 'select', options: ['Bad', 'Poor', 'Standard', 'Good', 'Exceptional', 'Mastercrafted'] },
            durability: { type: 'number' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            skill: { type: 'select', source: 'skills', manageable: true },
            special: { type: 'multiselect', source: 'special', manageable: true, label: 'Special' },
            area: { type: 'multiselect', source: 'area', manageable: true },
            effect: { type: 'multiselect', source: 'effect', manageable: true },
            range: { type: 'text', label: 'Range' },
            target: { type: 'multiselect', source: 'target', manageable: true },
            origin: { type: 'multiselect', source: 'origins', manageable: true },
            creator: { type: 'multiselect', source: 'creator', manageable: true },
            classification: { type: 'select', options: ['Melee (Slashing)', 'Melee (Blunt)', 'Melee (Piercing)', 'Ranged (Ballistic)', 'Heavy (Ballistic)', 'Ranged (Energy)', 'Heavy (Energy)'] },
            damage: { type: 'text', label: 'Damage (DMG)' },
            damage_type: { type: 'select', options: ['Kinetic', 'Force', 'Thermal (Pyro/Cryo)', 'Voltic (Electrical)', 'Sonic', 'Corrosive (Acid)', 'Psychic/Metaphysical', 'Plasma', 'Laser', 'Particle', 'Ion/EMP', 'Disruption', 'Concussive'] },
            ap: { type: 'number', label: 'Penetration' },
            ammunition: { type: 'text', label: 'Ammunition / Capacity' },
            power_source: { type: 'text', label: 'Power Source' },
            faction_skin: { type: 'select', source: 'factions', manageable: true },
            design: { type: 'multiselect', source: 'design', manageable: true },
            accuracy: { type: 'number' },
            modes: { type: 'multiselect', source: 'mode', manageable: true, label: 'Modes' },
            attack_rate: { type: 'text', label: 'Rate of Fire' },
            wielding: { type: 'select', options: ['One-Handed', 'Two-Handed', 'Versatile', 'Independent', 'Mounted'] },
            component: { type: 'multiselect', source: 'component', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            ...ADE_CONSOLIDATED_PROPERTY_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    armoring: {
        label: 'Armoring',
        viewType: 'table',
        parent: 'personal_property',
        directory_columns: ['name', 'tech_level', 'meta_level', 'category', 'resistance', 'design_dc'],
        fields: {
            name: { type: 'text', required: true, label: 'Armor Name' },
            description: { type: 'textarea' },
            tech_level: { type: 'number', label: 'Tech Level (TL)' },
            meta_level: { type: 'number', label: 'Meta Level (ML)' },
            recommended_tl: { type: 'multiselect', source: 'technology', label: 'Recommended Tech Level (TL)', manageable: true },
            recommended_ml: { type: 'multiselect', source: 'meta_level', label: 'Recommended Meta Level (ML)', manageable: true },
            keywords: { type: 'text', label: 'Guidance Keywords (+Weight in AI)' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards (-Weight / Exclusions)' },
            costs: { type: 'costs_map', label: 'Armor Costs & Economy' },
            sockets: { type: 'sockets_group', label: 'Sockets & Allocation' },
            modifications: { type: 'modifications_list', label: 'Modifications & Attachments' },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            skill_modifiers: { type: 'modifiers_list', label: 'Skill Modifiers' },
            availability: { type: 'select', source: 'availability', manageable: true },
            design_dc: { type: 'readonlytext', label: 'DESIGN DC' },
            size: { type: 'multiselect', source: 'species_size', manageable: true },
            weight: { type: 'number' },
            quality: { type: 'select', options: ['Bad', 'Poor', 'Standard', 'Good', 'Exceptional', 'Mastercrafted'] },
            durability: { type: 'number' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            skill: { type: 'select', source: 'skills', manageable: true },
            origin: { type: 'multiselect', source: 'origins', manageable: true },
            creator: { type: 'multiselect', source: 'creator', manageable: true },
            design: { type: 'multiselect', source: 'design', manageable: true },
            classification: { type: 'multiselect', source: 'classification', manageable: true, label: 'Classification' },
            material: { type: 'multiselect', source: 'material', manageable: true },
            body_locations: { type: 'multiselect', source: 'body_location', manageable: true },
            coverage: { type: 'select', options: ['Partial', 'Standard', 'Sealed', 'Reinforced', 'Bulwark'] },
            max_dex: { type: 'number', label: 'Max Agility Bonus' },
            mobility_penalty: { type: 'number', label: 'Mobility Penalty' },
            faction_skin: { type: 'select', source: 'factions', manageable: true },
            carried_shield: { type: 'text' },
            category: { type: 'select', options: ['Jewelry', 'Device', 'Lightweight', 'Mediumweight', 'Heavyweight', 'Mecha', 'Structure'] },
            resistance: { type: 'multiselect', source: 'resistance', manageable: true },
            modes: { type: 'multiselect', source: 'mode', manageable: true, label: 'Modes' },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            ...ADE_CONSOLIDATED_PROPERTY_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    mecha: {
        label: 'Mecha',
        viewType: 'table',
        parent: 'personal_property',
        directory_columns: ['name', 'size', 'frame', 'tech_level', 'meta_level', 'craft_dc'],
        fields: {
            name: { type: 'text', required: true, label: 'Mecha Name' },
            domain: { type: 'text', label: 'Operational Domain' },
            size: { type: 'select', options: ['Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic', 'Super Gargantuan', 'Mega Colossal'], label: 'Size Category' },
            frame: { type: 'select', options: ['Creature', 'Humanoid', 'Industrial', 'Personal', 'Platform', 'Racing', 'Walker', 'Winged'], label: 'Body Type (Frame)' },
            faction_skin: { type: 'select', source: 'factions', manageable: true, label: 'Manufacturer (Cultural Skin)' },
            tech_level: { type: 'number', label: 'Tech Level (TL)' },
            meta_level: { type: 'number', label: 'Meta Level (ML)', default: 0 },
            costs: { type: 'costs_map', label: 'Mecha Costs & Economy' },
            sockets: { type: 'sockets_group', label: 'Mounts & Hardpoints' },
            modifications: { type: 'modifications_list', label: 'Installed Modules & Weapons' },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            skill_modifiers: { type: 'modifiers_list', label: 'Skill Modifiers' },
            craft_dc: { type: 'number', label: 'Crafting CR / Wealth Score' },
            sp: { type: 'number', label: 'Structure Points (SP)' },
            dr: { type: 'number', label: 'Damage Resist (DR)' },
            propulsion: { type: 'text', label: 'Primary Propulsion' },
            armor_plating: { type: 'multiselect', source: 'component', manageable: true, label: 'Armor Plating' },
            vft_mode: { type: 'text', label: 'Variable Form Technology (VFT)' },
            pilot_agility: { type: 'number', label: 'Pilot Agility Mod' },
            handling: { type: 'number', label: 'Handling Modifier' },
            description: { type: 'textarea' },
            availability: { type: 'select', source: 'availability', manageable: true },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            recommended_tl: { type: 'multiselect', source: 'technology', manageable: true, label: 'Recommended Tech Level (TL)' },
            recommended_ml: { type: 'multiselect', source: 'meta_level', manageable: true, label: 'Recommended Meta Level (ML)' },
            keywords: { type: 'text', label: 'Positive Resonance Keywords (+AI Weight)' },
            negative_keywords: { type: 'text', label: 'Railguard & Incompatible Keywords (-AI Exclusion)' },
            ...ADE_CONSOLIDATED_PROPERTY_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    architecture: {
        label: 'Architecture',
        viewType: 'table',
        parent: 'personal_property',
        directory_columns: ['name', 'style', 'footprint', 'tech_level', 'meta_level', 'sp', 'design_dc'],
        fields: {
            name: { type: 'text', required: true, label: 'Structure / Blueprint Name' },
            style: { type: 'text', label: 'Architectural Style' },
            faction_skin: { type: 'select', source: 'factions', label: 'Faction Skin / Aesthetic', manageable: true },
            footprint: { 
                type: 'select', 
                label: 'Footprint (Size)', 
                options: ['Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic', 'Super Gargantuan', 'Mega Colossal'] 
            },
            height_class: { 
                type: 'select', 
                label: 'Height Class', 
                options: ['Single', 'Duplex', 'Multi-Story', 'Mid-Rise', 'High-Rise', 'Skyscraper'] 
            },
            stories: { type: 'number', label: 'Stories' },
            frame: { 
                type: 'select', 
                label: 'Frame Configuration', 
                options: ['Industrial', 'Standard', 'Elevated', 'Tower', 'Subterranean', 'Biomimetic', 'Dynamic', 'Palatial'] 
            },
            environment: { 
                type: 'select', 
                label: 'Environment Modifiers', 
                options: ['Standard', 'Low Gravity', 'High Gravity', 'Vacuum / Toxic / Corrosive', 'Liquid (Aquatic)'] 
            },
            propulsion: { 
                type: 'select', 
                label: 'Mobility / Propulsion', 
                options: ['None (Static)', 'Ground Crawler', 'Independent Suspension', 'Aquatic Flotilla', 'Supercavitation', 'Heavy Hover', 'Orbital Station-Keeping', 'Heavy VTOL System', 'Arcane Levitation', 'Aerial Grav-Spire'] 
            },
            tech_level: { type: 'number', label: 'Tech Level (TL)', default: 3 },
            meta_level: { type: 'number', label: 'Meta Level (ML)', default: 0 },
            costs: { type: 'costs_map', label: 'Construction Costs & Budget' },
            sockets: { type: 'sockets_group', label: 'Module Capacity & Mounts' },
            modifications: { type: 'modifications_list', label: 'Facilities & Hardpoints' },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            skill_modifiers: { type: 'modifiers_list', label: 'Skill Modifiers' },
            sp: { type: 'number', label: 'Structure Points (SP)' },
            dr: { type: 'number', label: 'Damage Resist (DR)' },
            design_dc: { type: 'number', label: 'Crafting CR / Wealth Score' },
            security_level: { type: 'select', label: 'Security Level', options: ['Open', 'Restricted', 'High Security', 'Black-Site', 'Quarantine'] },
            primary_purpose: { type: 'text', label: 'Primary Purpose / Function' },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            recommended_tl: { type: 'multiselect', source: 'technology', manageable: true, label: 'Recommended Tech Level (TL)' },
            recommended_ml: { type: 'multiselect', source: 'meta_level', manageable: true, label: 'Recommended Meta Level (ML)' },
            keywords: { type: 'text', label: 'Positive Resonance Keywords (+AI Weight)' },
            negative_keywords: { type: 'text', label: 'Railguard & Incompatible Keywords (-AI Exclusion)' },
            ...ADE_CONSOLIDATED_PROPERTY_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    other: {
        label: 'Other',
        viewType: 'table',
        parent: 'personal_property',
        directory_columns: ['name', 'description', 'weight'],
        fields: {
            name: { type: 'text', required: true, label: 'Item Name' },
            description: { type: 'textarea' },
            costs: { type: 'costs_map', label: 'Costs & Economy' },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            skill_modifiers: { type: 'modifiers_list', label: 'Skill Modifiers' },
            weight: { type: 'number' },
            tech_level: { type: 'number', label: 'Tech Level (TL)' },
            meta_level: { type: 'number', label: 'Meta Level (ML)' },
            availability: { type: 'select', source: 'availability', manageable: true },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            recommended_tl: { type: 'multiselect', source: 'technology', manageable: true, label: 'Recommended Tech Level (TL)' },
            recommended_ml: { type: 'multiselect', source: 'meta_level', manageable: true, label: 'Recommended Meta Level (ML)' },
            keywords: { type: 'text', label: 'Positive Resonance Keywords (+AI Weight)' },
            negative_keywords: { type: 'text', label: 'Railguard & Incompatible Keywords (-AI Exclusion)' },
            ...ADE_CONSOLIDATED_PROPERTY_FIELDS,
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    user_guide: {
        label: 'USER GUIDE',
        viewType: 'guide',
        hideFromMenu: true,
        hideFromDevMenu: true
    },
    societies: {
        label: 'SOCIETIES',
        hideFromMenu: true,
        viewType: 'table',
        directory_columns: ['name', 'description', 'tech_level', 'meta_level'],
        fields: {
            name: { type: 'text', required: true },
            associated_faction: { type: 'select', source: 'factions', label: 'Associated Faction', manageable: true },
            description: { type: 'textarea', aiEnabled: true },
            tech_level: { type: 'select', label: 'Tech Level', options: [0, 1, 2, 3, 4, 5] },
            meta_level: { type: 'select', label: 'Meta Level', options: [0, 1, 2, 3, 4, 5] },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' },
            agriculture: { type: 'select', source: 'society_agriculture', label: 'Agriculture', manageable: true },
            architecture: { type: 'select', source: 'society_architecture', label: 'Architecture', manageable: true },
            biotechnology: { type: 'select', source: 'society_biotechnology', label: 'Biotechnology', manageable: true },
            commerce: { type: 'select', source: 'society_commerce', label: 'Commerce', manageable: true },
            communication: { type: 'select', source: 'society_communication', label: 'Communication', manageable: true },
            devices: { type: 'select', source: 'society_devices', label: 'Devices', manageable: true },
            education: { type: 'select', source: 'society_education', label: 'Education', manageable: true },
            energy: { type: 'select', source: 'society_energy', label: 'Energy', manageable: true },
            manufacturing: { type: 'select', source: 'society_manufacturing', label: 'Manufacturing', manageable: true },
            materials: { type: 'select', source: 'society_materials', label: 'Materials', manageable: true },
            medicine: { type: 'select', source: 'society_medicine', label: 'Medicine', manageable: true },
            science: { type: 'select', source: 'society_science', label: 'Science', manageable: true },
            computation: { type: 'select', source: 'society_computation', label: 'Computation', manageable: true },
            society: { type: 'select', source: 'society_society', label: 'Society & Governance', manageable: true },
            synthetic_intelligence: { type: 'select', source: 'society_synthetic_intelligence', label: 'Synthetic Intelligence', manageable: true },
            synthetics: { type: 'select', source: 'society_synthetics', label: 'Synthetics', manageable: true },
            transportation: { type: 'select', source: 'society_transportation', label: 'Transportation', manageable: true },
            weaponry: { type: 'select', source: 'society_weaponry', label: 'Weaponry', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        },
        subcategories: {
            society_agriculture: { label: 'AGRICULTURE', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_architecture: { label: 'ARCHITECTURE', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_biotechnology: { label: 'BIOTECHNOLOGY', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_commerce: { label: 'COMMERCE', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_communication: { label: 'COMMUNICATION', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_computation: { label: 'COMPUTATION', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_devices: { label: 'DEVICES', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_education: { label: 'EDUCATION', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_energy: { label: 'ENERGY', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_manufacturing: { label: 'MANUFACTURING', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_materials: { label: 'MATERIALS', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_medicine: { label: 'MEDICINE', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_science: { label: 'SCIENCE', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_society: { label: 'SOCIETY & GOVERNANCE', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_synthetic_intelligence: { label: 'SYNTHETIC INTELLIGENCE', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_synthetics: { label: 'SYNTHETICS', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_transportation: { label: 'TRANSPORTATION', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } },
            society_weaponry: { label: 'SOCIETY WEAPONRY', directory_columns: ['name', 'level', 'description'], fields: { name: { type: 'text', required: true }, level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] }, description: { type: 'textarea' }, prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true }, modifiers: { type: 'modifiers_list', label: 'Universal Modifiers' }, mechanic: { type: 'textarea' }, note: { type: 'textarea' } } }
        }
    },
    prerequisite: {
        label: 'PREREQUISITES',
        hideFromMenu: true,
        directory_columns: ['name', 'aspect', 'aspect_subtype', 'value', 'dc'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' },
            aspect: { type: 'select', options: ['attribute', 'skill', 'combat', 'meta', 'other'] },
            aspect_subtype: { type: 'select' },
            value: { type: 'number' },
            dc: { type: 'number', label: 'DC' },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            cp: { type: 'number', label: 'CP' }
        }
    },
    modifier: {
        label: 'MODIFIERS',
        hideFromMenu: true,
        directory_columns: ['name', 'aspect', 'aspect_subtype', 'value', 'note', 'cp'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea', aiEnabled: true },
            aspect: { type: 'select', options: ['attribute', 'skill', 'combat', 'other', 'feature'] },
            aspect_subtype: { type: 'select' },
            bonus_scope: { type: 'radio', label: 'Bonus Scope', options: ['any', 'specific'], default: 'any' },
            bonus_feature_categories: { type: 'multiselect', label: 'Bonus Feature Categories', options: ['any', 'ability', 'combat', 'meta', 'general', 'karma', 'skill', 'exotic'] },
            bonus_skill_categories: { type: 'multiselect', label: 'Bonus Skill Categories', options: ['any', 'mental', 'physical', 'social', 'combat', 'meta'] },
            bonus_attribute_options: { type: 'multiselect', label: 'Bonus Attribute Options', options: ['Any Attribute', 'Any Primary Attribute', 'Any Sub-Attribute', 'Strength', 'Might', 'Agility', 'Reflex', 'Stamina', 'Fortitude', 'Intellect', 'Wisdom', 'Charisma', 'Etiquette'] },
            skill_bonus_type: { type: 'radio', label: 'Skill Bonus Type', options: ['adjust', 'grant'], default: 'adjust' },
            granted_skill_id: { type: 'select', source: 'skills', label: 'Granted Skill' },
            value: { type: 'number' },
            modifier_type: { type: 'radio', label: 'Modifier Type', options: ['constant', 'situational', 'optional', 'temporary'] },
            dc: { type: 'number', label: 'DC' },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' },
            cp: { type: 'number' }
        }
    },
    area: {
        label: 'AREA PATTERNS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    effect: {
        label: 'EFFECT TYPES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    range: {
        label: 'RANGES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    target: {
        label: 'TARGET SPECIFICATIONS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    critical_success_effect: {
        label: 'CRITICAL SUCCESS EFFECTS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    critical_failure_effect: {
        label: 'CRITICAL FAILURE EFFECTS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    creator: {
        label: 'CREATORS & MANUFACTURERS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    design: {
        label: 'DESIGNS & SCHEMATICS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    component: {
        label: 'COMPONENTS & MODULES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    classification: {
        label: 'CLASSIFICATIONS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    // --- World Design & Narrative Categories ---
    universe: {
        label: 'UNIVERSE',
        viewType: 'table',
        parent: 'world_design',
        directory_columns: ['name', 'scale', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Universe Name' },
            description: { type: 'textarea', aiEnabled: true, label: 'Cosmology & Origins' },
            scale: { type: 'select', options: ['Multiverse', 'Galaxy', 'Solar System', 'Single Planet', 'Microcosm'] },
            laws_of_physics: { type: 'textarea', label: 'Physical Laws & Magic Systems' },
            fundamentalLaws: { type: 'textarea', label: 'Fundamental Laws & Constants' },
            cosmologyDimensions: { type: 'textarea', label: 'Cosmology, Planes & Dimensions' },
            originMythHistory: { type: 'textarea', label: 'Origin Myth & Deep Epochs' },
            thematicTone: { type: 'textarea', label: 'Thematic Tone & Genre Pillars' },
            interdimensionalTravel: { type: 'textarea', label: 'FTL & Interdimensional Travel Rules' },
            history: { type: 'textarea', label: 'Cosmic History' },
            note: { type: 'textarea' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    world: {
        label: 'WORLDS',
        hideFromMenu: false,
        viewType: 'table',
        parent: 'world_design',
        directory_columns: ['name', 'universe', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'World Name' },
            universe: { type: 'select', source: 'universe', manageable: true },
            size: { type: 'number', min: 0, max: 15, label: 'Size / Gravity Tier (0-15)' },
            size_code: { type: 'number', min: 0, max: 15, label: 'Size Code (0-15)' },
            atmosphere: { type: 'number', min: 0, max: 15, label: 'Atmosphere Code (0-15)' },
            atmosphere_code: { type: 'number', min: 0, max: 15, label: 'Atmosphere Code (0-15)' },
            population: { type: 'number', min: 0, max: 15, label: 'Population Code (0-15)' },
            population_code: { type: 'number', min: 0, max: 15, label: 'Population Code (0-15)' },
            tech_level: { type: 'number', min: 0, max: 5, label: 'Tech Level (TL 0-5)' },
            meta_level: { type: 'number', min: 0, max: 6, label: 'Metafocus Level (ML 0-6)' },
            highConcept: { type: 'textarea', label: 'High Concept & Planetary Identity' },
            description: { type: 'textarea', aiEnabled: true },
            geography: { type: 'textarea', label: 'Geography & Climate' },
            planetaryGeography: { type: 'textarea', label: 'Planetary Biomes & Regions' },
            biosphere: { type: 'textarea', label: 'Flora & Fauna' },
            culture: { type: 'textarea', label: 'Dominant Cultures' },
            societiesGovernance: { type: 'textarea', label: 'Societies, Governance & Factions' },
            economyResources: { type: 'textarea', label: 'Economy, Trade & Strategic Resources' },
            majorConflicts: { type: 'textarea', label: 'Major Planetary Conflicts' },
            physicsMetaphysics: { type: 'textarea', label: 'Local Physics & Metaphysical Anomalies' },
            historicalTimeline: { type: 'textarea', label: 'Historical Timeline' },
            note: { type: 'textarea' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    setting: {
        label: 'SETTING',
        viewType: 'table',
        parent: 'world_design',
        directory_columns: ['name', 'description', 'points_of_interest'],
        fields: {
            name: { type: 'text', required: true, label: 'Setting/Location Name' },
            world: { type: 'text', label: 'World / Origin' },
            description: { type: 'textarea', aiEnabled: true, label: 'Atmosphere & Vibe' },
            sensoryAtmosphere: { type: 'textarea', label: 'Sensory Atmosphere (Sight, Sound, Smell)' },
            architecturalLayout: { type: 'textarea', label: 'Architectural Layout & Zones' },
            points_of_interest: { type: 'textarea', label: 'Points of Interest' },
            pointsOfInterest: { type: 'textarea', label: 'Key Landmarks & Interactive Anchors' },
            inhabitants: { type: 'textarea', label: 'Notable Inhabitants' },
            inhabitantsDenizens: { type: 'textarea', label: 'Local Denizens, Patrols & Factions' },
            localRulesHazards: { type: 'textarea', label: 'Local Rules, Security & Hazards' },
            secretsPlotHooks: { type: 'textarea', label: 'Hidden Secrets & Plot Hooks' },
            note: { type: 'textarea' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    philosophy: {
        label: 'PHILOSOPHY & CREEDS',
        viewType: 'table',
        parent: 'world_design',
        directory_columns: ['name', 'origin', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Philosophy / Worldview Name' },
            description: { type: 'textarea', aiEnabled: true, label: 'Overview & Worldview' },
            coreDogmaTenets: { type: 'textarea', label: 'Core Tenets & Orientation' },
            cosmologyWorldview: { type: 'textarea', label: 'Cosmology & Reality Model' },
            origin: { type: 'textarea', label: 'Origin Polity / Species' },
            practices: { type: 'textarea', label: 'Practices & Protocols' },
            ritualsPractices: { type: 'textarea', label: 'Daily Observances & Traditions' },
            moralCodeTaboos: { type: 'textarea', label: 'Moral Code, Virtues & Taboos' },
            institutionalStructure: { type: 'textarea', label: 'Institutional Structure & Adherents' },
            culturalFrictionSchisms: { type: 'textarea', label: 'Cultural Tensions & Schisms' },
            note: { type: 'textarea' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    scene: {
        label: 'SCENE (AIME)',
        viewType: 'table',
        parent: 'world_design',
        directory_columns: ['name', 'scene_type', 'dramatic_hook', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Scene Title' },
            scene_type: { type: 'select', label: 'Scene Type', options: ['Action / Combat', 'Investigation / Clue', 'Social / Intrigue', 'Exploration / Survival', 'Downtime / Recovery', 'Cinematic Revelation'], default: 'Action / Combat' },
            dramatic_hook: { type: 'text', label: 'Dramatic Hook / Conflict' },
            sceneObjective: { type: 'textarea', label: 'Dramatic Goal / Scene Objective' },
            readAloud: { type: 'textarea', label: 'Read-Aloud / Opening Boxed Text' },
            setting_location: { type: 'text', label: 'Location / Setting' },
            participants: { type: 'text', label: 'Key NPCs & Factions' },
            sensoryDetails: { type: 'textarea', label: 'Sensory Palette & Environmental Cues' },
            lightingAtmosphere: { type: 'text', label: 'Lighting, Weather & Mood' },
            dramaticConflict: { type: 'textarea', label: 'Central Tension, Obstacles & Stakes' },
            sceneBeats: { type: 'textarea', label: 'Scene Beats & Escalation Sequence' },
            description: { type: 'textarea', aiEnabled: true, label: 'Scene Beats & Narrative Flow' },
            transitionsExits: { type: 'textarea', label: 'Transitions, Leads & Branching Exits' },
            rewards_loot: { type: 'textarea', label: 'Rewards, Clues & Loot Cache' },
            linkedMapId: { type: 'text', label: 'Linked Tactical Map ID' },
            mechanic: { type: 'textarea', label: 'Tactical Rules & DC Checks' },
            note: { type: 'textarea', label: 'Architect Secrets & Notes' },
            keywords: { type: 'text', label: 'Guidance Keywords & Positive Directives' },
            negative_keywords: { type: 'text', label: 'Negative Keywords & Railguards' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    // --- Auxiliary & Subcategory Reference Collections (Top-Level Mapped) ---
    gear_category: {
        label: 'GEAR CATEGORIES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    availability: {
        label: 'AVAILABILITY RATINGS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    special: {
        label: 'WEAPON SPECIALS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    mode: {
        label: 'WEAPON & ARMOR MODES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    critical_effect: {
        label: 'CRITICAL EFFECTS',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    material: {
        label: 'MATERIALS & COMPOSITES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    resistance: {
        label: 'RESISTANCES & DEFENSES',
        hideFromMenu: true,
        directory_columns: ['name', 'description'],
        fields: {
            name: { type: 'text', required: true },
            description: { type: 'textarea' }
        }
    },
    society_agriculture: {
        label: 'SOCIETY: AGRICULTURE',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_architecture: {
        label: 'SOCIETY: ARCHITECTURE',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_biotechnology: {
        label: 'SOCIETY: BIOTECHNOLOGY',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_commerce: {
        label: 'SOCIETY: COMMERCE',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_communication: {
        label: 'SOCIETY: COMMUNICATION',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_devices: {
        label: 'SOCIETY: DEVICES',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_education: {
        label: 'SOCIETY: EDUCATION',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_energy: {
        label: 'SOCIETY: ENERGY',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_manufacturing: {
        label: 'SOCIETY: MANUFACTURING',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_materials: {
        label: 'SOCIETY: MATERIALS',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_medicine: {
        label: 'SOCIETY: MEDICINE',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_meta_sciences: {
        label: 'SOCIETY: META SCIENCES',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_science: {
        label: 'SOCIETY: SCIENCE',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_computation: {
        label: 'SOCIETY: COMPUTATION',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_society: {
        label: 'SOCIETY: SOCIETY & GOVERNANCE',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_synthetic_intelligence: {
        label: 'SOCIETY: SYNTHETIC INTELLIGENCE',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_synthetics: {
        label: 'SOCIETY: SYNTHETICS',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_transportation: {
        label: 'SOCIETY: TRANSPORTATION',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    society_weaponry: {
        label: 'SOCIETY: WEAPONRY',
        hideFromMenu: true,
        directory_columns: ['name', 'level', 'description'],
        fields: {
            name: { type: 'text', required: true },
            level: { type: 'select', label: 'Level', options: [0, 1, 2, 3, 4, 5] },
            description: { type: 'textarea' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true },
            modifier: { type: 'multiselect', source: 'modifier', manageable: true },
            mechanic: { type: 'textarea' },
            note: { type: 'textarea' }
        }
    },
    rules: {
        label: 'CORE RULES & MECHANICS',
        hideFromMenu: true,
        viewType: 'table',
        directory_columns: ['name', 'category', 'summary', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Rule Title' },
            category: { type: 'text', label: 'Rules Subsystem / Domain', default: 'rules' },
            summary: { type: 'textarea', label: 'Brief Summary / Overview' },
            description: { type: 'textarea', aiEnabled: true, label: 'Rulebook Mechanics (Markdown)' },
            mechanic: { type: 'textarea', label: 'Core Formula / Resolution Mechanic' },
            tags: { type: 'text', label: 'Index Tags' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    conditions: {
        label: 'TACTICAL CONDITIONS',
        hideFromMenu: true,
        viewType: 'table',
        directory_columns: ['name', 'category', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Condition Name' },
            category: { type: 'text', label: 'Condition Category', default: 'conditions' },
            description: { type: 'textarea', aiEnabled: true, label: 'Mechanical Effect & Duration' },
            cure: { type: 'textarea', label: 'Cure / Removal Check (CR & Skill)' },
            mechanic: { type: 'textarea', label: 'Game Mechanics' },
            modifiers: { type: 'modifiers_list', label: 'Condition Modifiers' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    damage_types: {
        label: 'DAMAGE TYPES & PROFILES',
        hideFromMenu: true,
        viewType: 'table',
        directory_columns: ['name', 'category', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Damage Type / Energy Profile' },
            category: { type: 'text', label: 'Profile Category', default: 'damage_types' },
            description: { type: 'textarea', aiEnabled: true, label: 'Description & Lore' },
            mechanic: { type: 'textarea', label: 'Damage Mechanics & Special Properties' },
            resistances: { type: 'textarea', label: 'Resistances & Vulnerabilities' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    maneuvers: {
        label: 'COMBAT MANEUVERS',
        hideFromMenu: true,
        viewType: 'table',
        directory_columns: ['name', 'action_type', 'category', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Maneuver Name' },
            action_type: { type: 'text', label: 'Action Type (Standard, Movement, Reaction, Free)' },
            category: { type: 'text', label: 'Maneuver Category', default: 'maneuvers' },
            description: { type: 'textarea', aiEnabled: true, label: 'Description' },
            mechanic: { type: 'textarea', label: 'Mechanical Resolution' },
            prerequisite: { type: 'multiselect', source: 'prerequisite', manageable: true, label: 'Prerequisites' },
            note: { type: 'textarea', label: 'Architect Notes' }
        }
    },
    synthesis: {
        label: 'CRISP VISUAL SYNTHESIS',
        hideFromMenu: true,
        viewType: 'table',
        directory_columns: ['name', 'synthesis_type', 'description'],
        fields: {
            name: { type: 'text', required: true, label: 'Synthesis Keyframe Name' },
            synthesis_type: { type: 'text', label: 'Synthesis Classification' },
            description: { type: 'textarea', aiEnabled: true, label: 'Visual Keyframe Motifs & Summary' },
            crisp_prompt: { type: 'textarea', label: 'CRISP Rendering Prompt Template' },
            mechanic: { type: 'textarea', label: 'Full Synthesis Specification' },
            note: { type: 'textarea', label: 'Architect Notes' },
            ...ADE_CONSOLIDATED_LOREBOOK_FIELDS
        }
    },
    tools: {
        label: 'MATRIX TOOLS',
        isParent: true,
        viewType: 'landing',
        subItems: ['tool_economatrix', 'tool_technology', 'tool_scaling'],
        description: 'Standalone Economatrix TSC, Technology TL0-TL5, and 14-Tier Volumetric Scaling calculators.'
    },
    tool_economatrix: {
        label: 'ECONOMATRIX SUITE',
        parent: 'tools',
        hideFromMenu: true,
        viewType: 'tool',
        isVirtualTool: true,
        description: 'TSC credit valuation, starting wealth, liquidity gaps, fabrication timelines, and interstellar trade.'
    },
    tool_technology: {
        label: 'TECHNOLOGY TL0-TL5',
        parent: 'tools',
        hideFromMenu: true,
        viewType: 'tool',
        isVirtualTool: true,
        description: '17-domain civilization profiler, adaptive matter, technologist bonuses, and TL operator penalties.'
    },
    tool_scaling: {
        label: '14-TIER SCALING',
        parent: 'tools',
        hideFromMenu: true,
        viewType: 'tool',
        isVirtualTool: true,
        description: 'Volumetric scaling matrix, die-step ladder, fluid combat, meta-tech amplification, and starship overblast.'
    }
};

export const DEVELOPMENT_FIELDS_GROUPS = [
  {
    id: 'system',
    label: 'System & Core Rules',
    icon: '⚙️',
    description: 'Foundational prerequisites, math formulas, and modifier logic applied system-wide.'
  },
  {
    id: 'species_anatomy',
    label: 'Species, Anatomy & Locomotion',
    icon: '🧬',
    description: 'Biological taxonomy, movement profiles, scaling factors, and cybernetic locations.'
  },
  {
    id: 'metaphysics_combat',
    label: 'Metaphysics & Combat Rules',
    icon: '🔮',
    description: 'Invocation/discipline patterns, area shapes, ranges, targets, and critical outcome triggers.'
  },
  {
    id: 'equipment_crafting',
    label: 'Equipment, Crafting & Manufacturing',
    icon: '🛠️',
    description: 'Item classifications, manufacturing schematics, components, material resistances, and weapon modes.'
  },
  {
    id: 'societies_spheres',
    label: 'Societies & Spheres of Development',
    icon: '🏛️',
    description: 'Civilization structures and the 17 canonical technological/cultural spheres of societal progression (plus Synthetics & Computation companion matrices).'
  }
];

export const DEVELOPMENT_FIELDS_REGISTRY = [
  // System & Core Rules
  { key: 'prerequisite', group: 'system', label: 'Prerequisites', icon: '📋', desc: 'Prerequisite condition gates (attributes, skills, CR thresholds) required for features and items.' },
  { key: 'modifier', group: 'system', label: 'Modifiers', icon: '⚙️', desc: 'Constant, situational, and bonus modifiers altering character statistics and capabilities.' },
  { key: 'technology', group: 'system', label: 'Technology Profiles', icon: '⚡', desc: 'Tech Level (TL 0-5) baseline profiles, technological milestones, and era complexity CRs.' },
  { key: 'economatrix', group: 'system', label: 'Economatrix Commodities', icon: '💎', desc: 'Commodities, trade routes, lifestyles, resource units, and economic valuation formulas.' },
  { key: 'rules', group: 'system', label: 'Core Game Rules & Mechanics', icon: '📜', desc: 'Authoritative rules compendium, situational rulings, and core mechanical subsystems.' },
  { key: 'synthesis', group: 'system', label: 'HI-FI INK Visual Synthesis', icon: '🎨', desc: '266 canonical HI-FI INK visual rendering keyframes across species, factions, origins, occupations, and archetypes.' },

  // Species, Anatomy & Locomotion
  { key: 'species_lineage', group: 'species_anatomy', label: 'Species Lineages', icon: '👑', desc: 'Ancestral species bloodlines, base heritage CP packages, subspecies castes, and taxonomic families (Aeld, Asi, Aulurans, Humans, Gen-E, Kitin, Orll, Progenitors, Sha\'Nor, Synthetics, Independent Xenotypes).' },
  { key: 'species_type', group: 'species_anatomy', label: 'Species Types', icon: '🧬', desc: 'Biological and synthetic classifications (Humanoid, Cybernetic, Xenobiological, etc.).' },
  { key: 'species_size', group: 'species_anatomy', label: 'Species Sizes & Scaling', icon: '📐', desc: 'Size categories, scaling multipliers, height/weight boundaries, and reach modifiers.' },
  { key: 'species_movement', group: 'species_anatomy', label: 'Species Movements', icon: '🏃', desc: 'Locomotion methods (Bipedal, Flight, Burrowing, Aquatic, Zero-G, etc.).' },
  { key: 'augmentation_type', group: 'species_anatomy', label: 'Augmentation Types', icon: '🦾', desc: 'Cybernetic, bioware, nanotech, and esoteric augmentation classifications.' },
  { key: 'body_location', group: 'species_anatomy', label: 'Body Locations', icon: '🫀', desc: 'Anatomical installation slots for cybernetics, armor plates, and modules.' },

  // Metaphysics & Combat Rules
  { key: 'disciplines', group: 'metaphysics_combat', label: 'Disciplines', icon: '🔮', desc: 'Metaphysical schools and magical/psionic traditions and skill associations.' },
  { key: 'area', group: 'metaphysics_combat', label: 'Area Patterns', icon: '🌐', desc: 'Area of effect geometry (Radius, Cone, Line, Wall, Cube, Aura, Chain).' },
  { key: 'effect', group: 'metaphysics_combat', label: 'Effect Types', icon: '⚡', desc: 'Energy and metaphysical damage profiles (Thermal, Kinetic, Cryo, Psionic, EMP).' },
  { key: 'range', group: 'metaphysics_combat', label: 'Ranges', icon: '🎯', desc: 'Standard tactical ranges (Touch, Close, Medium, Long, Extreme, Planetary).' },
  { key: 'target', group: 'metaphysics_combat', label: 'Target Specifications', icon: '🎯', desc: 'Targeting rules and restrictions (Self, Single Creature, Point in Space, Object).' },
  { key: 'critical_effect', group: 'metaphysics_combat', label: 'Critical Effects', icon: '💥', desc: 'Weapon critical strike outcome tables and lingering conditions.' },
  { key: 'critical_success_effect', group: 'metaphysics_combat', label: 'Critical Success Effects', icon: '🌟', desc: 'Bonus outcomes on natural/critical successes in invocations and weapons.' },
  { key: 'critical_failure_effect', group: 'metaphysics_combat', label: 'Critical Failure Effects', icon: '⚠️', desc: 'Mishap, backlash, and fumble outcome tables on critical failures.' },
  { key: 'conditions', group: 'metaphysics_combat', label: 'Tactical Conditions & Status Effects', icon: '🩺', desc: 'Tactical status conditions (Bleeding, Blinded, Burning, Stunned, etc.) and removal CRs.' },
  { key: 'damage_types', group: 'metaphysics_combat', label: 'Damage Types & Energy Profiles', icon: '⚡', desc: 'Kinetic, energy, environmental, and exotic damage type profiles and immunities.' },
  { key: 'maneuvers', group: 'metaphysics_combat', label: 'Combat Maneuvers & Tactical Actions', icon: '🤺', desc: 'Tactical combat actions, offensive maneuvers, defensive reactions, and timing rules.' },

  // Equipment, Crafting & Manufacturing
  { key: 'gear_category', group: 'equipment_crafting', label: 'Gear Categories', icon: '🎒', desc: 'Categorical grouping for general adventuring supplies, tools, and electronics.' },
  { key: 'availability', group: 'equipment_crafting', label: 'Availability Ratings', icon: '🏷️', desc: 'Market rarity, legality, and black-market procurement difficulty ratings.' },
  { key: 'creator', group: 'equipment_crafting', label: 'Creators & Manufacturers', icon: '🏭', desc: 'Corporate megacorps, artisan guilds, alien foundries, and weapon forges.' },
  { key: 'design', group: 'equipment_crafting', label: 'Designs & Schematics', icon: '📜', desc: 'Chassis archetypes, architectural frameworks, and styling blueprints.' },
  { key: 'component', group: 'equipment_crafting', label: 'Components & Modules', icon: '🧩', desc: 'Internal hardware parts, modular attachments, sub-assemblies, and mods.' },
  { key: 'classification', group: 'equipment_crafting', label: 'Classifications', icon: '🗂️', desc: 'Functional role classifications across weapons, armors, and vehicles.' },
  { key: 'material', group: 'equipment_crafting', label: 'Materials & Composites', icon: '🧱', desc: 'Metals, polymers, carbon weaves, crystal matrices, and alloy compositions.' },
  { key: 'resistance', group: 'equipment_crafting', label: 'Resistances & Defenses', icon: '🛡️', desc: 'Armor defensive types, kinetic shielding, energy deflection, and immunity ratings.' },
  { key: 'mode', group: 'equipment_crafting', label: 'Weapon & Armor Modes', icon: '🔄', desc: 'Operational firing modes (Single, Burst, Full-Auto, Charge, Defensive Brace).' },
  { key: 'special', group: 'equipment_crafting', label: 'Weapon Specials', icon: '⭐', desc: 'Unique weapon mechanics, specialized properties, and handling quirks.' },

  // Societies & Spheres of Development (17 Canonical Civilization Domains + Companion Matrices)
  { key: 'societies', group: 'societies_spheres', label: 'Societies Master', icon: '🏛️', desc: 'Complete societal profiles defining culture, tech/meta milestones, and spheres.' },
  { key: 'society_agriculture', group: 'societies_spheres', label: 'Society: Agriculture', icon: '🌾', desc: 'Food production, farming technologies, hydroponics, and ecosystem synthesis.' },
  { key: 'society_architecture', group: 'societies_spheres', label: 'Society: Architecture', icon: '🏙️', desc: 'Urban engineering, habitat construction, dome architecture, and megastructures.' },
  { key: 'society_biotechnology', group: 'societies_spheres', label: 'Society: Biotechnology', icon: '🧬', desc: 'Genetics, cloning, bio-engineering, neural crafting, and organism design.' },
  { key: 'society_commerce', group: 'societies_spheres', label: 'Society: Commerce', icon: '💰', desc: 'Economic models, banking networks, trade routes, currency, and resource exchange.' },
  { key: 'society_communication', group: 'societies_spheres', label: 'Society: Communication', icon: '📡', desc: 'Sub-space relays, ansible networks, holonet infrastructure, and telemetry.' },
  { key: 'society_computation', group: 'societies_spheres', label: 'Society: Computation', icon: '💻', desc: 'Data processing, quantum computing, algorithmic networks, and computational matrices.' },
  { key: 'society_devices', group: 'societies_spheres', label: 'Society: Devices', icon: '📱', desc: 'Consumer electronics, personal computing, sensors, tools, and apparatus.' },
  { key: 'society_education', group: 'societies_spheres', label: 'Society: Education', icon: '🎓', desc: 'Knowledge institutions, neural archives, apprenticeships, and academies.' },
  { key: 'society_energy', group: 'societies_spheres', label: 'Society: Energy', icon: '⚡', desc: 'Power generation, fusion reactors, antimatter taps, and solar arrays.' },
  { key: 'society_manufacturing', group: 'societies_spheres', label: 'Society: Manufacturing', icon: '🏗️', desc: 'Industrial automated fabrication, nano-forges, mass production, and orbital yards.' },
  { key: 'society_materials', group: 'societies_spheres', label: 'Society: Materials', icon: '🔬', desc: 'Material science, meta-materials, molecular metallurgy, and high-density plating.' },
  { key: 'society_medicine', group: 'societies_spheres', label: 'Society: Medicine', icon: '💉', desc: 'Healthcare infrastructure, cellular regeneration, trauma care, and panaceas.' },
  { key: 'society_meta_sciences', group: 'societies_spheres', label: 'Society: Meta Sciences', icon: '✨', desc: 'Parapsychology, Aetherium containment, Magi/Psi-Tech integration, and Unified Resonance engineering.' },
  { key: 'society_science', group: 'societies_spheres', label: 'Society: Science', icon: '🔭', desc: 'Empirical and unified scientific disciplines, research laboratories, and theoretical physics.' },
  { key: 'society_society', group: 'societies_spheres', label: 'Society & Governance', icon: '⚖️', desc: 'Government models, legal systems, social stratification, and civic governance frameworks.' },
  { key: 'society_synthetic_intelligence', group: 'societies_spheres', label: 'Synthetic Intelligence', icon: '🤖', desc: 'Reflexive automation, self-aware AI, Artificial General Intelligence (AGI), and Hyper Intellect (ASI).' },
  { key: 'society_synthetics', group: 'societies_spheres', label: 'Society: Synthetics', icon: '🦿', desc: 'Android chassis, synthetic biology, cybernetic integration, and automaton labor.' },
  { key: 'society_transportation', group: 'societies_spheres', label: 'Society: Transportation', icon: '🚀', desc: 'Planetary transit, GEV vehicles, reaction FTL, Tangent Space drives, and spatial gateways.' },
  { key: 'society_weaponry', group: 'societies_spheres', label: 'Society: Weaponry', icon: '⚔️', desc: 'Military doctrines, planetary defense grids, ordinance, and arms advancement.' },
];

export const isDevelopmentField = (key) => DEVELOPMENT_FIELDS_REGISTRY.some(f => f.key === key);
export const getDevelopmentField = (key) => DEVELOPMENT_FIELDS_REGISTRY.find(f => f.key === key);
export const getDevelopmentFieldGroup = (groupId) => DEVELOPMENT_FIELDS_GROUPS.find(g => g.id === groupId);

/**
 * Master 7-Tier Universal Field Order Weights
 * Tier 1 (0-99): Core Identity & Classification
 * Tier 2 (100-199): Capabilities & Prerequisites
 * Tier 3 (200-299): Technological & Metaphysical Milestones
 * Tier 4 (300-399): Economy & Universal Sub-Widgets
 * Tier 5 (400-499): Domain-Specific Mechanics & Statistics
 * Tier 6 (500-599): Societal, Tactical & Operational Attributes
 * Tier 7 (600-699): Lore, Rules, AI Generation & Design Notes
 */
export const FIELD_ORDER_WEIGHTS = {
  // Tier 1: Core Identity & Classification
  name: 10,
  title: 15,
  parent_species: 20,
  lineage: 22,
  base_chassis: 23,
  subspecies: 24,
  homeworld: 25,
  inherent_traits: 26,
  stigma: 28,
  entry_type: 30,
  category: 35,
  economic_type: 37,
  type: 40,
  subtype: 42,
  size: 45,
  sizeCategory: 45,
  movement: 50,
  frame: 52,
  footprint: 54,
  height_class: 56,
  stories: 58,
  domain: 60,
  is_specialization: 65,
  base_skill: 68,
  faction_skin: 70,
  style: 72,
  availability: 75,
  rarity: 78,
  starClass: 80,
  orbitalZone: 82,
  threatTier: 85,
  competencyRole: 87,
  designation: 88,
  bossType: 89,
  isSynthetic: 90,

  // Tier 2: Prerequisites & Core Conditions
  prerequisite: 100,
  trait: 110,
  discipline: 120,
  disciplines: 122,
  meta_skill: 125,
  location: 130,
  body_locations: 132,
  skill: 135,
  essential_skills: 138,
  signature_features: 140,
  recommended_species: 141,
  recommended_occupations: 142,
  recommended_origins: 144,
  recommended_factions: 146,
  recommended_skills: 147,
  recommended_features: 148,
  recommended_tl: 149,
  recommended_ml: 150,
  level: 151,

  // Tier 3: Technological & Metaphysical Milestones
  tech_level: 200,
  tl: 200,
  techLevel: 200,
  meta_level: 210,
  ml: 210,
  metaLevel: 210,

  // Tier 4: Economy & Universal Sub-Widgets
  costs: 300,
  base_cost: 305,
  trade_code_modifiers: 308,
  modifiers: 310,
  modifications: 320,
  sockets: 330,
  critical_details: 340,
  base_dc: 350,
  craft_dc: 360,
  design_dc: 370,
  wealthModifier: 380,

  // Tier 5: Domain-Specific Mechanics & Statistics
  classification: 400,
  quality: 402,
  durability: 404,
  weight: 406,
  sp: 410,
  dr: 412,
  damage: 415,
  damage_type: 417,
  ap: 420,
  accuracy: 422,
  attack_rate: 424,
  range: 426,
  area: 428,
  effect: 430,
  target: 432,
  cast_time: 434,
  duration: 436,
  wielding: 438,
  modes: 440,
  special: 442,
  ammunition: 444,
  power_source: 446,
  material: 448,
  resistance: 450,
  coverage: 452,
  max_dex: 454,
  mobility_penalty: 456,
  carried_shield: 458,
  propulsion: 460,
  armor_plating: 462,
  vft_mode: 464,
  pilot_agility: 466,
  handling: 468,
  security_level: 470,
  primary_purpose: 472,
  workspace_scale: 474,
  computer_pr: 476,
  software_level: 478,
  epr_rating: 480,
  supply_die: 482,
  enhancement_type: 484,
  invocation_rank: 486,
  scale_tier: 488,
  daily_charges: 490,
  environment: 492,
  origin: 494,
  creator: 496,
  design: 498,
  component: 499,

  // Tier 6: Societal, Planetary & Tactical Attributes
  society: 500,
  archetype: 505,
  sphere: 508,
  core_concept: 510,
  summary: 512,
  quote: 514,
  tactical_role: 516,
  primary_attribute: 518,
  secondary_attribute: 520,
  key_attributes: 522,
  atmosphere: 525,
  hydrography: 528,
  biosphere: 530,
  population: 532,
  government: 535,
  government_type: 536,
  lawLevel: 538,
  law_order: 539,
  starport: 540,
  tradeCodes: 542,
  factionArchetype: 545,
  attitude: 548,
  goals: 550,
  social_strengths: 552,
  social_weaknesses: 554,
  driving_mandate: 556,
  motto: 558,
  core_beliefs: 560,
  social_structure: 562,
  outsider_view: 564,
  leadership: 566,
  succession: 568,
  primary_exports: 570,
  economic_model: 572,
  military_doctrine: 574,
  key_units: 576,
  naval_assets: 578,
  design_language: 580,
  gear_aesthetic: 582,
  lighting_mood: 584,
  colloquialisms: 586,
  symbol_sigil: 588,
  tacticalBehaviors: 590,
  quirks: 592,
  adventureHooks: 594,

  // Tier 7: Lore, Rules, AI Generation & Designer Notes
  description: 600,
  body: 610,
  image_prompt: 620,
  keywords: 625,
  negative_keywords: 626,
  mechanic: 630,
  guide: 640,
  laws_of_physics: 650,
  history: 652,
  geography: 654,
  culture: 656,
  points_of_interest: 658,
  inhabitants: 660,
  practices: 662,
  oneLinePitch: 664,
  propertySubcategory: 36,
  originHistory: 665,
  aestheticForm: 666,
  narrativeSignificance: 667,
  limitationsCosts: 668,
  societalImpact: 669,
  interactiveType: 670,
  vttInteractionDC: 671,
  lootTable: 672,
  primaryTriggers: 680,
  secondaryTriggers: 681,
  triggerRegex: 682,
  loreSnippet: 683,
  injectionPriority: 684,
  conditionExpression: 685,
  alwaysActive: 686,
  note: 690,
  parent: 695,
  order: 698
};

/**
 * Returns sorted field keys according to the 7-Tier Universal Master Order.
 *
 * @param {object} fieldsObj - Category field definitions map
 * @returns {string[]} Array of sorted field keys
 */
export function getSortedCategoryFieldKeys(fieldsObj) {
  if (!fieldsObj || typeof fieldsObj !== 'object') return [];
  return Object.keys(fieldsObj).sort((a, b) => {
    const weightA = FIELD_ORDER_WEIGHTS[a] ?? 450;
    const weightB = FIELD_ORDER_WEIGHTS[b] ?? 450;
    if (weightA !== weightB) return weightA - weightB;
    return a.localeCompare(b);
  });
}

