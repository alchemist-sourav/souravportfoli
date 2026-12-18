import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, BrainCircuit, Code2, Network, Cpu, Terminal } from 'lucide-react';

const systems = [
  { icon: BrainCircuit, title: 'RAG / LLM', detail: 'Retrieval systems' },
  { icon: Network, title: 'AGENTIC AI', detail: 'Tools & workflows' },
  { icon: Code2, title: 'FULL-STACK', detail: 'APIs & interfaces' },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[680px] items-center overflow-hidden px-5 pb-16 pt-32 sm:px-7 md:min-h-[760px] md:pt-28">
      <div className="pointer-events-none absolute -right-40 top-28 h-96 w-96 rounded-full bg-cyan-400/[.045] blur-3xl" />
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-violet-400/[.04] blur-3xl" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_.85fr] lg:gap-16">
        <div>
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }} className="mb-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-cyan-200"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300" /> AI ENGINEERING / PRODUCT DEVELOPMENT</motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .05 }} className="mb-3 font-mono text-[10px] tracking-wide text-slate-500">SOURAV S. <span className="text-violet-300">//</span> KERALA, INDIA</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .5 }} className="max-w-2xl text-[clamp(2.55rem,5vw,4.55rem)] font-semibold leading-[1.02] tracking-[-.055em] text-white">
            Building useful<br className="hidden sm:block" /> <span className="text-slate-400">intelligence</span><br className="hidden sm:block" /> into real products<span className="text-cyan-300">.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16, duration: .45 }} className="mt-6 max-w-xl text-[15px] leading-7 text-slate-400 sm:text-base">
            I build AI-powered applications, agentic workflows and full-stack software — from retrieval pipelines and Python APIs to polished product interfaces.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .22 }} className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">Explore projects <ArrowUpRight size={15} /></a>
            <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="btn-secondary"><Github size={15} /> GitHub</a>
          </motion.div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[.12em] text-slate-500">
            <span>Open to opportunities</span><span className="text-slate-700">/</span><span>Build · Test · Improve</span>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .5 }} className="mx-auto w-full max-w-[430px]">
          <div className="rounded-2xl border border-cyan-300/20 bg-[#0b1020]/90 p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.13em] text-cyan-200"><Terminal size={13} /> ALCHEMIST / SYSTEMS</div>
              <span className="font-mono text-[9px] text-slate-500">STATUS: READY</span>
            </div>
            <div className="flex min-h-[220px] items-center justify-center py-7">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/[.025]">
                <div className="absolute inset-3 rounded-full border border-dashed border-violet-300/20" />
                <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-cyan-300/25 bg-[#101a2b]">
                  <Cpu size={30} strokeWidth={1.3} className="text-cyan-200" />
                  <span className="mt-2 font-mono text-[9px] font-semibold tracking-[.18em] text-white">CORE / AI</span>
                </div>
                <span className="absolute -right-1 top-7 h-2 w-2 rounded-full bg-cyan-300" />
                <span className="absolute -bottom-1 left-7 h-1.5 w-1.5 rounded-full bg-violet-300" />
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {systems.map((item) => { const Icon = item.icon; return <div key={item.title} className="rounded-lg border border-white/[.08] bg-white/[.02] p-3"><Icon size={16} className="text-cyan-200" /><p className="mt-3 font-mono text-[9px] font-semibold tracking-wide text-slate-200">{item.title}</p><p className="mt-1 text-[10px] text-slate-500">{item.detail}</p></div>; })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[9px] text-slate-500"><span>IDEAS → SYSTEMS</span><span className="text-cyan-200">READY TO BUILD</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
