import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { sampleLessons, categories, languages } from '../../data/learningData.js';

export default function LessonsPage() {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [activeCategory, setActiveCategory] = useState('Animals');
  const [searchValue, setSearchValue] = useState('');
  const lessons = useMemo(
    () => sampleLessons.filter((lesson) =>
      lesson.word.toLowerCase().includes(searchValue.toLowerCase()) ||
      lesson.translation.toLowerCase().includes(searchValue.toLowerCase())
    ),
    [searchValue]
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8">
        <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Vocabulary lessons</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Explore words by category and language.</h1>
            </div>
            <div className="grid w-full gap-4 sm:grid-cols-3 md:w-auto">
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="rounded-3xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none"
              >
                {languages.map((language) => (
                  <option key={language} value={language}>{language}</option>
                ))}
              </select>
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="rounded-3xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none"
              >
                {categories.filter((cat) => cat.type === 'vocabulary').map((category) => (
                  <option key={category.title} value={category.title}>{category.title}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-slate-400">Showing curated vocabulary for {selectedLanguage} • {activeCategory}</p>
            <input
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search word, translation or difficulty"
              className="w-full rounded-3xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none sm:w-72"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {lessons.map((lesson) => (
            <motion.article
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="group rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft transition hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">{lesson.difficulty}</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">{lesson.word}</h2>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200">{lesson.xp} XP</span>
              </div>
              <p className="mt-4 text-slate-400">{lesson.translation}</p>
              <p className="mt-3 text-sm leading-6 text-slate-400">{lesson.example}</p>
              <div className="mt-5 flex items-center gap-3">
                <button className="rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20">Bookmark</button>
                <button className="rounded-full border border-slate-700/80 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400/50">Favorite</button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
