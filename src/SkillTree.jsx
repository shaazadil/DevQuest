import { SKILL_TREE } from './gameData';

export default function SkillTree({ state }) {
  const { nodes } = SKILL_TREE;
  const unlocked = new Set(state.unlockedSkills);

  const isUnlocked = (node) => {
    if (unlocked.has(node.id)) return true;
    return node.requires.every(r => unlocked.has(r));
  };

  const getConnections = () => {
    const lines = [];
    nodes.forEach(node => {
      node.requires.forEach(reqId => {
        const parent = nodes.find(n => n.id === reqId);
        if (parent) {
          lines.push({ from: parent, to: node, active: unlocked.has(parent.id) && unlocked.has(node.id) });
        }
      });
    });
    return lines;
  };

  const connections = getConnections();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-black">Skill Tree</h1>
        <p className="text-white/40 text-sm mt-1">Unlock nodes by completing quests in each category.</p>
      </div>

      <div className="glass-card p-4 md:p-8 relative overflow-hidden min-h-[500px] md:min-h-[600px]">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
          {connections.map((conn, i) => {
            const x1 = `${conn.from.x}%`;
            const y1 = `${conn.from.y}%`;
            const x2 = `${conn.to.x}%`;
            const y2 = `${conn.to.y}%`;
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={conn.active ? 'url(#lineGrad)' : 'rgba(255,255,255,0.08)'}
                strokeWidth={conn.active ? 2 : 1}
                strokeDasharray={conn.active ? 'none' : '4 4'}
                className="transition-all duration-700"
              />
            );
          })}
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
        </svg>

        {nodes.map(node => {
          const unlockedNode = isUnlocked(node);
          const active = unlocked.has(node.id);

          return (
            <div
              key={node.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div
                className={`relative w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-xs md:text-sm font-bold transition-all duration-500 cursor-default ${
                  active
                    ? 'bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 shadow-lg shadow-indigo-500/30 glow-indigo scale-100'
                    : unlockedNode
                    ? 'bg-white/10 border border-indigo-500/30 text-white/70 hover:scale-105'
                    : 'bg-white/5 border border-white/10 text-white/20 blur-[0.5px]'
                }`}
              >
                {node.label}
                {active && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 flex items-center justify-center text-[8px] text-black font-bold">
                    ✓
                  </div>
                )}
              </div>

              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 rounded-lg text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                active ? 'bg-indigo-500/20 text-indigo-300' : 'bg-white/10 text-white/50'
              }`}>
                {active ? 'Unlocked' : unlockedNode ? 'Available' : 'Locked'}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2 text-sm text-white/40">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-indigo-500 to-purple-500" />
          Unlocked
        </div>
        <div className="flex items-center gap-2 text-sm text-white/40">
          <div className="w-4 h-4 rounded bg-white/10 border border-indigo-500/30" />
          Available
        </div>
        <div className="flex items-center gap-2 text-sm text-white/40">
          <div className="w-4 h-4 rounded bg-white/5 border border-white/10" />
          Locked
        </div>
      </div>

      <p className="text-center text-sm text-white/30">
        {unlocked.size} of {nodes.length} skills unlocked
      </p>
    </div>
  );
}
