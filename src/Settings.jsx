import { useRef, useState } from 'react';
import { ACCENT_COLORS } from './gameUtils';
import RippleButton from './RippleButton';

export default function Settings({ state, updateSettings, exportProgress, importProgress, resetProgress }) {
  const fileRef = useRef(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const accents = Object.keys(ACCENT_COLORS);

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl md:text-3xl font-black">Settings</h1>
        <p className="text-white/40 text-sm mt-1">Customize your DEVQUEST experience.</p>
      </div>

      {/* Accent Color */}
      <div className="glass-card p-6">
        <h2 className="font-bold mb-4">Accent Color</h2>
        <div className="flex flex-wrap gap-3">
          {accents.map(accent => {
            const colors = ACCENT_COLORS[accent];
            const isActive = state.settings.accent === accent;
            return (
              <button
                key={accent}
                onClick={() => updateSettings({ accent })}
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${colors.from} ${colors.to} transition-all duration-300 ${
                  isActive ? 'ring-2 ring-white/50 scale-110' : 'opacity-60 hover:opacity-100 hover:scale-105'
                }`}
                title={accent}
              />
            );
          })}
        </div>
      </div>

      {/* Preferences */}
      <div className="glass-card p-6 space-y-4">
        <h2 className="font-bold mb-2">Preferences</h2>

        {[
          { key: 'darkMode', label: 'Dark Mode', desc: 'Always enabled for the premium experience' },
          { key: 'notifications', label: 'Notifications', desc: 'Get reminded about daily quests' },
          { key: 'soundEffects', label: 'Sound Effects', desc: 'Audio feedback for actions' },
        ].map(pref => (
          <div key={pref.key} className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium text-sm">{pref.label}</p>
              <p className="text-xs text-white/40">{pref.desc}</p>
            </div>
            <button
              onClick={() => updateSettings({ [pref.key]: !state.settings[pref.key] })}
              className={`w-12 h-7 rounded-full transition-all duration-300 relative ${
                state.settings[pref.key] ? 'bg-indigo-500' : 'bg-white/10'
              }`}
            >
              <div className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all duration-300 ${
                state.settings[pref.key] ? 'left-[22px]' : 'left-0.5'
              }`} />
            </button>
          </div>
        ))}
      </div>

      {/* Data Management */}
      <div className="glass-card p-6 space-y-4">
        <h2 className="font-bold mb-2">Data Management</h2>

        <div className="flex flex-col sm:flex-row gap-3">
          <RippleButton onClick={exportProgress} variant="secondary" className="!flex-1 text-sm">
            📤 Export Progress
          </RippleButton>
          <RippleButton onClick={() => fileRef.current?.click()} variant="secondary" className="!flex-1 text-sm">
            📥 Import Progress
          </RippleButton>
          <input
            ref={fileRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={e => {
              if (e.target.files?.[0]) importProgress(e.target.files[0]);
              e.target.value = '';
            }}
          />
        </div>

        <div className="pt-4 border-t border-white/10">
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="text-sm text-red-400/80 hover:text-red-400 transition-colors"
            >
              Reset all progress
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <p className="text-sm text-red-400">This cannot be undone.</p>
              <RippleButton
                onClick={() => { resetProgress(); setConfirmReset(false); }}
                className="!px-4 !py-2 !text-sm !bg-red-500/20 !from-red-500/20 !via-red-500/10 !to-red-500/20"
              >
                Confirm Reset
              </RippleButton>
              <button onClick={() => setConfirmReset(false)} className="text-sm text-white/40 hover:text-white/60">
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="text-center text-xs text-white/20 py-4">
        DEVQUEST v1.0.0 · Data stored locally in your browser
      </div>
    </div>
  );
}
