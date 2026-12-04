import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Sparkles, Code2, BrainCircuit, Layers3 } from 'lucide-react';

const Hero = () => (
  <section id="home" className="relative isolate flex min-h-[88svh] items-center overflow-hidden px-6 pb-20 pt-32 md:min-h-screen md:px-10">
    <div className="pointer-events-none absolute right-[4%] top-[13%] h-[430px] w-[430px] rounded-full bg-gradient-to-br from-violet-300/35 via-purple-200/25 to-blue-200/35 blur-[2px]" />
    <div className="pointer-events-none absolute right-[10%] top-[10%] h-[510px] w-[510px] rounded-full border border-violet-300/45" />
    <div className="pointer-events-none absolute right-[15%] top-[16%] h-[420px] w-[420px] rounded-full border border-blue-200/55" />
    <div className="pointer-events-none absolute left-[43%] top-[22%] h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_24px_8px_rgba(139,92,246,.25)]" />
    <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-4 lg:grid-cols-[1fr_1.08fr]">
      <div className="relative z-20">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="eyebrow rounded-full border border-violet-200 bg-white/80 px-4 py-2 shadow-sm"><Sparkles size={14} /> AI & Full-Stack Developer</motion.div>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .65 }} className="mb-4 mt-7 text-sm font-medium tracking-wide text-slate-500">Hello, I’m Sourav S.</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .14, duration: .8, ease: [0.22, 1, .36, 1] }} className="max-w-2xl text-[clamp(3.25rem,7.3vw,6.1rem)] font-semibold leading-[.96] tracking-[-.065em] text-slate-950">
          Turning ideas<br />into intelligent<br /><span className="bg-gradient-to-r from-violet-700 via-purple-600 to-blue-600 bg-clip-text pb-2 text-transparent">digital products.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .27, duration: .7 }} className="mt-7 max-w-lg text-base leading-8 text-slate-600 md:text-lg">I build thoughtful software at the intersection of AI, backend engineering and product design — turning complex ideas into useful experiences.</motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .38, duration: .7 }} className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">Explore my work <ArrowUpRight size={16} /></a>
          <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="btn-secondary"><Github size={16} /> GitHub</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }} className="mt-10 flex flex-wrap items-center gap-5 text-xs font-medium text-slate-500">
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Open to opportunities</span><span className="text-slate-300">|</span><span>Kerala, India</span>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, scale: .96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .25, duration: .9, ease: [0.22, 1, .36, 1] }} className="relative mx-auto mt-8 w-full max-w-[570px] lg:mt-0">
        <div className="pointer-events-none absolute inset-x-[10%] bottom-[7%] h-16 rounded-full bg-violet-400/25 blur-3xl" />
        <div className="pointer-events-none absolute right-[5%] top-[12%] rounded-2xl border border-white/80 bg-white/80 px-4 py-3 shadow-xl shadow-violet-900/10 backdrop-blur"><p className="text-xl font-bold text-slate-950">AI × Engineering</p><p className="text-[10px] text-slate-500">Building what’s next</p></div>
        <div className="pointer-events-none absolute left-[0%] top-[34%] z-20 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl shadow-violet-900/10 backdrop-blur"><p className="flex items-center gap-2 text-sm font-bold text-slate-950"><BrainCircuit size={16} className="text-violet-600" /> RAG & LLMs</p><p className="text-[10px] text-slate-500">Applied AI systems</p></div>
        <div className="pointer-events-none absolute bottom-[17%] right-[0%] z-20 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl shadow-blue-900/10 backdrop-blur"><p className="flex items-center gap-2 text-sm font-bold text-slate-950"><Code2 size={16} className="text-blue-600" /> Full-stack</p><p className="text-[10px] text-slate-500">From API to interface</p></div>
        <div className="relative mx-auto aspect-[.88] w-[86%] overflow-hidden rounded-[48%_48%_28px_28px] bg-gradient-to-br from-violet-100 via-slate-100 to-blue-100">
          <img src="https://avatars.githubusercontent.com/u/165815576?v=4" alt="Portrait of Sourav S." className="h-full w-full object-cover object-[center_26%] grayscale contrast-[1.08]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/15 via-transparent to-violet-100/10 mix-blend-screen" />
        </div>
        <div className="absolute bottom-[4%] left-[6%] flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg shadow-slate-900/5 backdrop-blur"><Layers3 size={14} className="text-violet-600" /> Curious by default</div>
      </motion.div>
    </div>
    <a href="#about" aria-label="Scroll to about section" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-semibold uppercase tracking-[.18em] text-slate-400 md:flex">Scroll to explore <ArrowDown size={13} /></a>
  </section>
);
export default Hero;
