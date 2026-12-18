import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Compass, Lightbulb } from 'lucide-react';

const highlights = [
  { icon: Code2, title: 'Engineering mindset', text: 'I enjoy understanding how systems work, then building them with care and purpose.' },
  { icon: Lightbulb, title: 'Applied AI', text: 'Exploring RAG, LLM applications, automation and practical machine-learning workflows.' },
  { icon: Compass, title: 'Curious by default', text: 'Learning across software, security, product thinking and the communities around technology.' },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .35 }} className="mb-9">
        <p className="eyebrow">01 / About</p>
        <h2 className="section-heading max-w-4xl">Part engineer, part explorer.<br /><span className="text-slate-500">Always building toward what’s next.</span></h2>
      </motion.div>
      <div className="grid gap-3 lg:grid-cols-[1.2fr_.8fr]">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .35 }} className="glass-card flex flex-col justify-between p-5 sm:p-7">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-500">The story so far</p><p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-300">I’m Sourav, an AI & Data Science engineering student and developer from Kerala, India. I work across the stack — shaping interfaces, building APIs and experimenting with AI systems that solve concrete problems.</p><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">My projects range from legal-information tools and agentic productivity software to opportunity discovery and traffic forecasting. I’m especially interested in the space where thoughtful product thinking meets reliable engineering.</p></div>
          <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex w-fit items-center gap-2 text-xs font-semibold text-cyan-300 transition-colors hover:text-white">Follow what I’m building <ArrowUpRight size={14} /></a>
        </motion.div>
        <div className="grid gap-3">{highlights.map((item, index) => { const Icon = item.icon; return <motion.div key={item.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .3, delay: index * .04 }} className="glass-card p-5"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/[.05] text-cyan-200"><Icon size={16} /></span><h3 className="text-sm font-semibold">{item.title}</h3></div><p className="mt-3 text-[13px] leading-6 text-slate-500">{item.text}</p></motion.div>; })}</div>
      </div>
      <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .3 }} className="mt-3 flex flex-col gap-2 rounded-xl border border-white/[.08] bg-white/[.02] p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[.15em] text-slate-500">Education</p><p className="mt-1 text-sm font-semibold text-slate-200">B.Tech · Artificial Intelligence & Data Science</p><p className="mt-1 text-xs text-slate-500">College of Engineering Karunagappally</p></div><span className="font-mono text-[10px] text-cyan-200">2023 — 2027</span></motion.div>
    </section>
  );
}
