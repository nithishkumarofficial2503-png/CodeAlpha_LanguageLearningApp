import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="inline-flex items-center justify-center gap-4 rounded-3xl bg-slate-900/80 px-8 py-6 text-slate-100 shadow-soft"
      >
        <span className="h-4 w-4 animate-pulse rounded-full bg-cyan-400" />
        <p className="text-lg font-semibold">Loading LinguaGlow…</p>
      </motion.div>
    </div>
  );
}
