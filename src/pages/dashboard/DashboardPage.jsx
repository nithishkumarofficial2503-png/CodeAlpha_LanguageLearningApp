import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext.jsx';
import { getUserProfile } from '../../services/firestoreService.js';
import { formatNumber, badgeForXp } from '../../utils/format.js';
import { sampleLessons } from '../../data/learningData.js';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (currentUser?.uid) {
      getUserProfile(currentUser.uid).then(setProfile);
    }
  }, [currentUser]);

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'XP earned',
        data: [20, 45, 55, 70, 50, 80, 90],
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.16)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  return (
    <main className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 xl:grid-cols-[1.35fr_0.9fr]">
        <section className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Welcome back</p>
                <h1 className="mt-3 text-4xl font-semibold text-white">{profile?.displayName || 'Learner'}</h1>
                <p className="mt-2 text-slate-400">Your personalized language journey is waiting.</p>
              </div>
              <div className="inline-flex items-center gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/90 px-5 py-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">{(profile?.displayName || 'L')[0]}</span>
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Current level</p>
                  <p className="text-2xl font-semibold text-white">{profile?.level || 1}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">XP points</p>
                <p className="mt-4 text-3xl font-semibold text-white">{formatNumber(profile?.xp || 0)}</p>
              </div>
              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Coins</p>
                <p className="mt-4 text-3xl font-semibold text-white">{formatNumber(profile?.coins || 0)}</p>
              </div>
              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Daily streak</p>
                <p className="mt-4 text-3xl font-semibold text-white">{profile?.streak || 0} days</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="grid gap-6 lg:grid-cols-2"
          >
            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Today's lesson</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Spanish travel vocabulary</h2>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">Recommended</span>
              </div>
              <p className="mt-5 text-slate-400">Continue learning with flashcards and an interactive listening quiz for essential travel phrases.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/90 p-4">
                  <p className="text-sm text-slate-400">Next XP reward</p>
                  <p className="mt-2 text-xl font-semibold text-white">55 XP</p>
                </div>
                <div className="rounded-3xl bg-slate-950/90 p-4">
                  <p className="text-sm text-slate-400">Challenge time</p>
                  <p className="mt-2 text-xl font-semibold text-white">Complete in 20 min</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Weekly progress</p>
              <div className="mt-6 h-56">
                <Line data={chartData} options={{ plugins: { legend: { display: false } }, responsive: true, maintainAspectRatio: false }} />
              </div>
            </div>
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="grid gap-6 lg:grid-cols-3"
          >
            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Achievement badge</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{badgeForXp(profile?.xp || 0)}</h3>
              <p className="mt-4 text-slate-400">Keep going to unlock more badges, coins, and level progression.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Continue learning</p>
              <p className="mt-4 text-slate-400">Review recently learned words and bookmark the next flashcard drill.</p>
              <ul className="mt-5 space-y-3">
                {sampleLessons.slice(0, 3).map((lesson) => (
                  <li key={lesson.id} className="rounded-3xl bg-slate-950/90 p-4">
                    <p className="font-semibold text-white">{lesson.word}</p>
                    <p className="mt-1 text-sm text-slate-400">{lesson.translation} • {lesson.difficulty}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Goals</p>
              <div className="mt-4 h-36 rounded-3xl bg-slate-950/90 p-5">
                <p className="text-slate-400">Finish 3 more lessons this week.</p>
                <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-1/2 rounded-full bg-cyan-400" />
                </div>
                <p className="mt-3 text-sm text-slate-400">50% complete</p>
              </div>
            </div>
          </motion.section>
        </section>

        <aside className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Daily challenge</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Complete 4 flashcards</h3>
            <p className="mt-4 text-slate-400">Finish today’s vocabulary challenge to earn bonus coins and badge progress.</p>
            <div className="mt-6 inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">Reward: 40 XP • 15 Coins</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Favorite topics</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-950/90 p-4">
                <p className="font-semibold text-white">Travel vocabulary</p>
                <p className="mt-2 text-sm text-slate-400">Practice airport and hotel phrases.</p>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-4">
                <p className="font-semibold text-white">Pronunciation drill</p>
                <p className="mt-2 text-sm text-slate-400">Repeat audio-based speaking practice.</p>
              </div>
            </div>
          </motion.div>
        </aside>
      </div>
    </main>
  );
}
