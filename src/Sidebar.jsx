import { getLevelName, getRank } from './gameUtils';
import XPBar from './XPBar';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '◈' },
  { id: 'quests', label: 'Quests', icon: '⚔' },
  { id: 'roadmaps', label: 'Roadmaps', icon: '◇' },
  { id: 'skilltree', label: 'Skill Tree', icon: '✦' },
  { id: 'achievements', label: 'Achievements', icon: '★' },
  { id: 'profile', label: 'Profile', icon: '◎' },
  { id: 'leaderboard', label: 'Leaderboard', icon: '▲' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
];

export default function Sidebar({ currentView, onNavigate, state, isOpen, onClose }) {
  const rank = getRank(state.level);
  const levelName = getLevelName(state.level);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 z-50 transform transition-transform duration-300 ease-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full glass border-r border-white/10 flex flex-col p-5 pt-24">
          <div className="glass-card p-4 mb-6 card-hover">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${rank.color} flex items-center justify-center font-bold text-sm shadow-lg`}>
                {state.profile.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{state.profile.name}</p>
                <p className={`text-xs bg-gradient-to-r ${rank.color} bg-clip-text text-transparent font-medium`}>
                  {levelName}
                </p>
              </div>
            </div>
            <XPBar totalXP={state.totalXP} level={state.level} accent={state.settings.accent} size="sm" />
            <div className="flex items-center justify-between mt-3 text-xs text-white/40">
              <span>🔥 {state.streak} day streak</span>
              <span>{state.totalXP} XP</span>
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.id}
                onClick={() => { onNavigate(item.id); onClose?.(); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 animate-slide-in-left ${
                  currentView === item.id
                    ? 'bg-gradient-to-r from-indigo-500/20 via-violet-500/10 to-transparent text-white border border-indigo-500/20'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span className={`text-base transition-transform duration-300 ${currentView === item.id ? 'scale-110' : 'hover:rotate-12'}`}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="glass rounded-2xl p-3 text-center">
              <p className="text-xs text-white/30 mb-1">Daily Goal</p>
              <p className="text-lg font-bold">
                <span className="gradient-text">{state.dailyCompleted}</span>
                <span className="text-white/30"> / {state.dailyGoal}</span>
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
