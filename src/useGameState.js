import { useState, useEffect, useCallback, useRef } from 'react';
import { DEFAULT_STATE } from './gameData';
import { getLevelFromXP, getTodayKey } from './gameUtils';

const STORAGE_KEY = 'devquest-state';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        quests: mergeQuests(parsed.quests),
        roadmaps: mergeRoadmaps(parsed.roadmaps),
        achievements: mergeAchievements(parsed.achievements),
        profile: { ...DEFAULT_STATE.profile, ...parsed.profile },
        settings: { ...DEFAULT_STATE.settings, ...parsed.settings },
      };
    }
  } catch {
    /* use default */
  }
  return { ...DEFAULT_STATE, quests: DEFAULT_STATE.quests.map(q => ({ ...q })) };
}

function mergeQuests(saved) {
  const savedMap = new Map((saved || []).map(q => [q.id, q]));
  return DEFAULT_STATE.quests.map(q => ({ ...q, ...savedMap.get(q.id) }));
}

function mergeRoadmaps(saved) {
  const savedMap = new Map((saved || []).map(r => [r.id, r]));
  return DEFAULT_STATE.roadmaps.map(r => ({ ...r, ...savedMap.get(r.id) }));
}

function mergeAchievements(saved) {
  const savedMap = new Map((saved || []).map(a => [a.id, a]));
  return DEFAULT_STATE.achievements.map(a => ({ ...a, ...savedMap.get(a.id) }));
}

function checkAchievements(state) {
  const achievements = state.achievements.map(a => {
    if (a.unlocked) return a;
    let unlocked = false;
    switch (a.type) {
      case 'quest':
        unlocked = state.completedQuests >= a.threshold;
        break;
      case 'streak':
        unlocked = state.streak >= a.threshold;
        break;
      case 'xp':
        unlocked = state.totalXP >= a.threshold;
        break;
      case 'level':
        unlocked = state.level >= a.threshold;
        break;
      case 'category': {
        const catCount = state.quests.filter(q => q.category === a.category && q.status === 'completed').length;
        unlocked = catCount >= a.threshold;
        break;
      }
      case 'roadmap':
        unlocked = state.roadmaps.some(r => r.progress >= 100);
        break;
      default:
        break;
    }
    if (unlocked) return { ...a, unlocked: true, unlockedAt: new Date().toISOString() };
    return a;
  });
  return achievements;
}

function updateStreak(state) {
  const today = getTodayKey();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().split('T')[0];

  let { streak, longestStreak, lastActiveDate, dailyCompleted } = state;

  if (lastActiveDate !== today) {
    if (lastActiveDate === yesterdayKey) {
      /* streak continues when they complete a quest today */
    } else if (lastActiveDate && lastActiveDate !== today) {
      streak = 0;
    }
    dailyCompleted = 0;
  }

  return { streak, longestStreak, lastActiveDate, dailyCompleted };
}

