import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Sparkles, Code2, BrainCircuit, Layers3 } from 'lucide-react';

const Hero = () => (
  <section id="home" className="relative isolate flex min-h-[88svh] items-center overflow-hidden px-6 pb-16 pt-32 md:min-h-screen md:px-10">
    <div className="pointer-events-none absolute right-[3%] top-[12%] h-[460px] w-[460px] rounded-full bg-gradient-to-br from-teal-200/40 via-emerald-100/35 to-cyan-100/35 blur-[2px]" />
    <div className="pointer-events-none absolute right-[8%] top-[8%] h-[530px] w-[530px] rounded-full border border-teal-200/65" />
    <div className="pointer-events-none absolute right-[13%] top-[15%] h-[430px] w-[430px] rounded-full border border-emerald-200/70" />

    <div className="relative z-10 mx-auto grid w-full max-w-[1320px] items-center gap-8 lg:grid-cols-[1.08fr_.92fr] xl:gap-12">
      <div className="relative z-20 max-w-[690px]">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="eyebrow rounded-full border border-teal-200 bg-white/85 px-4 py-2 shadow-sm">
          <Sparkles size={14} /> AI & Full-Stack Developer
        </motion.div>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .65 }} className="mb-4 mt-7 text-sm font-medium tracking-wide text-slate-500">Hello, I’m Sourav S.</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .14, duration: .8, ease: [0.22, 1, .36, 1] }} className="max-w-[690px] text-[clamp(3.1rem,5.2vw,5.15rem)] font-semibold leading-[.99] tracking-[-.065em] text-slate-950">
          <span className="block lg:whitespace-nowrap">Turning ideas</span>
          <span className="block lg:whitespace-nowrap">into intelligent</span>
          <span className="block whitespace-nowrap bg-gradient-to-r from-teal-700 via-emerald-600 to-cyan-600 bg-clip-text pb-2 text-transparent">digital products.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .27, duration: .7 }} className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
          I build thoughtful software at the intersection of AI, backend engineering and product design — turning complex ideas into useful experiences.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .38, duration: .7 }} className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">Explore my work <ArrowUpRight size={16} /></a>
          <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="btn-secondary"><Github size={16} /> GitHub</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }} className="mt-10 flex flex-wrap items-center gap-5 text-xs font-medium text-slate-500">
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Open to opportunities</span>
          <span className="text-slate-300">|</span><span>Kerala, India</span>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, scale: .96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .25, duration: .9, ease: [0.22, 1, .36, 1] }} className="relative mx-auto mt-8 w-full max-w-[540px] lg:mt-0">
        <div className="pointer-events-none absolute inset-x-[8%] bottom-[6%] h-16 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="pointer-events-none absolute right-[2%] top-[10%] rounded-2xl border border-white/90 bg-white/90 px-4 py-3 shadow-xl shadow-teal-900/10 backdrop-blur">
          <p className="text-xl font-bold text-slate-950">AI × Engineering</p><p className="text-[10px] text-slate-500">Building what’s next</p>
        </div>
        <div className="pointer-events-none absolute left-[-1%] top-[35%] z-20 rounded-2xl border border-white/90 bg-white/95 px-4 py-3 shadow-xl shadow-teal-900/10 backdrop-blur">
          <p className="flex items-center gap-2 text-sm font-bold text-slate-950"><BrainCircuit size={16} className="text-teal-700" /> RAG & LLMs</p><p className="text-[10px] text-slate-500">Applied AI systems</p>
        </div>
        <div className="pointer-events-none absolute bottom-[16%] right-[-1%] z-20 rounded-2xl border border-white/90 bg-white/95 px-4 py-3 shadow-xl shadow-cyan-900/10 backdrop-blur">
          <p className="flex items-center gap-2 text-sm font-bold text-slate-950"><Code2 size={16} className="text-cyan-700" /> Full-stack</p><p className="text-[10px] text-slate-500">From API to interface</p>
        </div>
        <div className="relative mx-auto aspect-[.9] w-[84%] overflow-hidden rounded-[47%_47%_26px_26px] bg-gradient-to-br from-teal-100 via-slate-100 to-cyan-100">
          <img src="/images/sourav-hero.jpg" alt="Sourav S." className="h-full w-full object-cover object-[center_25%] grayscale contrast-[1.08]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-950/10 via-transparent to-white/5" />
        </div>
        <div className="absolute bottom-[4%] left-[7%] flex items-center gap-2 rounded-full border border-white/90 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg shadow-slate-900/5 backdrop-blur">
          <Layers3 size={14} className="text-teal-700" /> Curious by default
        </div>
      </motion.div>
    </div>
    <a href="#about" aria-label="Scroll to about section" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-semibold uppercase tracking-[.18em] text-slate-400 md:flex">Scroll to explore <ArrowDown size={13} /></a>
  </section>
);
export default Hero;
