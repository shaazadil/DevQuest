import { useState } from 'react';
import Confetti from './Confetti';

export default function Achievements({ state }) {
  const [flipped, setFlipped] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const unlockedCount = state.achievements.filter(a => a.unlocked).length;

  const handleFlip = (id, unlocked) => {
    if (unlocked) {
      setFlipped(flipped === id ? null : id);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <Confetti active={showConfetti} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">Achievements</h1>
          <p className="text-white/40 text-sm mt-1">Trophies earned on your journey.</p>
        </div>
        <div className="glass rounded-2xl px-6 py-3 text-center">
          <p className="text-2xl font-black gradient-text">{unlockedCount}/{state.achievements.length}</p>
          <p className="text-xs text-white/40">Unlocked</p>
        </div>
      </div>

      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 rounded-full transition-all duration-1000"
          style={{ width: `${(unlockedCount / state.achievements.length) * 100}%` }}
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {state.achievements.map((a, i) => (
          <div
            key={a.id}
            onClick={() => handleFlip(a.id, a.unlocked)}
            className={`perspective-1000 cursor-pointer ${a.unlocked ? '' : 'cursor-default'}`}
          >
            <div
              className={`relative preserve-3d transition-transform duration-500 ${
                flipped === a.id ? '[transform:rotateY(180deg)]' : ''
              }`}
            >
              {/* Front */}
              <div
                className={`glass-card p-6 text-center card-hover backface-hidden animate-slide-up ${
                  a.unlocked ? 'glow-indigo' : 'opacity-60'
                } ${!a.unlocked ? 'blur-[1px]' : ''}`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className={`text-4xl mb-3 inline-block transition-transform duration-300 ${
                  a.unlocked ? 'hover:scale-110' : 'grayscale'
                }`}>
                  {a.icon}
                </div>
                <h3 className={`font-bold text-sm mb-1 ${a.unlocked ? '' : 'text-white/40'}`}>{a.title}</h3>
                <p className="text-xs text-white/30">{a.description}</p>
                {a.unlocked && a.unlockedAt && (
                  <p className="text-[10px] text-indigo-400/60 mt-3">
                    {new Date(a.unlockedAt).toLocaleDateString()}
                  </p>
                )}
                {!a.unlocked && (
                  <div className="mt-3 inline-flex items-center gap-1 text-[10px] text-white/20 bg-white/5 px-2 py-1 rounded-full">
                    🔒 Locked
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
