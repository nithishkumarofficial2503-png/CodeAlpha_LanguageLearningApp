import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} LinguaGlow. Crafted for premium learning experiences.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          <Link to="/" className="transition hover:text-white">Home</Link>
          <Link to="/settings" className="transition hover:text-white">Settings</Link>
          <Link to="/dashboard" className="transition hover:text-white">Dashboard</Link>
        </div>
      </div>
    </footer>
  );
}
