import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password.');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError('Google sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-hero-gradient px-4 py-16 text-slate-100 sm:px-6">
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-slate-700/80 bg-slate-950/85 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-10 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Welcome back</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Log in to continue your streak.</h1>
          <p className="mx-auto max-w-2xl text-slate-400">Secure login with email or Google unlocks your personalized learning dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && <div className="rounded-3xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
          <label className="block text-sm font-medium text-slate-200">
            Email address
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-2 w-full rounded-3xl border border-slate-700/80 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
              placeholder="you@example.com"
            />
          </label>

          <label className="block text-sm font-medium text-slate-200">
            Password
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-2 w-full rounded-3xl border border-slate-700/80 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
              placeholder="Enter your password"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-cyan-400"
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-sm text-cyan-300 hover:text-cyan-100">Forgot password?</Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            {loading ? 'Signing in…' : 'Login securely'}
          </button>
        </form>

        <div className="mt-6 flex items-center gap-3 text-slate-400">
          <span className="h-px flex-1 bg-slate-700/80" />
          <span className="text-sm">Or sign in with</span>
          <span className="h-px flex-1 bg-slate-700/80" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-3xl border border-slate-700/80 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/60"
        >
          <span>Continue with Google</span>
        </button>

        <p className="mt-6 text-center text-sm text-slate-400">
          New to LinguaGlow?{' '}
          <Link to="/signup" className="font-semibold text-cyan-300 hover:text-cyan-100">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
