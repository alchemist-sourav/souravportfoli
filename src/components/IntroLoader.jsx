import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

export default function IntroLoader({ onSkip, reduceMotion = false }) {
  const quick = { duration: .01 };
  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      initial={reduceMotion ? false : { opacity: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: '-5%' }}
      transition={reduceMotion ? quick : { duration: .42, ease: [0.22, 1, .36, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#070812]"
    >
      <div className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="relative w-full max-w-sm px-7">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={reduceMotion ? quick : { duration: .45 }} className="mb-8 flex items-center justify-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/[.07] text-cyan-200"><Terminal size={20} /></span>
          <span className="font-mono text-sm font-bold tracking-[.18em] text-white">ALCHEMIST<span className="text-fuchsia-400">_</span></span>
        </motion.div>
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[.16em]">
          <span className="text-slate-400">Preparing experience</span>
          <span className="text-cyan-300">01 / 01</span>
        </div>
        <div className="h-px overflow-hidden bg-white/10">
          <motion.div initial={reduceMotion ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={reduceMotion ? quick : { duration: .95, ease: [0.65, 0, .35, 1] }} style={{ transformOrigin: 'left' }} className="h-full w-full bg-gradient-to-r from-cyan-300 via-teal-200 to-fuchsia-400" />
        </div>
        <motion.p initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={reduceMotion ? quick : { delay: .24 }} className="mt-4 text-center font-mono text-[9px] tracking-[.14em] text-slate-600">BUILDING IDEAS INTO SYSTEMS</motion.p>
        <button type="button" onClick={onSkip} className="mx-auto mt-8 block rounded-full px-3 py-2 text-[10px] uppercase tracking-[.16em] text-slate-500 transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">Skip intro</button>
      </div>
    </motion.div>
  );
}
