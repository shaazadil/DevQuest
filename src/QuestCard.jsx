import { getDifficultyColor, getDifficultyDot } from './gameUtils';
import RippleButton from './RippleButton';

export default function QuestCard({ quest, onStart, onComplete, accent }) {
  const isCompleted = quest.status === 'completed';
  const isInProgress = quest.status === 'in-progress';
  const diffClass = getDifficultyColor(quest.difficulty);

  return (
    <div
      className={`glass-card p-5 card-hover group relative overflow-hidden transition-all duration-500 ${
        isCompleted ? 'opacity-80' : ''
      }`}
    >
      {isCompleted && (
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm animate-scale-in">
          ✓
        </div>
      )}

      <div className="flex items-start justify-between mb-3">
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${diffClass}`}>
          <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 ${getDifficultyDot(quest.difficulty)}`} />
          {quest.difficulty}
        </span>
        <span className="text-xs text-white/30 font-medium">{quest.time} min</span>
      </div>

      <h3 className={`font-bold text-base mb-1 group-hover:gradient-text transition-all duration-300 ${
        isCompleted ? 'line-through text-white/50' : ''
      }`}>
        {quest.title}
      </h3>

      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs text-white/40 bg-white/5 px-2 py-1 rounded-lg">{quest.category}</span>
        <span className="text-xs font-semibold text-indigo-400">+{quest.xp} XP</span>
      </div>

      {!isCompleted && (
        <div className="flex gap-2">
          {!isInProgress ? (
            <RippleButton onClick={() => onStart(quest.id)} className="!px-4 !py-2 text-sm flex-1">
              Start
            </RippleButton>
          ) : (
            <RippleButton onClick={() => onComplete(quest.id)} className="!px-4 !py-2 text-sm flex-1">
              Complete ✓
            </RippleButton>
          )}
        </div>
      )}

      {isCompleted && (
        <p className="text-xs text-emerald-400/60 font-medium">Quest completed!</p>
      )}

      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-2xl group-hover:opacity-100 opacity-0 transition-opacity duration-500" />
    </div>
  );
}
