// Extracted procedural generation presets for PcgAiStudioTab

export const PLANETARY_PRESETS = [
  { name: 'HD Island Archipelago', algorithm: 'cellular', oceanLevel: 65, scale: 40, octaves: 6, roughness: 0.6, climateBias: 0, scatterDensity: 40, resolution: 200, erosionPasses: 1, falloff: true, rivers: true, palette: 'terrestrial' },
  { name: 'HD Pangaea Continent', algorithm: 'simplex', oceanLevel: 32, scale: 90, octaves: 7, roughness: 0.48, climateBias: 10, scatterDensity: 35, resolution: 240, erosionPasses: 2, falloff: true, rivers: true, palette: 'terrestrial' },
  { name: 'Sci-Fi Alien Ringland', algorithm: 'simplex', oceanLevel: 55, scale: 70, octaves: 8, roughness: 0.7, climateBias: -20, scatterDensity: 50, resolution: 200, erosionPasses: 1, falloff: false, rivers: true, palette: 'scifi' },
  { name: 'Ultra Tectonic Plates', algorithm: 'voronoi', oceanLevel: 42, scale: 120, octaves: 5, roughness: 0.5, climateBias: 0, scatterDensity: 30, resolution: 240, erosionPasses: 0, falloff: false, rivers: false, palette: 'terrestrial' },
  { name: 'Volcanic Ash Wasteland', algorithm: 'simplex', oceanLevel: 35, scale: 50, octaves: 7, roughness: 0.8, climateBias: 85, scatterDensity: 20, resolution: 200, erosionPasses: 1, falloff: true, rivers: true, palette: 'volcanic' },
  { name: 'Glacial Fjords & Crags', algorithm: 'simplex', oceanLevel: 50, scale: 65, octaves: 8, roughness: 0.75, climateBias: -85, scatterDensity: 25, resolution: 240, erosionPasses: 2, falloff: true, rivers: true, palette: 'glacial' },
  { name: 'Badlands Canyon & Mesas', algorithm: 'simplex', oceanLevel: 25, scale: 75, octaves: 7, roughness: 0.65, climateBias: 60, scatterDensity: 30, resolution: 240, erosionPasses: 3, falloff: false, rivers: false, palette: 'badlands' },
  { name: 'Hyper-Arid Dune Desert', algorithm: 'simplex', oceanLevel: 15, scale: 85, octaves: 6, roughness: 0.45, climateBias: 90, scatterDensity: 15, resolution: 240, erosionPasses: 1, falloff: false, rivers: false, palette: 'desert' },
  { name: 'Jagged Tectonic Ravines', algorithm: 'voronoi', oceanLevel: 45, scale: 110, octaves: 8, roughness: 0.85, climateBias: 0, scatterDensity: 25, resolution: 240, erosionPasses: 2, falloff: false, rivers: true, palette: 'ravines' },
  { name: 'Abyssal Pelagic Seafloor', algorithm: 'simplex', oceanLevel: 80, scale: 95, octaves: 7, roughness: 0.55, climateBias: -10, scatterDensity: 45, resolution: 240, erosionPasses: 2, falloff: true, rivers: false, palette: 'seafloor' },
  { name: 'Sub-Zero Arctic Permafrost', algorithm: 'simplex', oceanLevel: 40, scale: 70, octaves: 7, roughness: 0.60, climateBias: -90, scatterDensity: 20, resolution: 240, erosionPasses: 2, falloff: true, rivers: true, palette: 'arctic' },
  { name: 'Ancient Old-Growth Forest', algorithm: 'cellular', oceanLevel: 38, scale: 60, octaves: 6, roughness: 0.50, climateBias: -15, scatterDensity: 65, resolution: 240, erosionPasses: 1, falloff: true, rivers: true, palette: 'forest' },
  { name: 'High-Altitude Alpine Mountains', algorithm: 'simplex', oceanLevel: 30, scale: 100, octaves: 8, roughness: 0.80, climateBias: -40, scatterDensity: 30, resolution: 240, erosionPasses: 3, falloff: false, rivers: true, palette: 'mountains' }
];

