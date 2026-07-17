import { getXPToNextLevel, getLevelName, getRank, getAccentClasses } from './gameUtils';

export default function XPBar({ totalXP, level, accent = 'indigo', showLabel = true, size = 'md' }) {
  const xpData = getXPToNextLevel(totalXP, level);
  const levelName = getLevelName(level);
  const rank = getRank(level);
  const accentClasses = getAccentClasses(accent);

  const heights = { sm: 'h-2', md: 'h-3', lg: 'h-4' };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className={`text-sm font-semibold bg-gradient-to-r ${rank.color} bg-clip-text text-transparent`}>
              {levelName}
            </span>
            <span className="text-xs text-white/40">Level {level}</span>
          </div>
          <span className="text-xs text-white/50 font-medium">
            {xpData.current} / {xpData.needed} XP
          </span>
        </div>
      )}
      <div className={`w-full ${heights[size]} bg-white/5 rounded-full overflow-hidden`}>
        <div
          className={`h-full bg-gradient-to-r ${accentClasses.from} ${accentClasses.via} ${accentClasses.to} rounded-full transition-all duration-1000 ease-out relative`}
          style={{ width: `${xpData.percent}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer bg-[length:200%_100%]" />
        </div>
      </div>
    </div>
  );
}
