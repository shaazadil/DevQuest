import { LEADERBOARD } from './gameData';
import { getLevelName, getRank } from './gameUtils';

export default function Leaderboard({ state, getUserLeaderboardEntry }) {
  const userEntry = getUserLeaderboardEntry();

  const allEntries = LEADERBOARD
    .filter(e => !e.isUser)
    .concat([{ ...userEntry, rank: 0 }])
    .sort((a, b) => b.xp - a.xp)
    .map((e, i) => ({ ...e, rank: i + 1 }));

  const top3 = allEntries.slice(0, 3);
  const rest = allEntries.slice(3);

  const podiumOrder = [top3[1], top3[0], top3[2]];
  const podiumHeights = ['h-28', 'h-36', 'h-24'];
  const podiumColors = [
    'from-zinc-400/20 to-zinc-500/10',
    'from-amber-400/20 to-amber-500/10',
    'from-orange-400/20 to-orange-500/10',
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-black">Leaderboard</h1>
        <p className="text-white/40 text-sm mt-1">See how you stack up against other developers.</p>
      </div>

      {/* Podium */}
      <div className="glass-card p-8 md:p-12">
        <div className="flex items-end justify-center gap-4 md:gap-8 max-w-lg mx-auto">
          {podiumOrder.map((entry, i) => {
            if (!entry) return null;
            const rank = entry.rank;
            const rankObj = getRank(entry.level);
            const medals = ['🥈', '🥇', '🥉'];
            return (
              <div key={entry.id} className="flex flex-col items-center flex-1">
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${rankObj.color} flex items-center justify-center font-bold text-sm mb-2 shadow-lg ${
                  entry.isUser ? 'ring-2 ring-indigo-500/50' : ''
                }`}>
                  {entry.avatar}
                </div>
                <p className="text-sm font-semibold truncate max-w-full text-center">{entry.name}</p>
                <p className="text-xs text-white/40 mb-2">{entry.xp.toLocaleString()} XP</p>
                <div className={`w-full ${podiumHeights[i]} rounded-t-2xl bg-gradient-to-t ${podiumColors[i]} flex items-start justify-center pt-3 border border-white/5`}>
                  <span className="text-2xl">{medals[i]}</span>
                </div>
                <p className="text-xs text-white/30 mt-2">#{rank}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rankings List */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-white/10">
          <h2 className="font-bold">All Rankings</h2>
        </div>
        <div className="divide-y divide-white/5">
          {allEntries.map((entry, i) => {
            const rankObj = getRank(entry.level);
            return (
              <div
                key={entry.id}
                className={`flex items-center gap-4 p-4 transition-colors hover:bg-white/5 ${
                  entry.isUser ? 'bg-indigo-500/5 border-l-2 border-indigo-500' : ''
                }`}
              >
                <span className={`w-8 text-center font-bold text-sm ${
                  i < 3 ? 'gradient-text' : 'text-white/30'
                }`}>
                  {entry.rank}
                </span>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${rankObj.color} flex items-center justify-center text-xs font-bold shrink-0`}>
                  {entry.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">
                    {entry.name}
                    {entry.isUser && <span className="text-indigo-400 ml-2 text-xs">(You)</span>}
                  </p>
                  <p className="text-xs text-white/40">{getLevelName(entry.level)} · 🔥 {entry.streak}d</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-sm">{entry.xp.toLocaleString()}</p>
                  <p className="text-xs text-white/30">XP</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
