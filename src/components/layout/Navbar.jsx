import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { HiOutlineMenu, HiOutlineX, HiOutlineLogout, HiOutlineSparkles } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext.jsx';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Dashboard', path: '/dashboard', auth: true },
  { label: 'Lessons', path: '/lessons', auth: true },
  { label: 'Progress', path: '/progress', auth: true }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await logout();
    navigate('/login');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3 text-xl font-semibold tracking-tight text-cyan-300">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300 shadow-glow">L</span>
          LinguaGlow
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) =>
            (!item.auth || currentUser) && (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-cyan-500/15 text-cyan-200' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={handleSignOut}
                className="hidden items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-400/40 hover:text-cyan-200 md:inline-flex"
              >
                <HiOutlineLogout className="h-5 w-5" />
                Logout
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/20 transition hover:bg-cyan-500/10"
              >
                <HiOutlineSparkles className="h-5 w-5" />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            >
              Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-800/90 bg-slate-900/80 text-xl text-slate-200 transition hover:border-cyan-500/40 md:hidden"
          >
            {open ? <HiOutlineX /> : <HiOutlineMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-800/80 bg-slate-950/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) =>
              (!item.auth || currentUser) && (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm text-slate-200 hover:bg-slate-900/80"
                >
                  {item.label}
                </Link>
              )
            )}
            {currentUser ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-2xl bg-cyan-500/10 px-4 py-3 text-left text-sm text-cyan-200"
              >
                Logout
              </button>
            ) : null}
          </div>
        </div>
      )}
    </header>
  );
}
