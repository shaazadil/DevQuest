export const DEFAULT_GAME_STATE = {
  totalXP: 0,
  level: 1,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  dailyGoal: 3,
  dailyCompleted: 0,
  completedQuests: 0,
  learningMinutes: 0,
  activityLog: {},
  activityFeed: [],
  unlockedSkills: ['html'],
  hasOnboarded: false,
  weeklyProgress: [0, 0, 0, 0, 0, 0, 0],
  settings: {
    accent: 'indigo',
    darkMode: true,
    notifications: true,
    soundEffects: true,
  },
};

export const QUEST_TEMPLATES = [
  { id: 'q1', title: 'Master CSS Flexbox', difficulty: 'Easy', time: 15, xp: 25, category: 'Frontend', status: 'available' },
  { id: 'q2', title: 'Build a REST API Endpoint', difficulty: 'Medium', time: 30, xp: 50, category: 'Backend', status: 'available' },
  { id: 'q3', title: 'Implement React Hooks', difficulty: 'Medium', time: 25, xp: 45, category: 'React', status: 'available' },
  { id: 'q4', title: 'Solve Binary Search', difficulty: 'Hard', time: 45, xp: 80, category: 'Algorithms', status: 'available' },
  { id: 'q5', title: 'Git Branching Workflow', difficulty: 'Easy', time: 10, xp: 20, category: 'Git', status: 'available' },
  { id: 'q6', title: 'TypeScript Generics', difficulty: 'Hard', time: 40, xp: 75, category: 'TypeScript', status: 'available' },
  { id: 'q7', title: 'Async/Await Patterns', difficulty: 'Medium', time: 20, xp: 40, category: 'JavaScript', status: 'available' },
  { id: 'q8', title: 'Database Indexing', difficulty: 'Hard', time: 35, xp: 70, category: 'Backend', status: 'available' },
  { id: 'q9', title: 'Responsive Grid Layout', difficulty: 'Easy', time: 12, xp: 22, category: 'Frontend', status: 'available' },
  { id: 'q10', title: 'Node.js Streams', difficulty: 'Medium', time: 28, xp: 55, category: 'Node', status: 'available' },
  { id: 'q11', title: 'Python List Comprehensions', difficulty: 'Easy', time: 15, xp: 25, category: 'Python', status: 'available' },
  { id: 'q12', title: 'System Design Basics', difficulty: 'Hard', time: 50, xp: 90, category: 'Architecture', status: 'available' },
];

export const ROADMAP_TEMPLATES = [
  { id: 'frontend', title: 'Frontend', icon: '🎨', color: 'from-blue-500 to-cyan-500', milestones: ['HTML Basics', 'CSS Mastery', 'JavaScript DOM', 'React Fundamentals', 'Advanced CSS', 'Performance'], progress: 0 },
  { id: 'backend', title: 'Backend', icon: '⚡', color: 'from-violet-500 to-purple-500', milestones: ['HTTP Protocol', 'REST APIs', 'Databases', 'Authentication', 'Caching', 'Microservices'], progress: 0 },
  { id: 'react', title: 'React', icon: '⚛️', color: 'from-cyan-500 to-blue-500', milestones: ['Components', 'Props & State', 'Hooks', 'Context', 'Performance', 'Testing'], progress: 0 },
  { id: 'javascript', title: 'JavaScript', icon: '🟨', color: 'from-amber-500 to-yellow-500', milestones: ['Variables', 'Functions', 'Arrays', 'Objects', 'Async', 'ES6+'], progress: 0 },
  { id: 'typescript', title: 'TypeScript', icon: '🔷', color: 'from-blue-600 to-indigo-600', milestones: ['Types', 'Interfaces', 'Generics', 'Utility Types', 'Decorators', 'Advanced Patterns'], progress: 0 },
  { id: 'git', title: 'Git', icon: '🔀', color: 'from-orange-500 to-red-500', milestones: ['Init & Commit', 'Branching', 'Merging', 'Rebasing', 'Remote', 'Workflows'], progress: 0 },
  { id: 'node', title: 'Node', icon: '🟢', color: 'from-green-500 to-emerald-500', milestones: ['Modules', 'File System', 'HTTP Server', 'Express', 'Middleware', 'Streams'], progress: 0 },
  { id: 'python', title: 'Python', icon: '🐍', color: 'from-yellow-500 to-green-500', milestones: ['Syntax', 'Data Structures', 'Functions', 'OOP', 'Modules', 'Async'], progress: 0 },
];

