import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { flashcards } from '../../data/learningData.js';

export default function FlashcardsPage() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const card = useMemo(() => flashcards[index], [index]);

  function nextCard() {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % flashcards.length);
  }

  function prevCard() {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  }

  function shuffleCards() {
    setFlipped(false);
    setIndex(Math.floor(Math.random() * flashcards.length));
  }

  function handleFavorite() {
    setFavorites((prev) =>
      prev.includes(card.id) ? prev.filter((id) => id !== card.id) : [...prev, card.id]
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8">
        <section className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Flashcards</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Flip through words and memory cards.</h1>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-950/90 px-4 py-3 text-sm text-slate-300">
              <span>{index + 1}</span>
              <span className="text-slate-500">/ {flashcards.length}</span>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
            <div className="relative mx-auto max-w-3xl">
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.5 }}
                className="preserve-3d relative h-[360px] rounded-[2rem] border border-slate-800/80 bg-slate-950/90 p-10 shadow-soft"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] backface-hidden px-6 text-center text-white">
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Front</p>
                  <h2 className="mt-8 text-5xl font-bold tracking-tight">{card.front}</h2>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] backface-hidden rotate-y-180 px-6 text-center text-white">
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Back</p>
                  <div className="mt-6 space-y-3 text-left text-slate-300">
                    <p><span className="font-semibold text-white">Meaning:</span> {card.back.meaning}</p>
                    <p><span className="font-semibold text-white">Pronunciation:</span> {card.back.pronunciation}</p>
                    <p><span className="font-semibold text-white">Example:</span> {card.back.example}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setFlipped((prev) => !prev)}
                className="rounded-full bg-cyan-500/15 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
              >
                {flipped ? 'Show front' : 'Flip card'}
              </button>
              <button
                type="button"
                onClick={handleFavorite}
                className="rounded-full border border-slate-700/80 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50"
              >
                {favorites.includes(card.id) ? 'Unfavorite' : 'Favorite'}
              </button>
              <button
                type="button"
                onClick={shuffleCards}
                className="rounded-full border border-slate-700/80 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50"
              >
                Shuffle
              </button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Flashcard controls</p>
            <div className="mt-6 grid gap-3">
              <button
                type="button"
                onClick={prevCard}
                className="rounded-3xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-left text-slate-100 transition hover:border-cyan-400/50"
              >
                Previous card
              </button>
              <button
                type="button"
                onClick={nextCard}
                className="rounded-3xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-left text-slate-100 transition hover:border-cyan-400/50"
              >
                Next card
              </button>
              <div className="rounded-3xl bg-slate-950/90 p-4 text-slate-400">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Tip</p>
                <p className="mt-2 text-sm">Flip the card to read the translation and example sentence. Save favorites to review later.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
