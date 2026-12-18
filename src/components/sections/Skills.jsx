import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Braces, Database, Wrench } from 'lucide-react';

const skillCategories = [
  { title: 'AI & machine learning', icon: Bot, skills: ['Python', 'RAG systems', 'LLM APIs', 'LangChain', 'Embeddings', 'ChromaDB', 'scikit-learn', 'XGBoost'] },
  { title: 'Frontend engineering', icon: Braces, skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { title: 'Backend & data', icon: Database, skills: ['FastAPI', 'REST APIs', 'JWT authentication', 'PostgreSQL', 'MongoDB', 'Supabase'] },
  { title: 'Developer tools', icon: Wrench, skills: ['Git & GitHub', 'pytest', 'Postman', 'Linux / WSL', 'Figma'] },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .35 }} className="mb-9"><p className="eyebrow">04 / Stack</p><h2 className="section-heading">Tools behind the work<span className="text-cyan-300">.</span></h2><p className="muted-copy mt-3 max-w-2xl text-sm leading-6">A practical toolkit across AI, software engineering and data. I keep learning as the work demands it.</p></motion.div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{skillCategories.map((category, index) => { const Icon = category.icon; return <motion.div key={category.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .3, delay: index * .04 }} className="glass-card p-5"><div className="flex items-center gap-2.5"><span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/[.05] text-cyan-200"><Icon size={16} /></span><h3 className="text-sm font-semibold text-slate-200">{category.title}</h3></div><div className="mt-5 flex flex-wrap gap-1.5">{category.skills.map((skill) => <span key={skill} className="rounded-md border border-white/[.08] bg-white/[.025] px-2.5 py-1.5 text-[10px] text-slate-400">{skill}</span>)}</div></motion.div>; })}</div>
    </section>
  );
}