export const STARSHIP_PRESETS = [
  { name: 'Stealth Recon Corvette', depth: 3, symmetry: 'bilateral', corridorWidth: 1, hullArmor: 2, airlockCount: 2, theme: 'metal_deck' },
  { name: 'Heavy Battle Frigate', depth: 4, symmetry: 'bilateral', corridorWidth: 2, hullArmor: 3, airlockCount: 4, theme: 'metal_deck' },
  { name: 'Colony Dreadnought', depth: 5, symmetry: 'bilateral', corridorWidth: 2, hullArmor: 3, airlockCount: 6, theme: 'industrial' },
  { name: 'Orbital Spire Station', depth: 4, symmetry: 'none', corridorWidth: 2, hullArmor: 2, airlockCount: 4, theme: 'cyber_grid' }
];

export const CAVERN_PRESETS = [
  { name: 'Xeno Brood Hive', fillProb: 0.48, smoothIters: 5, liquidRatio: 0.20, liquidType: 'slime', scatterDensity: 40 },
  { name: 'Volcanic Lava Tubes', fillProb: 0.42, smoothIters: 4, liquidRatio: 0.30, liquidType: 'magma', scatterDensity: 20 },
  { name: 'Crystalline Grotto', fillProb: 0.40, smoothIters: 6, liquidRatio: 0.15, liquidType: 'water', scatterDensity: 45 },
  { name: 'Deep Abyssal Chasm', fillProb: 0.52, smoothIters: 4, liquidRatio: 0.25, liquidType: 'acid', scatterDensity: 25 }
];

export const MINING_PRESETS = [
  { name: 'Asteroid Core Quarry', floorRatio: 0.35, straightBias: 0.35, branches: 4, chambers: 5, railTracks: true },
  { name: 'Deep Tectonic Shaft', floorRatio: 0.25, straightBias: 0.75, branches: 2, chambers: 3, railTracks: true },
  { name: 'Smuggler Catacombs', floorRatio: 0.40, straightBias: 0.20, branches: 6, chambers: 6, railTracks: false },
  { name: 'Magma Vent Drifts', floorRatio: 0.30, straightBias: 0.50, branches: 3, chambers: 4, railTracks: true }
];

export const OUTPOST_PRESETS = [
  { name: 'Weyland Research Outpost', moduleSize: 6, openRatio: 0.45, perimeterWall: true, blastDoors: true },
  { name: 'Deep Space Habitat', moduleSize: 8, openRatio: 0.60, perimeterWall: false, blastDoors: true },
  { name: 'Planetary Perimeter Bunker', moduleSize: 6, openRatio: 0.35, perimeterWall: true, blastDoors: true }
];

export const DECORATOR_PRESETS = [
  {
    label: 'Barricaded Blast & Amber Lights',
    prompt: 'barricaded blast doors, flickering amber warning lights, carbon scoring on bulkheads'
  },
  {
    label: 'Corporate Research Lab',
    prompt: 'derelict corporate research lab with heavy tactical cover, plasma hazards, and barricaded blast doors'
  },
  {
    label: 'Military Bunker (Red Alert)',
    prompt: 'abandoned military bunker with emergency red flashing lights, heavy cover barricades, and blast craters'
  },
  {
    label: 'Cryo-Containment Facility',
    prompt: 'cryo-containment facility with cold blue luminaries, frozen terminals, and reinforced airlocks'
  },
  {
    label: 'Smuggler Docking Bay',
    prompt: 'smuggler docking bay with cargo clutter, yellow hazard striping, and locked blast doors'
  },
  {
    label: 'Badlands Outpost (Dust & Mesas)',
    prompt: 'arid badlands outpost with terracotta amber lights, boulder cover, chasm fissures, and sandstorm haze'
  },
  {
    label: 'Desert Extraction Station',
    prompt: 'desert refinery oasis with solar gold lights, sandbag barricades, and heavy smoke haze'
  },
  {
    label: 'Tectonic Basalt Ravine',
    prompt: 'deep basalt ravine rift with chasm rift blue beacons, sheer drop hazards, and heavy rock rubble cover'
  },
  {
    label: 'Benthic Seafloor Research Pod',
    prompt: 'deep sea benthic trench lab with bioluminescent green-blue glow, coral organic cover, and spore marine snow'
  },
  {
    label: 'Arctic Glacial Outpost',
    prompt: 'sub-zero arctic research bunker with pale blue luminaries, permafrost ice cover, and reinforced airlocks'
  },
  {
    label: 'Old-Growth Forest Encampment',
    prompt: 'dense ancient forest clearing with emerald green illumination, mossy tree cover, and drifting spores'
  },
  {
    label: 'Alpine Mountain Observatory',
    prompt: 'high mountain crag observatory with alpine starlight beacons, granite boulder cover, and blast doors'
  }
];

