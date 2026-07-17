import { useState } from 'react';
import XPBar from './XPBar';
import { getLevelName, getRank, formatTime } from './gameUtils';
import RippleButton from './RippleButton';

export default function Profile({ state, updateProfile }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...state.profile });
  const rank = getRank(state.level);
  const levelName = getLevelName(state.level);
  const unlockedAchievements = state.achievements.filter(a => a.unlocked);
  const xpPercent = Math.min((state.totalXP % 1000) / 10, 100);

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-card p-8 md:p-12 gradient-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-3xl" />

        <div className="relative flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <svg className="w-36 h-36 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
              <circle
                cx="50" cy="50" r="45" fill="none"
                stroke="url(#xpRing)" strokeWidth="4" strokeLinecap="round"
                strokeDasharray={`${xpPercent * 2.83} 283`}
                className="transition-all duration-1000"
              />
              <defs>
                <linearGradient id="xpRing" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>
            </svg>
            <div className={`absolute inset-2 rounded-full bg-gradient-to-br ${rank.color} flex items-center justify-center text-3xl font-black shadow-2xl`}>
              {state.profile.avatar}
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            {editing ? (
              <div className="space-y-3 max-w-sm">
                <input
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full glass rounded-xl px-4 py-2 text-lg font-bold bg-transparent outline-none focus:ring-1 focus:ring-indigo-500/50"
                  placeholder="Name"
                />
                <input
                  value={form.username}
                  onChange={e => setForm({ ...form, username: e.target.value })}
                  className="w-full glass rounded-xl px-4 py-2 text-sm bg-transparent outline-none focus:ring-1 focus:ring-indigo-500/50"
                  placeholder="Username"
                />
                <input
                  value={form.avatar}
                  onChange={e => setForm({ ...form, avatar: e.target.value.slice(0, 2).toUpperCase() })}
                  className="w-full glass rounded-xl px-4 py-2 text-sm bg-transparent outline-none focus:ring-1 focus:ring-indigo-500/50"
                  placeholder="Avatar (2 chars)"
                  maxLength={2}
                />
                <textarea
                  value={form.bio}
                  onChange={e => setForm({ ...form, bio: e.target.value })}
                  className="w-full glass rounded-xl px-4 py-2 text-sm bg-transparent outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none"
                  placeholder="Bio"
                  rows={2}
                />
                <div className="flex gap-2">
                  <RippleButton onClick={handleSave} className="!px-4 !py-2 text-sm">Save</RippleButton>
                  <RippleButton variant="secondary" onClick={() => setEditing(false)} className="!px-4 !py-2 text-sm">Cancel</RippleButton>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-3xl font-black mb-1">{state.profile.name}</h1>
                <p className="text-white/40 text-sm mb-2">@{state.profile.username}</p>
                <p className="text-white/50 text-sm mb-4 max-w-md">{state.profile.bio}</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${rank.color} text-white/90`}>
                    {levelName}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium glass text-white/60">
                    {rank.name}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium glass text-white/60">
                    🔥 {state.streak} streak
                  </span>
                </div>
                <button
                  onClick={() => { setForm({ ...state.profile }); setEditing(true); }}
                  className="mt-4 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Edit Profile
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <XPBar totalXP={state.totalXP} level={state.level} accent={state.settings.accent} size="lg" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total XP', value: state.totalXP, icon: '⭐' },
          { label: 'Quests Done', value: state.completedQuests, icon: '⚔' },
          { label: 'Learning Hours', value: formatTime(state.learningMinutes), icon: '⏱' },
          { label: 'Best Streak', value: `${state.longestStreak}d`, icon: '🔥' },
        ].map(s => (
          <div key={s.label} className="glass-card p-5 text-center card-hover">
            <span className="text-2xl">{s.icon}</span>
            <p className="text-2xl font-black mt-2">{s.value}</p>
            <p className="text-xs text-white/40 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Badges & Achievements</h2>
        {unlockedAchievements.length > 0 ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {unlockedAchievements.map(a => (
              <div key={a.id} className="glass-card p-4 text-center card-hover glow-indigo">
                <span className="text-2xl">{a.icon}</span>
                <p className="text-[10px] font-medium mt-2 text-white/60 truncate">{a.title}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 text-center text-white/30 text-sm">
            Complete quests to earn your first badge.
          </div>
        )}
      </div>
    </div>
  );
}
