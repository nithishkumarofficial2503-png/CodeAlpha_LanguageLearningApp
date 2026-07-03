import { useEffect, useState } from 'react';
import { sampleLessons } from '../../data/learningData.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { fetchCollection, addDocument } from '../../services/firestoreService.js';

export default function FavoritesPage() {
  const { currentUser } = useAuth();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    fetchCollection('favorites', { field: 'userId', operator: '==', value: currentUser.uid }).then(setFavorites);
  }, [currentUser]);

  async function addFavorite(lesson) {
    await addDocument('favorites', { userId: currentUser.uid, lesson, createdAt: new Date() });
    setFavorites((prev) => [...prev, { id: `${lesson.id}-${Date.now()}`, lesson }]);
  }

  const isFavorite = (lesson) => favorites.some((fav) => fav.lesson.id === lesson.id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8">
        <section className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Favorites</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Save words, sentences, and lessons.</h1>
            </div>
            <p className="rounded-3xl bg-slate-950/90 px-4 py-3 text-sm text-slate-300">Saved {favorites.length}</p>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {sampleLessons.map((lesson) => (
            <article key={lesson.id} className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-white">{lesson.word}</h2>
                <span className="rounded-full bg-cyan-500/15 px-3 py-2 text-sm text-cyan-200">{lesson.difficulty}</span>
              </div>
              <p className="mt-3 text-slate-400">{lesson.translation}</p>
              <button
                type="button"
                onClick={() => addFavorite(lesson)}
                disabled={isFavorite(lesson)}
                className="mt-5 rounded-full border border-slate-700/80 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 disabled:cursor-not-allowed disabled:border-slate-700/60 disabled:text-slate-500"
              >
                {isFavorite(lesson) ? 'Saved' : 'Save to favorites'}
              </button>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
