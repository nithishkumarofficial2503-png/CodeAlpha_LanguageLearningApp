import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { features, howItWorks, stats, testimonials, faqs } from '../data/landingData.js';

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_20%_20%,_rgba(165,243,252,0.12),_transparent_30%)]" />
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 backdrop-blur-sm">
              <span className="inline-flex h-2 w-2 rounded-full bg-cyan-300" />
              AI-powered language learning for ambitious minds
            </div>
            <div className="space-y-5">
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">Master languages faster with a premium learning experience.</h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">From vocabulary flashcards to conversational practice, LinguaGlow gives you interactive lessons, progress analytics, and motivating streak rewards.</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to="/signup" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-7 py-4 text-base font-semibold text-slate-950 transition hover:brightness-110">
                Get Started
              </Link>
              <Link to="/dashboard" className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 px-7 py-4 text-base font-semibold text-slate-100 transition hover:border-cyan-400/50">
                Start Learning
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-soft">
                  <p className="text-3xl font-semibold text-white">{item.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-900/80 p-8 shadow-soft"
          >
            <div className="absolute -right-16 top-10 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute left-10 top-16 h-24 w-24 rounded-full bg-violet-500/10 blur-3xl" />
            <div className="relative grid gap-4">
              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Daily Challenge</p>
                <h2 className="mt-4 text-2xl font-semibold text-white">Speak this sentence today</h2>
                <p className="mt-3 text-slate-400">Practice the phrase: “How much does this cost?” in your target language.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Current Level</p>
                  <p className="mt-3 text-4xl font-semibold text-white">5</p>
                </div>
                <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500">XP Today</p>
                  <p className="mt-3 text-4xl font-semibold text-white">285</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Features</p>
          <h2 className="mt-4 text-4xl font-semibold text-white">Everything you need to level up your speaking, reading, and memory.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-7 shadow-soft transition hover:-translate-y-1 hover:border-cyan-400/50">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-2xl">{feature.icon}</div>
              <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">How it works</p>
            <h2 className="text-4xl font-semibold text-white">A clear learning path with modern motivation loops.</h2>
            <div className="grid gap-4">
              {howItWorks.map((step) => (
                <div key={step.step} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-soft">
                  <p className="text-sm font-semibold text-cyan-300">{step.step}</p>
                  <p className="mt-3 text-slate-400">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
            <div className="grid gap-5">
              <div className="rounded-3xl bg-cyan-500/10 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Live progress</p>
                <h3 className="mt-3 text-3xl font-semibold text-white">Weekly streak growth</h3>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Recommended lesson</p>
                <p className="mt-3 text-lg text-slate-200">Review vocabulary, grammar, pronunciation, and speaking drills in one session.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Success stories</p>
          <h2 className="mt-4 text-4xl font-semibold text-white">Learners love the polished experience.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
              <p className="text-lg leading-8 text-slate-300">“{item.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-slate-400">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-3xl gap-10 rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-10 shadow-soft">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">FAQ</p>
            <h2 className="mt-4 text-4xl font-semibold text-white">Frequently asked questions</h2>
          </div>
          <div className="grid gap-4">
            {faqs.map((item) => (
              <div key={item.question} className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6">
                <p className="font-semibold text-white">{item.question}</p>
                <p className="mt-3 text-slate-400">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-12 text-center shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Ready to glow?</p>
          <h2 className="mt-4 text-5xl font-semibold text-white">Build habits, speak confidently, and track every win.</h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
            <Link to="/signup" className="inline-flex rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-8 py-4 text-base font-semibold text-slate-950 transition hover:brightness-110">
              Join now
            </Link>
            <Link to="/login" className="inline-flex rounded-full border border-slate-700/80 bg-slate-950/90 px-8 py-4 text-base font-semibold text-slate-100 transition hover:border-cyan-400/60">
              Log in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