export const ACHIEVEMENT_TEMPLATES = [
  { id: 'first-quest', title: 'First Quest', description: 'Complete your first quest', icon: '🎯', xpRequired: 0, type: 'quest', threshold: 1 },
  { id: 'streak-7', title: '7 Day Streak', description: 'Maintain a 7-day learning streak', icon: '🔥', xpRequired: 0, type: 'streak', threshold: 7 },
  { id: 'xp-100', title: '100 XP', description: 'Earn 100 total XP', icon: '⭐', xpRequired: 100, type: 'xp', threshold: 100 },
  { id: 'xp-500', title: '500 XP', description: 'Earn 500 total XP', icon: '💎', xpRequired: 500, type: 'xp', threshold: 500 },
  { id: 'react-beginner', title: 'React Beginner', description: 'Complete 3 React quests', icon: '⚛️', xpRequired: 0, type: 'category', category: 'React', threshold: 3 },
  { id: 'js-master', title: 'JavaScript Master', description: 'Complete 5 JavaScript quests', icon: '🟨', xpRequired: 0, type: 'category', category: 'JavaScript', threshold: 5 },
  { id: 'legend', title: 'Legend', description: 'Reach Legend level', icon: '👑', xpRequired: 0, type: 'level', threshold: 6 },
  { id: 'quest-10', title: 'Quest Hunter', description: 'Complete 10 quests', icon: '🏹', xpRequired: 0, type: 'quest', threshold: 10 },
  { id: 'streak-30', title: 'Dedicated', description: '30-day learning streak', icon: '💪', xpRequired: 0, type: 'streak', threshold: 30 },
  { id: 'roadmap-complete', title: 'Pathfinder', description: 'Complete a roadmap', icon: '🗺️', xpRequired: 0, type: 'roadmap', threshold: 1 },
];

export function buildInitialState(profile = {}) {
  return {
    ...DEFAULT_GAME_STATE,
    quests: QUEST_TEMPLATES.map(q => ({ ...q })),
    roadmaps: ROADMAP_TEMPLATES.map(r => ({ ...r })),
    achievements: ACHIEVEMENT_TEMPLATES.map(a => ({ ...a, unlocked: false, unlockedAt: null })),
    profile: {
      name: profile.name || 'New Developer',
      username: profile.username || 'newdev',
      avatar: profile.avatar || 'ND',
      bio: profile.bio || 'Building the future, one quest at a time.',
      joinedDate: new Date().toISOString().split('T')[0],
    },
  };
}

export function mergeGameState(saved, profile) {
  const base = buildInitialState(profile);
  if (!saved) return base;

  const questMap = new Map((saved.quests || []).map(q => [q.id, q]));
  const roadmapMap = new Map((saved.roadmaps || []).map(r => [r.id, r]));
  const achievementMap = new Map((saved.achievements || []).map(a => [a.id, a]));

  return {
    ...base,
    ...saved,
    quests: base.quests.map(q => ({ ...q, ...questMap.get(q.id) })),
    roadmaps: base.roadmaps.map(r => ({ ...r, ...roadmapMap.get(r.id) })),
    achievements: base.achievements.map(a => ({ ...a, ...achievementMap.get(a.id) })),
    profile: { ...base.profile, ...saved.profile, ...profile },
    settings: { ...base.settings, ...saved.settings },
  };
}

export function extractPersistedState(state) {
  const { profile, ...gameState } = state;
  return gameState;
}
