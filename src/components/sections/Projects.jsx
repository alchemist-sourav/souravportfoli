import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, BrainCircuit, Code2, ShieldCheck, Workflow } from 'lucide-react';

const projects = [
  { id: 1, title: 'AI Chief of Staff', category: 'Agentic productivity platform', description: 'An AI chief-of-staff platform with a modular tool registry, approval workflows, and dashboard modules for chat, tasks, memory and connected services. The latest reported backend test run passed 384 tests.', tags: ['FastAPI', 'Next.js', 'Groq', 'JWT', 'pytest'], link: 'https://github.com/alchemist-sourav/ai-chief-of-staff', icon: Bot, featured: true },
  { id: 2, title: 'NEETHI', category: 'AI legal awareness', description: 'A legal-information platform for India, built around document embeddings, vector retrieval and context-grounded answers, with lawyer discovery and legal resources.', tags: ['Next.js', 'FastAPI', 'LangChain', 'ChromaDB'], link: 'https://github.com/alchemist-sourav/NEETHI', icon: BrainCircuit },
  { id: 3, title: 'OpportunityHunter AI', category: 'Opportunity discovery & matching', description: 'A platform that discovers opportunities and matches them to user profiles, with extraction, verification, SSRF protection and a public explorer. Reached 133 passing backend tests at a project milestone.', tags: ['FastAPI', 'Next.js', 'Supabase', 'Firecrawl'], link: 'https://github.com/alchemist-sourav/OpportunityHunter-AI-', icon: Workflow },
  { id: 4, title: 'Alchemist OS', category: 'Local-first AI desktop assistant', description: 'An experimental personal AI assistant combining an LLM planner, modular tool registry, voice and vision modules, browser and desktop automation, and SQLite-backed memory. It is an early-stage prototype, with end-to-end integration and CI stabilisation still in progress.', tags: ['Python', 'FastAPI', 'Next.js', 'Groq', 'SQLite', 'Playwright'], link: 'https://github.com/alchemist-sourav/-Alchemist-OS', icon: Bot },
  { id: 5, title: 'CIVORA', category: 'Civil engineering decision support', description: 'An evolving AI decision-support research concept exploring standards retrieval, risk assessment, cost intelligence and project workflows.', tags: ['Agentic RAG', 'Risk analysis', 'BIM research'], link: 'https://github.com/alchemist-sourav/CIVORA', icon: ShieldCheck },
  { id: 6, title: 'AI_REDTEAM', category: 'LLM security & evaluation', description: 'An active project exploring automated red-team testing for LLM applications, including adversarial test cases, response evaluation and structured risk reporting.', tags: ['FastAPI', 'PostgreSQL', 'LLM Security'], link: 'https://github.com/alchemist-sourav/AI_REDTEAM', icon: ShieldCheck },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .35 }} className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div><p className="eyebrow">02 / Selected work</p><h2 className="section-heading">Projects & experiments<span className="text-cyan-300">.</span></h2><p className="muted-copy mt-3 max-w-xl text-sm leading-6">A focused selection of systems I’ve built, tested or explored.</p></div>
        <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-200">All repositories <ArrowUpRight size={14} /></a>
      </motion.div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {projects.map((project, index) => { const Icon = project.icon; return (
          <motion.article key={project.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .32, delay: index * .035 }} className={`glass-card group flex min-h-[250px] flex-col p-5 sm:p-6 ${project.featured ? 'md:col-span-2' : ''}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/[.05] text-cyan-200"><Icon size={17} /></span><div><h3 className="text-base font-semibold text-slate-100">{project.title}</h3><p className="mt-0.5 text-[11px] text-slate-500">{project.category}</p></div></div>
              <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} repository`} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-500 transition-colors hover:border-cyan-300/30 hover:text-cyan-200"><ArrowUpRight size={15} /></a>
            </div>
            <p className="mt-5 max-w-3xl text-[13px] leading-6 text-slate-400">{project.description}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-5">{project.tags.map((tag) => <span key={tag} className="rounded-md border border-white/[.08] bg-white/[.025] px-2.5 py-1 text-[10px] text-slate-400">{tag}</span>)}</div>
          </motion.article>
        ); })}
      </div>
    </section>
  );
}
