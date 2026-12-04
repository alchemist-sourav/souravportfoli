import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Sparkles, BrainCircuit, Code2, Network, Terminal, Cpu, Zap } from 'lucide-react';

const modules = [
  { icon: BrainCircuit, name: 'RAG / LLM SYSTEMS', detail: 'Retrieval · Reasoning', tone: 'cyan' },
  { icon: Network, name: 'AGENTIC WORKFLOWS', detail: 'Tools · Orchestration', tone: 'pink' },
  { icon: Code2, name: 'FULL-STACK APIS', detail: 'Backend · Interfaces', tone: 'green' },
];

const Hero = () => (
  <section id="home" className="relative isolate flex min-h-[90svh] items-center overflow-hidden px-6 pb-20 pt-32 md:min-h-screen md:px-10">
    <div className="pointer-events-none absolute left-[-12rem] top-[15%] h-[430px] w-[430px] rounded-full bg-fuchsia-500/[.10] blur-[120px]" />
    <div className="pointer-events-none absolute right-[-8rem] top-[10%] h-[540px] w-[540px] rounded-full bg-cyan-400/[.10] blur-[130px]" />
    <div className="pointer-events-none absolute inset-0 opacity-[.13]" style={{ backgroundImage: 'linear-gradient(rgba(0,229,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,.08) 1px, transparent 1px)', backgroundSize: '68px 68px', maskImage: 'linear-gradient(to bottom, black, transparent 92%)' }} />
    <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
      <div className="relative z-20">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="inline-flex items-center gap-2 rounded-md border border-cyan-300/25 bg-cyan-300/[.06] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[.19em] text-cyan-200"><Sparkles size={13} /> AI / FULL-STACK / PRODUCT ENGINEERING</motion.div>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .65 }} className="mb-4 mt-7 font-mono text-xs tracking-wide text-slate-400">USER: SOURAV S. <span className="text-fuchsia-400">//</span> LOCATION: KERALA, IN</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .14, duration: .8, ease: [0.22, 1, .36, 1] }} className="max-w-3xl text-[clamp(3.3rem,7.3vw,6.35rem)] font-semibold leading-[.94] tracking-[-.065em] text-white">
          Building the<br />next wave of<br /><span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-fuchsia-400 bg-clip-text pb-2 text-transparent">intelligent tech.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .27, duration: .7 }} className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
          I engineer AI-powered products, agentic systems and full-stack applications — turning complex ideas into useful software with a sharp focus on how things work under the hood.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .38, duration: .7 }} className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">Explore my work <ArrowUpRight size={16} /></a>
          <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="btn-secondary"><Github size={16} /> GitHub</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }} className="mt-12 flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[.14em] text-slate-400">
          <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,.8)]" /> Open to opportunities</span>
          <span className="text-slate-700">/</span><span>Build. Break. Improve.</span>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, scale: .96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .25, duration: .9, ease: [0.22, 1, .36, 1] }} className="relative mx-auto w-full max-w-[520px]">
        <div className="pointer-events-none absolute inset-[-9%] rounded-full bg-cyan-400/[.08] blur-[90px]" />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 38, repeat: Infinity, ease: 'linear' }} className="absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-300/20" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 54, repeat: Infinity, ease: 'linear' }} className="absolute left-1/2 top-1/2 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fuchsia-400/25" />
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/25 bg-[#0b1020]/90 p-5 shadow-[0_0_70px_rgba(0,229,255,.08)] backdrop-blur-xl md:p-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[.18em] text-cyan-200"><Terminal size={14} /> ALCHEMIST / SYSTEMS LAB</div>
            <span className="flex items-center gap-2 rounded-sm border border-lime-300/25 bg-lime-300/[.07] px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-lime-300"><span className="h-1.5 w-1.5 rounded-full bg-lime-300" /> ONLINE</span>
          </div>
          <div className="relative flex min-h-[280px] items-center justify-center py-8">
            <div className="absolute h-[240px] w-[240px] rounded-full border border-cyan-300/15" />
            <div className="absolute h-[190px] w-[190px] rounded-full border border-dashed border-fuchsia-400/35" />
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }} className="absolute h-[220px] w-[220px] rounded-full border-t border-r border-cyan-300/75 shadow-[0_0_24px_rgba(0,229,255,.2)]" />
            <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-[2rem] border border-cyan-200/40 bg-gradient-to-br from-cyan-400/15 via-[#11152b] to-fuchsia-500/15 shadow-[0_0_55px_rgba(0,229,255,.13)]">
              <Cpu size={39} strokeWidth={1.15} className="text-cyan-200" /><span className="mt-3 font-mono text-[10px] font-bold tracking-[.24em] text-white">CORE / AI</span><span className="mt-1 font-mono text-[8px] tracking-[.17em] text-cyan-300/70">PROCESSING</span>
            </div>
            <span className="absolute left-[8%] top-[18%] h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_18px_5px_rgba(255,59,212,.3)]" />
            <span className="absolute bottom-[19%] right-[9%] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_5px_rgba(0,229,255,.3)]" />
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            {modules.map((module) => { const Icon = module.icon; const tone = module.tone === 'pink' ? 'text-fuchsia-300 border-fuchsia-300/20 bg-fuchsia-300/[.05]' : module.tone === 'green' ? 'text-lime-300 border-lime-300/20 bg-lime-300/[.05]' : 'text-cyan-200 border-cyan-300/20 bg-cyan-300/[.05]'; return <div key={module.name} className={`rounded-lg border p-3 ${tone}`}><Icon size={17} /><p className="mt-3 font-mono text-[9px] font-bold leading-4">{module.name}</p><p className="mt-1 text-[9px] text-slate-500">{module.detail}</p></div>; })}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[9px] uppercase tracking-[.13em] text-slate-500"><span>Initialize ideas.exe</span><span className="flex items-center gap-1 text-lime-300"><Zap size={11} /> Ready to build</span></div>
        </div>
      </motion.div>
    </div>
    <a href="#about" aria-label="Scroll to about section" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[9px] uppercase tracking-[.2em] text-slate-500 md:flex">Scroll to explore <ArrowDown size={13} /></a>
  </section>
);
export default Hero;
