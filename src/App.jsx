import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useApiState } from './useApiState';
import AnimatedBackground from './AnimatedBackground';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Landing from './Landing';
import Dashboard from './Dashboard';
import Quests from './Quests';
import Roadmaps from './Roadmaps';
import SkillTree from './SkillTree';
import Achievements from './Achievements';
import Profile from './Profile';
import Leaderboard from './Leaderboard';
import Settings from './Settings';
import Confetti from './Confetti';
import LevelUpModal from './LevelUpModal';
import XPGainFloat from './XPGainFloat';
import LoginModal from './LoginModal';

const APP_VIEWS = ['dashboard', 'quests', 'roadmaps', 'skilltree', 'achievements', 'profile', 'leaderboard', 'settings'];

export default function App() {
  const auth = useAuth();
  const game = useApiState();
  const [view, setView] = useState('landing');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const isApp = APP_VIEWS.includes(view);

  useEffect(() => {
    if (game.levelUpEvent) {
      setShowConfetti(true);
    }
  }, [game.levelUpEvent]);

  useEffect(() => {
    if (!game.xpGainEvent) return;
    const timer = setTimeout(() => game.clearEvents(), 1500);
    return () => clearTimeout(timer);
  }, [game.xpGainEvent]);

  const handleNavigate = (target) => {
    if (target === 'dashboard' && view === 'landing') {
      game.onboard();
    }
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLogin = () => {
    setLoginOpen(true);
  };

  const closeLogin = () => {
    setLoginOpen(false);
  };

  const handleLoginSuccess = () => {
    setLoginOpen(false);
    setView('dashboard');
  };

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return (
          <Dashboard
            state={game.state}
            onNavigate={handleNavigate}
            onStartQuest={game.startQuest}
            onCompleteQuest={game.completeQuest}
          />
        );
      case 'quests':
        return (
          <Quests
            state={game.state}
            onStartQuest={game.startQuest}
            onCompleteQuest={game.completeQuest}
          />
        );
      case 'roadmaps':
        return <Roadmaps state={game.state} onNavigate={handleNavigate} />;
      case 'skilltree':
        return <SkillTree state={game.state} />;
      case 'achievements':
        return <Achievements state={game.state} />;
      case 'profile':
        return <Profile state={game.state} updateProfile={game.updateProfile} />;
      case 'leaderboard':
        return <Leaderboard state={game.state} getUserLeaderboardEntry={game.getUserLeaderboardEntry} />;
      case 'settings':
        return (
          <Settings
            state={game.state}
            updateSettings={game.updateSettings}
            exportProgress={game.exportProgress}
            importProgress={game.importProgress}
            resetProgress={game.resetProgress}
          />
        );
      default:
        return <Landing onNavigate={handleNavigate} />;
    }
  };

  if (!isApp) {
    return <Landing onNavigate={handleNavigate} onLogin={openLogin} />;
  }

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navbar onNavigate={handleNavigate} currentView={view} user={auth.user} onLogin={openLogin} onLogout={auth.logout} />
      <Sidebar
        currentView={view}
        onNavigate={handleNavigate}
        state={game.state}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="lg:ml-72 pt-24 px-4 md:px-6 pb-12 min-h-screen">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 active:scale-95 transition-transform"
        >
          <span className="text-xl">☰</span>
        </button>

        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>

      <Confetti
        active={showConfetti}
        onComplete={() => {
          setShowConfetti(false);
          game.clearEvents();
        }}
      />

      <LevelUpModal
        event={game.levelUpEvent}
        onClose={() => {
          setShowConfetti(false);
          game.clearEvents();
        }}
      />

      {game.xpGainEvent && <XPGainFloat amount={game.xpGainEvent.amount} id={game.xpGainEvent.id} />}

      {loginOpen && <LoginModal onClose={closeLogin} onSuccess={closeLogin} />}
    </div>
  );
}
