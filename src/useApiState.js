import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthContext';
import * as api from './api';
import { DEFAULT_STATE } from './gameData';
import { getLevelFromXP, getTodayKey } from './gameUtils';

const STORAGE_KEY = 'devquest-state';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...DEFAULT_STATE, ...parsed };
    }
  } catch {
    /* ignore */
  }
  return { ...DEFAULT_STATE };
}

export function useApiState() {
  const { token, user } = useAuth();
  const [state, setState] = useState(loadState);
  const [levelUpEvent, setLevelUpEvent] = useState(null);
  const [xpGainEvent, setXpGainEvent] = useState(null);
  const [achievementEvent, setAchievementEvent] = useState(null);
  const prevLevel = useRef(state.level);
  const syncTimeout = useRef(null);

  useEffect(() => {
    if (!user) return;
    const fetchState = async () => {
      try {
        const data = await api.me(token);
        if (data.gameState) setState(data.gameState);
      } catch {
        /* ignore */
      }
    };
    fetchState();
  }, [token, user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (!token) return;

    if (syncTimeout.current) clearTimeout(syncTimeout.current);
    syncTimeout.current = setTimeout(() => {
      api.syncProgress(token, state).catch(() => {
        /* ignore sync failures for now */
      });
    }, 1000);
    return () => clearTimeout(syncTimeout.current);
  }, [state, token]);

  const addXP = useCallback((amount, source = 'Quest') => {
    setState(prev => {
      const newXP = prev.totalXP + amount;
      const newLevel = getLevelFromXP(newXP);
      const today = getTodayKey();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = yesterday.toISOString().split('T')[0];
      let streak = prev.streak;
      if (prev.lastActiveDate !== today) {
        if (!prev.lastActiveDate || prev.lastActiveDate === yesterdayKey) {
          streak = prev.streak + 1;
        } else {
          streak = 1;
        }
      }
      const longestStreak = Math.max(prev.longestStreak, streak);
      const weeklyProgress = [...prev.weeklyProgress];
      weeklyProgress[new Date().getDay()] = (weeklyProgress[new Date().getDay()] || 0) + 1;
      const activityLog = { ...prev.activityLog, [today]: (prev.activityLog[today] || 0) + 1 };
      const activityFeed = [
        { id: Date.now(), type: 'xp', message: `+${amount} XP from ${source}`, time: new Date().toISOString() },
        ...prev.activityFeed.slice(0, 19),
      ];
      const dailyCompleted = prev.lastActiveDate === today ? prev.dailyCompleted + 1 : 1;
      const newState = {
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
      if (newLevel > prevLevel.current) {
        setLevelUpEvent({ level: newLevel, from: prevLevel.current });
        prevLevel.current = newLevel;
      }
      setXpGainEvent({ amount, id: Date.now() });
      return newState;
    });
  }, []);

  const startQuest = useCallback((questId) => {
    setState(prev => ({
      ...prev,
      quests: prev.quests.map(q => q.id === questId ? { ...q, status: 'in-progress' } : q),
    }));
  }, []);

  const completeQuest = useCallback((questId) => {
    setState(prev => {
      const quest = prev.quests.find(q => q.id === questId);
      if (!quest || quest.status === 'completed') return prev;
      const newQuests = prev.quests.map(q => q.id === questId ? { ...q, status: 'completed' } : q);
      const newXP = prev.totalXP + quest.xp;
      const newLevel = getLevelFromXP(newXP);
      const today = getTodayKey();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = yesterday.toISOString().split('T')[0];
      const streak = prev.lastActiveDate !== today
        ? (!prev.lastActiveDate || prev.lastActiveDate === yesterdayKey ? prev.streak + 1 : 1)
        : prev.streak;
      const longestStreak = Math.max(prev.longestStreak, streak);
      const weeklyProgress = [...prev.weeklyProgress];
      weeklyProgress[new Date().getDay()] = (weeklyProgress[new Date().getDay()] || 0) + 1;
      const activityLog = { ...prev.activityLog, [today]: (prev.activityLog[today] || 0) + 1 };
      const activityFeed = [
        { id: Date.now(), type: 'complete', message: `Completed "${quest.title}"`, time: new Date().toISOString() },
        ...prev.activityFeed.slice(0, 19),
      ];
      return {
        ...prev,
        quests: newQuests,
        totalXP: newXP,
        level: newLevel,
        streak,
        longestStreak,
        lastActiveDate: today,
        dailyCompleted: prev.lastActiveDate === today ? prev.dailyCompleted + 1 : 1,
        completedQuests: prev.completedQuests + 1,
        learningMinutes: prev.learningMinutes + quest.time,
        unlockedSkills: [...new Set([...prev.unlockedSkills, ...(quest.category === 'Backend' ? ['node'] : []), ...(quest.category === 'React' ? ['react'] : []), ...(quest.category === 'JavaScript' ? ['js'] : [])])],
        weeklyProgress,
        activityLog,
        activityFeed,
      };
    });
  }, []);

  const updateProfile = useCallback((payload) => {
    setState(prev => ({
      ...prev,
      profile: { ...prev.profile, ...payload },
    }));
    if (token) {
      api.updateProfile(token, payload).catch(() => {
        /* ignore */
      });
    }
  }, [token]);

  const updateSettings = useCallback((settings) => {
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, ...settings },
    }));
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
        setState({ ...DEFAULT_STATE, ...imported });
        prevLevel.current = imported.level || 1;
      } catch {
        /* invalid file */
      }
    };
    reader.readAsText(file);
  }, []);

  const resetProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...DEFAULT_STATE });
    prevLevel.current = 1;
    if (token) {
      api.resetProgress(token).catch(() => {
        /* ignore */
      });
    }
  }, [token]);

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
