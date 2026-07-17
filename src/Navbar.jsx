import RippleButton from './RippleButton';

export default function Navbar({ onNavigate, currentView, isLanding = false, user, onLogin, onLogout }) {
  const links = isLanding
    ? [
        { label: 'Features', href: '#features' },
        { label: 'How it Works', href: '#how-it-works' },
        { label: 'Testimonials', href: '#testimonials' },
        { label: 'FAQ', href: '#faq' },
      ]
    : [];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isLanding ? '' : 'lg:left-72'}`}>
      <div className="mx-4 mt-4">
        <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between max-w-7xl mx-auto">
          <button
            onClick={() => onNavigate(isLanding ? 'landing' : 'dashboard')}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 flex items-center justify-center font-black text-sm shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              DQ
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg tracking-tight">DEVQUEST</span>
              <span className="block text-[10px] text-white/40 -mt-0.5 tracking-widest uppercase">Level Up Daily</span>
            </div>
          </button>

          {isLanding ? (
            <div className="hidden md:flex items-center gap-8">
              {links.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/50 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2 text-sm text-white/40">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </div>
          )}

          <div className="flex items-center gap-3">
            {isLanding ? (
              <>
                <button
                  onClick={onLogin}
                  className="hidden sm:block text-sm text-white/60 hover:text-white transition-colors px-4 py-2"
                >
                  Sign In
                </button>
                <RippleButton onClick={() => onNavigate('dashboard')} className="!px-5 !py-2.5 text-sm">
                  Start Learning
                </RippleButton>
              </>
            ) : (
              <div className="flex items-center gap-3">
                {user ? (
                  <>
                    <div className="hidden sm:flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 text-sm text-white/60">
                      <span className="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center text-xs font-bold">
                        {user.username?.slice(0, 2).toUpperCase()}
                      </span>
                      <span>{user.username}</span>
                    </div>
                    <RippleButton
                      variant="secondary"
                      onClick={onLogout}
                      className="!px-4 !py-2 text-sm"
                    >
                      Logout
                    </RippleButton>
                  </>
                ) : (
                  <RippleButton
                    variant="secondary"
                    onClick={onLogin}
                    className="!px-4 !py-2 text-sm"
                  >
                    Sign In
                  </RippleButton>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
