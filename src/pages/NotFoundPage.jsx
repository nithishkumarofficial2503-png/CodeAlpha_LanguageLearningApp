import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-4 py-24 text-center text-slate-100">
      <div className="max-w-xl rounded-[2rem] border border-slate-700/80 bg-slate-900/90 p-10 shadow-soft">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">404 error</p>
        <h1 className="mt-4 text-5xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-slate-400">The page you are looking for may have moved or no longer exists.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
