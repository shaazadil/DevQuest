import RippleButton from './RippleButton';

export default function Roadmaps({ state, onNavigate }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-black">Roadmaps</h1>
        <p className="text-white/40 text-sm mt-1">Structured paths to master every technology.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {state.roadmaps.map((roadmap, i) => {
          const completedMilestones = Math.floor((roadmap.progress / 100) * roadmap.milestones.length);
          const isComplete = roadmap.progress >= 100;

          return (
            <div
              key={roadmap.id}
              className="glass-card p-6 card-hover group relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${roadmap.color} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />

              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${roadmap.color} flex items-center justify-center text-xl shadow-lg`}>
                  {roadmap.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{roadmap.title}</h3>
                  <p className="text-xs text-white/40">{roadmap.milestones.length} milestones</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-white/50">Progress</span>
                  <span className="font-bold gradient-text">{Math.round(roadmap.progress)}%</span>
                </div>
                <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${roadmap.color} rounded-full transition-all duration-1000 relative`}
                    style={{ width: `${roadmap.progress}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer bg-[length:200%_100%]" />
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-5">
                {roadmap.milestones.map((m, mi) => (
                  <div key={m} className="flex items-center gap-2 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      mi < completedMilestones
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : mi === completedMilestones && !isComplete
                        ? 'bg-indigo-500/20 text-indigo-400 ring-1 ring-indigo-500/30'
                        : 'bg-white/5 text-white/20'
                    }`}>
                      {mi < completedMilestones ? '✓' : mi + 1}
                    </div>
                    <span className={mi < completedMilestones ? 'text-white/60' : 'text-white/30'}>{m}</span>
                  </div>
                ))}
              </div>

              <RippleButton
                onClick={() => onNavigate('quests')}
                className="!w-full !py-2.5 text-sm"
                variant={isComplete ? 'secondary' : 'primary'}
              >
                {isComplete ? 'Review' : 'Continue →'}
              </RippleButton>
            </div>
          );
        })}
      </div>
    </div>
  );
}
