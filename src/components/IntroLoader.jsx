import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

export default function IntroLoader({ onSkip, reduceMotion = false }) {
  const timing = reduceMotion ? { duration: .01 } : { duration: .24, ease: [0.22, 1, .36, 1] };

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      initial={reduceMotion ? false : { opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={timing}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070812]"
    >
      <div className="w-full max-w-xs px-7">
        <div className="mb-7 flex items-center justify-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/25 bg-cyan-300/[.06] text-cyan-200"><Terminal size={17} /></span>
          <span className="font-mono text-xs font-semibold tracking-[.16em] text-white">ALCHEMIST<span className="text-fuchsia-400">_</span></span>
        </div>
        <p className="mb-2 text-center font-mono text-[9px] uppercase tracking-[.16em] text-slate-500">Preparing experience</p>
        <div className="h-px overflow-hidden bg-white/10">
          <motion.div initial={reduceMotion ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={reduceMotion ? { duration: .01 } : { duration: .58, ease: 'easeOut' }} style={{ transformOrigin: 'left' }} className="h-full w-full bg-cyan-300" />
        </div>
        <button type="button" onClick={onSkip} className="mx-auto mt-5 block px-3 py-2 text-[10px] text-slate-600 transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">Skip intro</button>
      </div>
    </motion.div>
  );
}
