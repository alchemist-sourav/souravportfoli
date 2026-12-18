import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, BrainCircuit, Code2, Network, Cpu, Terminal } from 'lucide-react';

const systems = [
  { icon: BrainCircuit, title: 'RAG / LLM', detail: 'Retrieval systems', tone: 'cyan' },
  { icon: Network, title: 'AGENTIC AI', detail: 'Tools & workflows', tone: 'violet' },
  { icon: Code2, title: 'FULL-STACK', detail: 'APIs & interfaces', tone: 'cyan' },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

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
          <div className="relative isolate overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#0b1020]/95 p-5 shadow-[0_0_45px_rgba(34,211,238,.045)] sm:p-6">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-400/[.07] blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-violet-400/[.06] blur-3xl" />
            <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.13em] text-cyan-200"><Terminal size={13} /> ALCHEMIST / SYSTEMS</div>
              <span className="flex items-center gap-2 font-mono text-[9px] text-slate-500"><motion.span animate={reduceMotion ? undefined : { opacity: [.45, 1, .45], scale: [1, 1.2, 1] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} className="h-1.5 w-1.5 rounded-full bg-cyan-300" /> STATUS: READY</span>
            </div>
            <div className="relative flex min-h-[220px] items-center justify-center py-7">
              <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }} className="absolute h-44 w-44 rounded-full border border-dashed border-violet-300/20">
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(196,165,253,.65)]" />
              </motion.div>
              <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { rotate: -360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }} className="absolute h-36 w-36 rounded-full border border-cyan-300/25 border-t-cyan-200/80">
                <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_13px_rgba(103,232,249,.7)]" />
              </motion.div>
              <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { opacity: [.08, .2, .08], scale: [.94, 1.06, .94] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }} className="absolute h-28 w-28 rounded-full bg-cyan-300/10 blur-xl" />
              <motion.div animate={reduceMotion ? undefined : { y: [0, -3, 0], borderColor: ['rgba(103,232,249,.22)', 'rgba(103,232,249,.48)', 'rgba(196,165,253,.32)', 'rgba(103,232,249,.22)'] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }} className="relative flex h-24 w-24 flex-col items-center justify-center rounded-2xl border bg-[#101a2b] shadow-[0_0_28px_rgba(34,211,238,.08)]">
                <motion.div animate={reduceMotion ? undefined : { color: ['#a5f3fc', '#67e8f9', '#c4b5fd', '#a5f3fc'], scale: [1, 1.06, 1] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
                  <Cpu size={30} strokeWidth={1.3} />
                </motion.div>
                <span className="mt-2 font-mono text-[9px] font-semibold tracking-[.18em] text-white">CORE / AI</span>
              </motion.div>
            </div>
            <div className="relative grid gap-2 sm:grid-cols-3">
              {systems.map((item, index) => {
                const Icon = item.icon;
                const isViolet = item.tone === 'violet';
                return (
                  <motion.div
                    key={item.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: .5 }}
                    transition={{ duration: .35, delay: reduceMotion ? 0 : .08 * index }}
                    whileHover={reduceMotion ? undefined : { y: -3, borderColor: isViolet ? 'rgba(196,181,253,.42)' : 'rgba(103,232,249,.42)' }}
                    className={`group relative overflow-hidden rounded-lg border p-3 ${isViolet ? 'border-violet-300/15 bg-violet-300/[.025]' : 'border-cyan-300/15 bg-cyan-300/[.025]'}`}
                  >
                    <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { opacity: [.0, .12, .0] }} transition={{ duration: 3.2, repeat: Infinity, delay: index * .45, ease: 'easeInOut' }} className={`pointer-events-none absolute inset-0 ${isViolet ? 'bg-violet-300' : 'bg-cyan-300'}`} />
                    <Icon size={16} className={isViolet ? 'relative text-violet-200' : 'relative text-cyan-200'} />
                    <p className="relative mt-3 font-mono text-[9px] font-semibold tracking-wide text-slate-200">{item.title}</p>
                    <p className="relative mt-1 text-[10px] text-slate-500">{item.detail}</p>
                  </motion.div>
                );
              })}
            </div>
            <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[9px] text-slate-500"><span>IDEAS → SYSTEMS</span><span className="text-cyan-200">READY TO BUILD</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