export function useGameState() {
  const [state, setState] = useState(loadState);
  const [levelUpEvent, setLevelUpEvent] = useState(null);
  const [xpGainEvent, setXpGainEvent] = useState(null);
  const [achievementEvent, setAchievementEvent] = useState(null);
  const prevLevel = useRef(state.level);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addXP = useCallback((amount, source = 'Quest') => {
    setState(prev => {
      const newXP = prev.totalXP + amount;
      const newLevel = getLevelFromXP(newXP);
      const today = getTodayKey();
      const streakData = updateStreak(prev);

      let streak = streakData.streak;
      if (prev.lastActiveDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayKey = yesterday.toISOString().split('T')[0];
        if (!prev.lastActiveDate || prev.lastActiveDate === yesterdayKey) {
          streak = prev.streak + 1;
        } else {
          streak = 1;
        }
      }

      const longestStreak = Math.max(prev.longestStreak, streak);
      const dailyCompleted = (prev.lastActiveDate === today ? prev.dailyCompleted : 0) + 1;

      const weeklyProgress = [...prev.weeklyProgress];
      const dayIndex = new Date().getDay();
      weeklyProgress[dayIndex] = (weeklyProgress[dayIndex] || 0) + 1;

      const activityLog = { ...prev.activityLog };
      activityLog[today] = (activityLog[today] || 0) + 1;

      const activityFeed = [
        { id: Date.now(), type: 'xp', message: `+${amount} XP from ${source}`, time: new Date().toISOString() },
        ...prev.activityFeed.slice(0, 19),
      ];

      let newState = {
        ...prev,
        totalXP: newXP,
        level: newLevel,
        streak,
        longestStreak,
        lastActiveDate: today,
        dailyCompleted,
        weeklyProgress,
        activityLog,
        activityFeed,
      };

      newState.achievements = checkAchievements(newState);

      if (newLevel > prevLevel.current) {
        setLevelUpEvent({ level: newLevel, from: prevLevel.current });
        prevLevel.current = newLevel;
      }

      setXpGainEvent({ amount, id: Date.now() });

      const newAchievements = newState.achievements.filter(
        (a, i) => a.unlocked && !prev.achievements[i]?.unlocked
      );
      if (newAchievements.length > 0) {
        setAchievementEvent(newAchievements[0]);
      }

      return newState;
    });
  }, []);

  const startQuest = useCallback((questId) => {
    setState(prev => ({
      ...prev,
      quests: prev.quests.map(q =>
        q.id === questId ? { ...q, status: 'in-progress' } : q
      ),
      activityFeed: [
        { id: Date.now(), type: 'quest', message: `Started quest`, time: new Date().toISOString() },
        ...prev.activityFeed.slice(0, 19),
      ],
    }));
  }, []);

  const completeQuest = useCallback((questId) => {
    setState(prev => {
      const quest = prev.quests.find(q => q.id === questId);
      if (!quest || quest.status === 'completed') return prev;

      const newQuests = prev.quests.map(q =>
        q.id === questId ? { ...q, status: 'completed' } : q
      );

      const categoryMap = {
        Frontend: 'frontend', Backend: 'backend', React: 'react', JavaScript: 'javascript',
        TypeScript: 'typescript', Git: 'git', Node: 'node', Python: 'python',
        Algorithms: 'javascript', Architecture: 'backend',
      };
      const roadmapId = categoryMap[quest.category];
      const newRoadmaps = prev.roadmaps.map(r => {
        if (r.id === roadmapId) {
          const increment = 100 / r.milestones.length;
          return { ...r, progress: Math.min(r.progress + increment, 100) };
        }
        return r;
      });

      const skillMap = {
        Frontend: ['css'], Backend: ['node'], React: ['react'], JavaScript: ['js'],
        TypeScript: ['ts'], Git: ['git'], Node: ['node', 'express'], Python: ['js'],
        Algorithms: ['js'], Architecture: ['api', 'aws'],
      };
      const newSkills = skillMap[quest.category] || [];
      const unlockedSkills = [...new Set([...prev.unlockedSkills, ...newSkills])];

      let newState = {
        ...prev,
        quests: newQuests,
        roadmaps: newRoadmaps,
        completedQuests: prev.completedQuests + 1,
        learningMinutes: prev.learningMinutes + quest.time,
        unlockedSkills,
        activityFeed: [
          { id: Date.now(), type: 'complete', message: `Completed "${quest.title}"`, time: new Date().toISOString() },
          ...prev.activityFeed.slice(0, 19),
        ],
      };

      const newXP = prev.totalXP + quest.xp;
      const newLevel = getLevelFromXP(newXP);
      const today = getTodayKey();

      let streak = prev.streak;
      if (prev.lastActiveDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayKey = yesterday.toISOString().split('T')[0];
        streak = (!prev.lastActiveDate || prev.lastActiveDate === yesterdayKey) ? prev.streak + 1 : 1;
      }

      const activityLog = { ...prev.activityLog };
      activityLog[today] = (activityLog[today] || 0) + 1;

      newState = {
        ...newState,
        totalXP: newXP,
        level: newLevel,
        streak,
        longestStreak: Math.max(prev.longestStreak, streak),
        lastActiveDate: today,
        dailyCompleted: (prev.lastActiveDate === today ? prev.dailyCompleted : 0) + 1,
        activityLog,
        weeklyProgress: (() => {
          const wp = [...prev.weeklyProgress];
          wp[new Date().getDay()] = (wp[new Date().getDay()] || 0) + 1;
          return wp;
        })(),
      };

      newState.achievements = checkAchievements(newState);

      if (newLevel > prevLevel.current) {
        setLevelUpEvent({ level: newLevel, from: prevLevel.current });
        prevLevel.current = newLevel;
      }

      setXpGainEvent({ amount: quest.xp, id: Date.now() });

      const newAchievements = newState.achievements.filter(
        (a, i) => a.unlocked && !prev.achievements[i]?.unlocked
      );
      if (newAchievements.length > 0) {
        setAchievementEvent(newAchievements[0]);
      }

      return newState;
    });
  }, []);

  const updateProfile = useCallback((updates) => {
    setState(prev => ({
      ...prev,
      profile: { ...prev.profile, ...updates },
    }));
  }, []);

  const updateSettings = useCallback((updates) => {
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  }, []);

  const updateRoadmapProgress = useCallback((roadmapId, progress) => {
    setState(prev => {
      const newState = {
        ...prev,
        roadmaps: prev.roadmaps.map(r =>
          r.id === roadmapId ? { ...r, progress: Math.min(progress, 100) } : r
        ),
      };
      newState.achievements = checkAchievements(newState);
      return newState;
    });
  }, []);

  const setDailyGoal = useCallback((goal) => {
    setState(prev => ({ ...prev, dailyGoal: goal }));
  }, []);

  const onboard = useCallback(() => {
    setState(prev => ({ ...prev, hasOnboarded: true }));
  }, []);

  const exportProgress = useCallback(() => {
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'devquest-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importProgress = useCallback((file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        setState({
          ...DEFAULT_STATE,
          ...imported,
          quests: mergeQuests(imported.quests),
          roadmaps: mergeRoadmaps(imported.roadmaps),
          achievements: mergeAchievements(imported.achievements),
        });
        prevLevel.current = imported.level || 1;
      } catch {
        /* invalid file */
      }
    };
    reader.readAsText(file);
  }, []);

  const resetProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...DEFAULT_STATE, quests: DEFAULT_STATE.quests.map(q => ({ ...q })) });
    prevLevel.current = 1;
  }, []);

  const clearEvents = useCallback(() => {
    setLevelUpEvent(null);
    setXpGainEvent(null);
    setAchievementEvent(null);
  }, []);

  const getUserLeaderboardEntry = useCallback(() => ({
    id: 'user',
    name: state.profile.name,
    avatar: state.profile.avatar,
    xp: state.totalXP,
    level: state.level,
    streak: state.streak,
    isUser: true,
  }), [state]);

  return {
    state,
    addXP,
    startQuest,
    completeQuest,
    updateProfile,
    updateSettings,
    updateRoadmapProgress,
    setDailyGoal,
    onboard,
    exportProgress,
    importProgress,
    resetProgress,
    levelUpEvent,
    xpGainEvent,
    achievementEvent,
    clearEvents,
    getUserLeaderboardEntry,
  };
}
