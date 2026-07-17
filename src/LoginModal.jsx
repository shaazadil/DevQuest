import { useState } from 'react';
import RippleButton from './RippleButton';
import { useAuth } from './AuthContext';

export default function LoginModal({ onClose, onSuccess }) {
  const { login, register, setError } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', username: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (key) => (e) => setForm(prev => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.email, form.password, form.username, form.name);
      }
      onSuccess();
    } catch (err) {
      setMessage(err.message);
      setError?.(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/95 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black">{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="text-sm text-white/40">{mode === 'login' ? 'Sign in to sync your progress' : 'Register to save your DevQuest journey'}</p>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <label className="block text-sm text-white/70">
                Name
                <input
                  value={form.name}
                  onChange={handleChange('name')}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-indigo-500"
                  required
                />
              </label>
              <label className="block text-sm text-white/70">
                Username
                <input
                  value={form.username}
                  onChange={handleChange('username')}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-indigo-500"
                  required
                />
              </label>
            </>
          )}

          <label className="block text-sm text-white/70">
            Email
            <input
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-indigo-500"
              required
            />
          </label>

          <label className="block text-sm text-white/70">
            Password
            <input
              type="password"
              value={form.password}
              onChange={handleChange('password')}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-indigo-500"
              required
            />
          </label>

          {message && <p className="text-sm text-red-400">{message}</p>}

          <RippleButton type="submit" className="w-full !py-3 text-sm" disabled={loading}>
            {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </RippleButton>
        </form>

        <div className="mt-6 text-center text-sm text-white/50">
          {mode === 'login' ? (
            <>
              New here?{' '}
              <button type="button" onClick={() => setMode('register')} className="text-indigo-400 hover:text-indigo-300">
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button type="button" onClick={() => setMode('login')} className="text-indigo-400 hover:text-indigo-300">
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
