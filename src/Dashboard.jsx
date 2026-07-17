import XPBar from './XPBar';
import QuestCard from './QuestCard';
import { getLevelName, getRank, generateHeatmapData, getHeatmapColor, formatTime } from './gameUtils';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Dashboard({ state, onNavigate, onStartQuest, onCompleteQuest }) {
  const rank = getRank(state.level);
  const levelName = getLevelName(state.level);
  const heatmap = generateHeatmapData(state.activityLog);
  const todayQuests = state.quests.filter(q => q.status !== 'completed').slice(0, 4);
  const recentAchievements = state.achievements.filter(a => a.unlocked).slice(-3);
  const topRoadmaps = [...state.roadmaps].sort((a, b) => b.progress - a.progress).slice(0, 3);
  const dailyPercent = Math.min((state.dailyCompleted / state.dailyGoal) * 100, 100);
  const weeklyTotal = state.weeklyProgress.reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="glass-card p-6 md:p-8 gradient-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-sm text-white/40 mb-1">Welcome back,</p>
            <h1 className="text-2xl md:text-4xl font-black mb-2">
              {state.profile.name.split(' ')[0]} <span className="gradient-text">⚔</span>
            </h1>
            <p className="text-white/40 text-sm">Ready for today's quests? Let's keep the streak alive.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center glass rounded-2xl px-5 py-3">
              <p className="text-3xl font-black gradient-text">{state.streak}</p>
              <p className="text-xs text-white/40">🔥 Streak</p>
            </div>
            <div className="text-center glass rounded-2xl px-5 py-3">
              <p className="text-3xl font-black">{state.level}</p>
              <p className="text-xs text-white/40">Level</p>
            </div>
            <div className="text-center glass rounded-2xl px-5 py-3">
              <p className="text-3xl font-black text-indigo-400">{state.totalXP}</p>
              <p className="text-xs text-white/40">Total XP</p>
            </div>
          </div>
        </div>
      </div>

      {/* Level & XP Row */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="glass-card p-6 card-hover md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-lg">Experience</h2>
              <p className={`text-sm bg-gradient-to-r ${rank.color} bg-clip-text text-transparent font-medium`}>
                {levelName} · {rank.name}
              </p>
            </div>
            <div className={`px-3 py-1.5 rounded-xl bg-gradient-to-r ${rank.color} text-xs font-bold text-white/90`}>
              Rank {state.level}
            </div>
          </div>
          <XPBar totalXP={state.totalXP} level={state.level} accent={state.settings.accent} size="lg" />
        </div>

        <div className="glass-card p-6 card-hover">
          <h2 className="font-bold text-lg mb-4">Today's Goal</h2>
          <div className="flex items-center justify-center mb-3">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke="url(#goalGrad)" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={`${dailyPercent * 2.64} 264`}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="goalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black">{state.dailyCompleted}</span>
                <span className="text-xs text-white/40">/ {state.dailyGoal}</span>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-white/40">
            {state.dailyCompleted >= state.dailyGoal ? '🎉 Goal reached!' : `${state.dailyGoal - state.dailyCompleted} quests to go`}
          </p>
        </div>
      </div>

      {/* Today's Quests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Today's Quests</h2>
          <button onClick={() => onNavigate('quests')} className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
            View all →
          </button>
        </div>
        {todayQuests.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {todayQuests.map(q => (
              <QuestCard key={q.id} quest={q} onStart={onStartQuest} onComplete={onCompleteQuest} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center">
            <p className="text-4xl mb-3">🎉</p>
            <p className="font-bold mb-1">All quests completed!</p>
            <p className="text-sm text-white/40">Come back tomorrow for new challenges.</p>
          </div>
        )}
      </div>

      {/* Weekly + Stats Row */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 card-hover">
          <h2 className="font-bold text-lg mb-4">Weekly Progress</h2>
          <div className="flex items-end justify-between gap-2 h-32">
            {state.weeklyProgress.map((count, i) => {
              const max = Math.max(...state.weeklyProgress, 1);
              const height = (count / max) * 100;
              const isToday = new Date().getDay() === i;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-white/40 font-medium">{count}</span>
                  <div
                    className={`w-full rounded-t-lg transition-all duration-700 ${
                      isToday
                        ? 'bg-gradient-to-t from-indigo-500 via-violet-500 to-purple-500'
                        : 'bg-white/10'
                    }`}
                    style={{ height: `${Math.max(height, 8)}%` }}
                  />
                  <span className={`text-xs ${isToday ? 'text-indigo-400 font-medium' : 'text-white/30'}`}>
                    {DAYS[i]}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-center text-sm text-white/40 mt-4">{weeklyTotal} quests this week</p>
        </div>

        <div className="glass-card p-6 card-hover">
          <h2 className="font-bold text-lg mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Quests Done', value: state.completedQuests, icon: '⚔' },
              { label: 'Learning Time', value: formatTime(state.learningMinutes), icon: '⏱' },
              { label: 'Achievements', value: state.achievements.filter(a => a.unlocked).length, icon: '★' },
              { label: 'Best Streak', value: state.longestStreak, icon: '🔥' },
            ].map(s => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center hover:bg-white/5 transition-colors">
                <span className="text-lg">{s.icon}</span>
                <p className="text-xl font-bold mt-1">{s.value}</p>
                <p className="text-xs text-white/40">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap + Activity */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 card-hover">
          <h2 className="font-bold text-lg mb-4">Activity Heatmap</h2>
          <div className="grid grid-cols-[repeat(12,1fr)] gap-1">
            {heatmap.map((d, i) => (
              <div
                key={i}
                className={`aspect-square rounded-sm ${getHeatmapColor(d.count)} transition-colors hover:ring-1 hover:ring-white/20`}
                title={`${d.date}: ${d.count} quests`}
              />
            ))}
          </div>
          <div className="flex items-center justify-end gap-2 mt-3 text-xs text-white/30">
            <span>Less</span>
            {[0, 1, 3, 5, 8].map(v => (
              <div key={v} className={`w-3 h-3 rounded-sm ${getHeatmapColor(v)}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        <div className="glass-card p-6 card-hover">
          <h2 className="font-bold text-lg mb-4">Activity Feed</h2>
          {state.activityFeed.length > 0 ? (
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {state.activityFeed.slice(0, 8).map(item => (
                <div key={item.id} className="flex items-center gap-3 text-sm animate-slide-in-left">
                  <div className={`w-2 h-2 rounded-full ${
                    item.type === 'xp' ? 'bg-indigo-400' :
                    item.type === 'complete' ? 'bg-emerald-400' : 'bg-violet-400'
                  }`} />
                  <span className="text-white/60 flex-1">{item.message}</span>
                  <span className="text-xs text-white/20">
                    {new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-white/30 text-sm">
              <p className="text-2xl mb-2">📭</p>
              <p>Complete a quest to see activity here.</p>
            </div>
          )}
        </div>
      </div>

      {/* Achievements + Roadmaps Preview */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 card-hover">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">Achievements</h2>
            <button onClick={() => onNavigate('achievements')} className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
              View all →
            </button>
          </div>
          {recentAchievements.length > 0 ? (
            <div className="flex gap-3">
              {recentAchievements.map(a => (
                <div key={a.id} className="flex-1 glass rounded-2xl p-4 text-center glow-indigo">
                  <span className="text-2xl">{a.icon}</span>
                  <p className="text-xs font-medium mt-2 truncate">{a.title}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-white/30 text-center py-4">Complete quests to unlock achievements</p>
          )}
        </div>

        <div className="glass-card p-6 card-hover">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">Roadmaps</h2>
            <button onClick={() => onNavigate('roadmaps')} className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
              View all →
            </button>
          </div>
          <div className="space-y-3">
            {topRoadmaps.map(r => (
              <div key={r.id}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium">{r.icon} {r.title}</span>
                  <span className="text-white/40">{Math.round(r.progress)}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${r.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${r.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
