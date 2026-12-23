export const ATTRIBUTE_OPTIONS = [
  { value: 'attr-strength', label: 'STR' },
  { value: 'attr-agility', label: 'AGI' },
  { value: 'attr-stamina', label: 'STA' },
  { value: 'attr-intellect', label: 'INT' },
  { value: 'attr-wisdom', label: 'WIS' },
  { value: 'attr-charisma', label: 'CHA' }
];

export const LEFT_COLUMN_CONFIG = [
  {
    key: 'physical',
    title: 'Physical Skills',
    icon: '🏃',
    color: 'text-emerald-400',
    border: 'border-emerald-900/50',
    accentBorder: 'border-emerald-500/60'
  },
  {
    key: 'mental',
    title: 'Mental Skills',
    icon: '🧠',
    color: 'text-blue-400',
    border: 'border-blue-900/50',
    accentBorder: 'border-blue-500/60'
  }
];

export const RIGHT_COLUMN_CONFIG = [
  {
    key: 'social',
    title: 'Social Skills',
    icon: '🗣️',
    color: 'text-cyan-400',
    border: 'border-cyan-900/50',
    accentBorder: 'border-cyan-500/60'
  },
  {
    key: 'combat',
    title: 'Combat Skills',
    icon: '⚔️',
    color: 'text-amber-400',
    border: 'border-amber-900/50',
    accentBorder: 'border-amber-500/60'
  },
  {
    key: 'meta',
    title: 'Metafocus Skills',
    icon: '🔮',
    color: 'text-purple-400',
    border: 'border-purple-900/50',
    accentBorder: 'border-purple-500/60'
  }
];

export const CATEGORY_CONFIG_MAP = {
  physical: LEFT_COLUMN_CONFIG[0],
  mental: LEFT_COLUMN_CONFIG[1],
  social: RIGHT_COLUMN_CONFIG[0],
  combat: RIGHT_COLUMN_CONFIG[1],
  meta: RIGHT_COLUMN_CONFIG[2]
};

export const TABS_CONFIG = [
  {
    key: 'physical',
    title: 'Physical',
    color: 'text-emerald-400',
    activeBg: 'bg-emerald-950/40',
    activeBorder: 'border-emerald-500'
  },
  {
    key: 'mental',
    title: 'Mental',
    color: 'text-blue-400',
    activeBg: 'bg-blue-950/40',
    activeBorder: 'border-blue-500'
  },
  {
    key: 'social',
    title: 'Social',
    color: 'text-cyan-400',
    activeBg: 'bg-cyan-950/40',
    activeBorder: 'border-cyan-500'
  },
  {
    key: 'combat',
    title: 'Combat',
    color: 'text-amber-400',
    activeBg: 'bg-amber-950/40',
    activeBorder: 'border-amber-500'
  },
  {
    key: 'meta',
    title: 'Metafocus',
    color: 'text-purple-400',
    activeBg: 'bg-purple-950/40',
    activeBorder: 'border-purple-500'
  },
  {
    key: 'all',
    title: 'All Skills',
    color: 'text-white',
    activeBg: 'bg-slate-900/50',
    activeBorder: 'border-white'
  }
];
