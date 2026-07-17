import { getLevelName } from './gameUtils';

export default function LevelUpModal({ event, onClose }) {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative glass-card p-8 md:p-12 max-w-md w-full text-center animate-scale-in gradient-border glow-indigo"
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/30">
          ⬆
        </div>
        <p className="text-sm text-indigo-400 font-medium uppercase tracking-widest mb-2">Level Up!</p>
        <h2 className="text-4xl font-black gradient-text mb-2">Level {event.level}</h2>
        <p className="text-xl text-white/70 font-semibold mb-6">{getLevelName(event.level)}</p>
        <p className="text-white/40 text-sm mb-8">You've reached a new milestone. Keep pushing forward.</p>
        <button onClick={onClose} className="btn-primary w-full">Continue</button>
      </div>
    </div>
  );
}
