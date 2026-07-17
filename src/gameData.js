export const DEFAULT_PROFILE = {
  name: 'Alex Developer',
  username: 'alexdev',
  avatar: 'AD',
  bio: 'Building the future, one quest at a time.',
  joinedDate: '2025-01-15',
};

export const QUESTS = [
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

export const ROADMAPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: '🎨',
    color: 'from-blue-500 to-cyan-500',
    milestones: ['HTML Basics', 'CSS Mastery', 'JavaScript DOM', 'React Fundamentals', 'Advanced CSS', 'Performance'],
    progress: 0,
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: '⚡',
    color: 'from-violet-500 to-purple-500',
    milestones: ['HTTP Protocol', 'REST APIs', 'Databases', 'Authentication', 'Caching', 'Microservices'],
    progress: 0,
  },
  {
    id: 'react',
    title: 'React',
    icon: '⚛️',
    color: 'from-cyan-500 to-blue-500',
    milestones: ['Components', 'Props & State', 'Hooks', 'Context', 'Performance', 'Testing'],
    progress: 0,
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    icon: '🟨',
    color: 'from-amber-500 to-yellow-500',
    milestones: ['Variables', 'Functions', 'Arrays', 'Objects', 'Async', 'ES6+'],
    progress: 0,
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    icon: '🔷',
    color: 'from-blue-600 to-indigo-600',
    milestones: ['Types', 'Interfaces', 'Generics', 'Utility Types', 'Decorators', 'Advanced Patterns'],
    progress: 0,
  },
  {
    id: 'git',
    title: 'Git',
    icon: '🔀',
    color: 'from-orange-500 to-red-500',
    milestones: ['Init & Commit', 'Branching', 'Merging', 'Rebasing', 'Remote', 'Workflows'],
    progress: 0,
  },
  {
    id: 'node',
    title: 'Node',
    icon: '🟢',
    color: 'from-green-500 to-emerald-500',
    milestones: ['Modules', 'File System', 'HTTP Server', 'Express', 'Middleware', 'Streams'],
    progress: 0,
  },
  {
    id: 'python',
    title: 'Python',
    icon: '🐍',
    color: 'from-yellow-500 to-green-500',
    milestones: ['Syntax', 'Data Structures', 'Functions', 'OOP', 'Modules', 'Async'],
    progress: 0,
  },
];

