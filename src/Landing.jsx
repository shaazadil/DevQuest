import { useState } from 'react';
import AnimatedBackground from './AnimatedBackground';
import Navbar from './Navbar';
import RippleButton from './RippleButton';
import CountUp from './CountUp';
import { FEATURES, STATS, TESTIMONIALS, FAQ_ITEMS } from './gameData';

function FloatingCard({ children, className = '', delay = 0 }) {
  return (
    <div
      className={`glass-card p-4 card-hover animate-float ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-purple-500/20 rounded-3xl blur-3xl animate-pulse-glow" />

      <div className="relative glass-card p-6 glow-indigo">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400/60" />
            <div className="w-3 h-3 rounded-full bg-amber-400/60" />
            <div className="w-3 h-3 rounded-full bg-emerald-400/60" />
          </div>
          <span className="text-xs text-white/30 ml-2">quest.js</span>
        </div>
        <pre className="text-sm leading-relaxed font-mono">
          <span className="text-violet-400">const</span>{' '}
          <span className="text-indigo-300">dev</span>{' '}
          <span className="text-white/60">=</span>{' '}
          <span className="text-white/60">{'{'}</span>{'\n'}
          {'  '}<span className="text-indigo-300">level</span>
          <span className="text-white/60">:</span>{' '}
          <span className="text-amber-300">42</span>
          <span className="text-white/60">,</span>{'\n'}
          {'  '}<span className="text-indigo-300">xp</span>
          <span className="text-white/60">:</span>{' '}
          <span className="text-amber-300">9850</span>
          <span className="text-white/60">,</span>{'\n'}
          {'  '}<span className="text-indigo-300">streak</span>
          <span className="text-white/60">:</span>{' '}
          <span className="text-amber-300">30</span>
          <span className="text-white/60">,</span>{'\n'}
          {'  '}<span className="text-violet-400">async</span>{' '}
          <span className="text-indigo-300">levelUp</span>
          <span className="text-white/60">()</span>{' '}
          <span className="text-white/60">{'{'}</span>{'\n'}
          {'    '}<span className="text-white/40">// Complete daily quests</span>{'\n'}
          {'    '}<span className="text-violet-400">await</span>{' '}
          <span className="text-indigo-300">completeQuest</span>
          <span className="text-white/60">();</span>{'\n'}
          {'    '}<span className="text-indigo-300">this</span>
          <span className="text-white/60">.</span>
          <span className="text-indigo-300">xp</span>{' '}
          <span className="text-white/60">+=</span>{' '}
          <span className="text-emerald-400">50</span>
          <span className="text-white/60">;</span>{'\n'}
          {'  '}<span className="text-white/60">{'}'}</span>{'\n'}
          <span className="text-white/60">{'}'}</span>
          <span className="text-white/60">;</span>
        </pre>
      </div>

      <FloatingCard className="absolute -top-8 -left-8 !p-3 hidden md:block" delay={0}>
        <div className="flex items-center gap-2">
          <span className="text-lg">🔥</span>
          <div>
            <p className="text-xs text-white/40">Streak</p>
            <p className="text-sm font-bold">30 Days</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard className="absolute -top-4 -right-12 !p-3 hidden md:block" delay={1}>
        <div className="flex items-center gap-2">
          <span className="text-lg">⭐</span>
          <div>
            <p className="text-xs text-white/40">XP Earned</p>
            <p className="text-sm font-bold gradient-text">+50 XP</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard className="absolute -bottom-6 -left-4 !p-3 hidden md:block" delay={2}>
        <div className="flex items-center gap-2">
          <span className="text-lg">🏆</span>
          <div>
            <p className="text-xs text-white/40">Achievement</p>
            <p className="text-sm font-bold">Unlocked!</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard className="absolute -bottom-4 -right-8 !p-3 hidden md:block" delay={1.5}>
        <div className="flex items-center gap-2">
          <span className="text-lg">⬆</span>
          <div>
            <p className="text-xs text-white/40">Level Up</p>
            <p className="text-sm font-bold text-violet-400">Engineer</p>
          </div>
        </div>
      </FloatingCard>
    </div>
  );
}

export default function Landing({ onNavigate, onLogin }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen">
      <AnimatedBackground variant="landing" />
      <Navbar onNavigate={onNavigate} isLanding onLogin={onLogin} />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-white/60">Now in Early Access</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-6 text-balance">
                Level Up Your{' '}
                <span className="gradient-text">Code</span>{' '}
                Every Day
              </h1>

              <p className="text-lg md:text-xl text-white/50 mb-8 max-w-lg leading-relaxed">
                The Duolingo for Developers. Complete quests, earn XP, unlock achievements, and become the engineer you've always wanted to be.
              </p>

              <div className="flex flex-wrap gap-4">
                <RippleButton onClick={() => onNavigate('dashboard')}>
                  Start Learning →
                </RippleButton>
                <RippleButton variant="secondary" onClick={() => onNavigate('dashboard')}>
                  Explore Dashboard
                </RippleButton>
              </div>

              <div className="flex items-center gap-6 mt-10 text-sm text-white/40">
                <span>✓ Free to use</span>
                <span>✓ No account needed</span>
                <span>✓ Progress saved locally</span>
              </div>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              Built for <span className="gradient-text">Developers</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">Every feature designed to make you excited to code every single day.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="glass-card p-6 card-hover group animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-all">{f.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-8 md:p-12 gradient-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map((s, i) => (
                <div key={s.label} className="text-center animate-slide-up" style={{ animationDelay: `${i * 150}ms` }}>
                  <p className="text-3xl md:text-5xl font-black gradient-text mb-2">
                    <CountUp end={s.value} decimals={s.decimals || 0} suffix={s.suffix} />
                  </p>
                  <p className="text-sm text-white/40">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-white/40">Three steps to transform your learning journey.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Pick a Quest', desc: 'Choose from daily coding challenges across Frontend, Backend, React, and more.', icon: '⚔️' },
              { step: '02', title: 'Complete & Earn', desc: 'Finish quests to earn XP, maintain streaks, and unlock new skill tree nodes.', icon: '⭐' },
              { step: '03', title: 'Level Up', desc: 'Progress through ranks, earn achievements, and climb the global leaderboard.', icon: '⬆' },
            ].map((item, i) => (
              <div key={item.step} className="relative animate-slide-up" style={{ animationDelay: `${i * 200}ms` }}>
                <div className="glass-card p-8 card-hover h-full">
                  <span className="text-5xl font-black text-white/5 absolute top-4 right-6">{item.step}</span>
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 text-white/20 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              Loved by <span className="gradient-text">Developers</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className="glass-card p-6 card-hover animate-slide-up" style={{ animationDelay: `${i * 150}ms` }}>
                <p className="text-white/60 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-card p-12 gradient-border relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />
            <div className="relative">
              <span className="inline-block glass rounded-full px-4 py-1.5 text-xs text-indigo-400 font-medium mb-6">
                Coming Soon
              </span>
              <h2 className="text-3xl md:text-4xl font-black mb-4">Premium Plans</h2>
              <p className="text-white/40 mb-8 max-w-md mx-auto">
                Advanced roadmaps, team leaderboards, and exclusive quests. Join the waitlist to be first in line.
              </p>
              <RippleButton variant="secondary" className="opacity-60 cursor-not-allowed" disabled>
                Join Waitlist
              </RippleButton>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              Frequently <span className="gradient-text">Asked</span>
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="glass-card overflow-hidden card-hover">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-sm">{item.q}</span>
                  <span className={`text-white/40 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-40' : 'max-h-0'}`}>
                  <p className="px-5 pb-5 text-sm text-white/40 leading-relaxed">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12 md:p-16 gradient-border glow-purple">
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              Ready to <span className="gradient-text">Quest</span>?
            </h2>
            <p className="text-white/40 mb-8 max-w-lg mx-auto">
              Join thousands of developers leveling up their skills every day. Your journey starts now.
            </p>
            <RippleButton onClick={() => onNavigate('dashboard')}>
              Start Your Journey →
            </RippleButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-black">
                DQ
              </div>
              <div>
                <p className="font-bold text-sm">DEVQUEST</p>
                <p className="text-xs text-white/30">The Duolingo for Developers</p>
              </div>
            </div>
            <p className="text-xs text-white/30">© 2026 DEVQUEST. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-white/30">
              <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
              <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
              <a href="#" className="hover:text-white/60 transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
