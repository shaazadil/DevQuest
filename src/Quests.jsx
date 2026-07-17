import { useState } from 'react';
import QuestCard from './QuestCard';

const FILTERS = ['All', 'Easy', 'Medium', 'Hard'];
const CATEGORIES = ['All', 'Frontend', 'Backend', 'React', 'JavaScript', 'TypeScript', 'Git', 'Node', 'Python'];

export default function Quests({ state, onStartQuest, onCompleteQuest }) {
  const [difficulty, setDifficulty] = useState('All');
  const [category, setCategory] = useState('All');

  const filtered = state.quests.filter(q => {
    if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
    if (category !== 'All' && q.category !== category) return false;
    return true;
  });

  const completed = state.quests.filter(q => q.status === 'completed').length;
  const inProgress = state.quests.filter(q => q.status === 'in-progress').length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">Quests</h1>
          <p className="text-white/40 text-sm mt-1">Complete quests to earn XP and level up.</p>
        </div>
        <div className="flex gap-3">
          <div className="glass rounded-2xl px-4 py-2 text-center">
            <p className="text-lg font-bold text-emerald-400">{completed}</p>
            <p className="text-xs text-white/40">Done</p>
          </div>
          <div className="glass rounded-2xl px-4 py-2 text-center">
            <p className="text-lg font-bold text-amber-400">{inProgress}</p>
            <p className="text-xs text-white/40">Active</p>
          </div>
          <div className="glass rounded-2xl px-4 py-2 text-center">
            <p className="text-lg font-bold">{state.quests.length - completed}</p>
            <p className="text-xs text-white/40">Remaining</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setDifficulty(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              difficulty === f
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                : 'glass text-white/50 hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              category === c
                ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                : 'text-white/40 hover:text-white/60'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(q => (
            <QuestCard key={q.id} quest={q} onStart={onStartQuest} onComplete={onCompleteQuest} />
          ))}
        </div>
      ) : (
        <div className="glass-card p-16 text-center">
          <p className="text-4xl mb-4">🔍</p>
          <p className="font-bold text-lg mb-2">No quests found</p>
          <p className="text-sm text-white/40">Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