export const ACHIEVEMENTS = [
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

export const SKILL_TREE = {
  nodes: [
    { id: 'html', label: 'HTML', x: 50, y: 10, requires: [], category: 'frontend' },
    { id: 'css', label: 'CSS', x: 30, y: 30, requires: ['html'], category: 'frontend' },
    { id: 'js', label: 'JavaScript', x: 70, y: 30, requires: ['html'], category: 'frontend' },
    { id: 'react', label: 'React', x: 50, y: 50, requires: ['css', 'js'], category: 'frontend' },
    { id: 'ts', label: 'TypeScript', x: 30, y: 70, requires: ['js'], category: 'frontend' },
    { id: 'next', label: 'Next.js', x: 70, y: 70, requires: ['react', 'ts'], category: 'frontend' },
    { id: 'node', label: 'Node.js', x: 20, y: 50, requires: ['js'], category: 'backend' },
    { id: 'express', label: 'Express', x: 10, y: 70, requires: ['node'], category: 'backend' },
    { id: 'db', label: 'Databases', x: 80, y: 50, requires: ['js'], category: 'backend' },
    { id: 'api', label: 'API Design', x: 90, y: 70, requires: ['express', 'db'], category: 'backend' },
    { id: 'git', label: 'Git', x: 50, y: 90, requires: ['react'], category: 'tools' },
    { id: 'docker', label: 'Docker', x: 30, y: 90, requires: ['node', 'express'], category: 'tools' },
    { id: 'aws', label: 'Cloud', x: 70, y: 90, requires: ['api', 'docker'], category: 'tools' },
  ],
};

export const LEADERBOARD = [
  { id: 1, name: 'Sarah Chen', avatar: 'SC', xp: 4850, level: 6, streak: 45, rank: 1 },
  { id: 2, name: 'Marcus Johnson', avatar: 'MJ', xp: 3920, level: 5, streak: 32, rank: 2 },
  { id: 3, name: 'Elena Rodriguez', avatar: 'ER', xp: 3650, level: 5, streak: 28, rank: 3 },
  { id: 4, name: 'Alex Developer', avatar: 'AD', xp: 0, level: 1, streak: 0, rank: 4, isUser: true },
  { id: 5, name: 'James Wilson', avatar: 'JW', xp: 2100, level: 4, streak: 15, rank: 5 },
  { id: 6, name: 'Priya Patel', avatar: 'PP', xp: 1850, level: 4, streak: 12, rank: 6 },
  { id: 7, name: 'David Kim', avatar: 'DK', xp: 1620, level: 3, streak: 8, rank: 7 },
  { id: 8, name: 'Lisa Anderson', avatar: 'LA', xp: 1400, level: 3, streak: 6, rank: 8 },
];

export const TESTIMONIALS = [
  { name: 'Sarah Chen', role: 'Senior Frontend Engineer @ Vercel', avatar: 'SC', text: 'DEVQUEST transformed how I approach daily learning. The gamification feels premium, not gimmicky.' },
  { name: 'Marcus Johnson', role: 'Full Stack Developer', avatar: 'MJ', text: 'Finally, a platform that makes coding practice addictive. I\'ve maintained a 30-day streak without even trying.' },
  { name: 'Elena Rodriguez', role: 'Engineering Lead @ Stripe', avatar: 'ER', text: 'The skill tree and roadmap system is brilliantly designed. It\'s like an RPG for your career growth.' },
];

export const FAQ_ITEMS = [
  { q: 'What is DEVQUEST?', a: 'DEVQUEST is a gamified learning platform for developers. Complete quests, earn XP, unlock achievements, and level up your skills — like Duolingo, but for coding.' },
  { q: 'Is DEVQUEST free?', a: 'Yes! DEVQUEST is completely free during our early access period. Premium features will be announced soon.' },
  { q: 'What technologies can I learn?', a: 'We cover Frontend, Backend, React, JavaScript, TypeScript, Git, Node.js, Python, and more — with new roadmaps added regularly.' },
  { q: 'How does the XP system work?', a: 'Complete quests to earn XP. As you accumulate XP, you level up through ranks: Beginner → Explorer → Developer → Engineer → Architect → Legend.' },
  { q: 'Can I use DEVQUEST offline?', a: 'Your progress is saved locally in your browser. No account required — just start learning.' },
  { q: 'How do streaks work?', a: 'Complete at least one quest per day to maintain your streak. Longer streaks unlock special achievements and bonus XP.' },
];

export const FEATURES = [
  { icon: '⚔️', title: 'Daily Quests', description: 'Fresh coding challenges every day, tailored to your skill level and learning path.' },
  { icon: '🗺️', title: 'Skill Roadmaps', description: 'Structured learning paths from beginner to expert across every major technology.' },
  { icon: '🏆', title: 'Achievements', description: 'Unlock badges and trophies as you hit milestones. Show off your progress.' },
  { icon: '📊', title: 'Progress Analytics', description: 'Track your learning time, streaks, and skill growth with beautiful visualizations.' },
  { icon: '🌳', title: 'Skill Trees', description: 'RPG-inspired skill trees that visualize your knowledge and unlock new paths.' },
  { icon: '👥', title: 'Leaderboards', description: 'Compete with developers worldwide. Climb the ranks and earn your place on the podium.' },
];

export const STATS = [
  { value: 50000, suffix: '+', label: 'Active Learners' },
  { value: 1200, suffix: '+', label: 'Coding Quests' },
  { value: 98, suffix: '%', label: 'Completion Rate' },
  { value: 4.9, suffix: '/5', label: 'User Rating', decimals: 1 },
];

export const DEFAULT_STATE = {
  totalXP: 0,
  level: 1,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  dailyGoal: 3,
  dailyCompleted: 0,
  quests: QUESTS.map(q => ({ ...q })),
  roadmaps: ROADMAPS.map(r => ({ ...r, progress: 0 })),
  achievements: ACHIEVEMENTS.map(a => ({ ...a, unlocked: false, unlockedAt: null })),
  unlockedSkills: ['html'],
  completedQuests: 0,
  learningMinutes: 0,
  activityLog: {},
  activityFeed: [],
  profile: { ...DEFAULT_PROFILE },
  settings: {
    accent: 'indigo',
    darkMode: true,
    notifications: true,
    soundEffects: true,
  },
  hasOnboarded: false,
  weeklyProgress: [0, 0, 0, 0, 0, 0, 0],
};
