export const LEVEL_NAMES = ['Beginner', 'Explorer', 'Developer', 'Engineer', 'Architect', 'Legend'];

export const XP_PER_LEVEL = [0, 100, 300, 600, 1000, 1500, 2200];

export const RANKS = [
  { minLevel: 1, name: 'Novice', color: 'from-zinc-400 to-zinc-500' },
  { minLevel: 2, name: 'Scout', color: 'from-green-400 to-emerald-500' },
  { minLevel: 3, name: 'Coder', color: 'from-blue-400 to-indigo-500' },
  { minLevel: 4, name: 'Builder', color: 'from-violet-400 to-purple-500' },
  { minLevel: 5, name: 'Master', color: 'from-amber-400 to-orange-500' },
  { minLevel: 6, name: 'Legend', color: 'from-rose-400 to-pink-500' },
];

export function getLevelFromXP(totalXP) {
  let level = 1;
  for (let i = XP_PER_LEVEL.length - 1; i >= 0; i--) {
    if (totalXP >= XP_PER_LEVEL[i]) {
      level = i + 1;
      break;
    }
  }
  return Math.min(level, LEVEL_NAMES.length);
}

export function getLevelName(level) {
  return LEVEL_NAMES[Math.min(level - 1, LEVEL_NAMES.length - 1)] || 'Beginner';
}

export function getXPForLevel(level) {
  return XP_PER_LEVEL[Math.min(level - 1, XP_PER_LEVEL.length - 1)] || 0;
}

export function getXPToNextLevel(totalXP, level) {
  if (level >= LEVEL_NAMES.length) return 0;
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForLevel(level + 1);
  const xpInLevel = totalXP - currentLevelXP;
  const xpNeeded = nextLevelXP - currentLevelXP;
  return { current: xpInLevel, needed: xpNeeded, percent: Math.min((xpInLevel / xpNeeded) * 100, 100) };
}

export function getRank(level) {
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (level >= r.minLevel) rank = r;
  }
  return rank;
}

export function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

export function getDifficultyColor(difficulty) {
  const colors = {
    Easy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    Medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    Hard: 'text-red-400 bg-red-500/10 border-red-500/20',
  };
  return colors[difficulty] || colors.Easy;
}

export function getDifficultyDot(difficulty) {
  const colors = { Easy: 'bg-emerald-400', Medium: 'bg-amber-400', Hard: 'bg-red-400' };
  return colors[difficulty] || colors.Easy;
}

export function formatTime(minutes) {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function generateHeatmapData(activityLog) {
  const data = [];
  const today = new Date();
  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    data.push({ date: key, count: activityLog[key] || 0 });
  }
  return data;
}

export function getHeatmapColor(count) {
  if (count === 0) return 'bg-white/5';
  if (count === 1) return 'bg-indigo-500/20';
  if (count <= 3) return 'bg-indigo-500/40';
  if (count <= 5) return 'bg-violet-500/60';
  return 'bg-purple-500/80';
}

export const ACCENT_COLORS = {
  indigo: { from: 'from-indigo-500', via: 'via-violet-500', to: 'to-purple-500', glow: 'shadow-indigo-500/25' },
  blue: { from: 'from-blue-500', via: 'via-cyan-500', to: 'to-indigo-500', glow: 'shadow-blue-500/25' },
  violet: { from: 'from-violet-500', via: 'via-purple-500', to: 'to-fuchsia-500', glow: 'shadow-violet-500/25' },
  emerald: { from: 'from-emerald-500', via: 'via-teal-500', to: 'to-cyan-500', glow: 'shadow-emerald-500/25' },
};

export function getAccentClasses(accent) {
  return ACCENT_COLORS[accent] || ACCENT_COLORS.indigo;
}
