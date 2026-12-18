import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, BrainCircuit, Code2, ShieldCheck, Workflow } from 'lucide-react';

const projects = [
  { id: 1, title: 'AI_REDTEAM', category: 'LLM security & evaluation', label: 'Security · Active development', description: 'An automated red-teaming platform for assessing LLM application security. The project explores target configuration, adversarial test cases, response evaluation and structured risk reporting.', tags: ['FastAPI', 'PostgreSQL', 'LLM Security', 'Groq'], link: 'https://github.com/alchemist-sourav/AI_REDTEAM', icon: ShieldCheck, featured: true },
  { id: 2, title: 'AI Chief of Staff', category: 'Agentic productivity platform', label: 'Agents · Tool orchestration', description: 'A personal AI chief-of-staff platform with a modular tool registry, approval workflows and dashboard modules for chat, tasks, memory and connected services. The backend test suite reached 384 passing tests in the latest run shared.', tags: ['FastAPI', 'Next.js', 'Groq', 'JWT', 'pytest'], link: 'https://github.com/alchemist-sourav/ai-chief-of-staff', icon: Bot },
  { id: 3, title: 'NEETHI', category: 'AI legal awareness platform', label: 'RAG · Knowledge systems', description: 'An AI legal-awareness platform for Indian legal information, using document embeddings, vector retrieval and context-grounded LLM responses, alongside lawyer discovery and legal resources.', tags: ['Next.js', 'FastAPI', 'LangChain', 'ChromaDB'], link: 'https://github.com/alchemist-sourav/NEETHI', icon: BrainCircuit },
  { id: 4, title: 'OpportunityHunter AI', category: 'Opportunity discovery & matching', label: 'AI · Full-stack', description: 'A platform for discovering and matching opportunities to user profiles, with web discovery, extraction and verification services, SSRF protections and a public explorer. The backend test suite reached 133 passing tests at a project milestone.', tags: ['FastAPI', 'Next.js', 'Supabase', 'Firecrawl'], link: 'https://github.com/alchemist-sourav/OpportunityHunter-AI-', icon: Workflow },
  { id: 5, title: 'InfraRisk-AI', category: 'Traffic forecasting dashboard', label: 'Machine learning · Analytics', description: 'A forecasting dashboard integrating a Prophet model through a FastAPI service, with data preprocessing and forecast visualizations in a React interface.', tags: ['Prophet', 'FastAPI', 'Next.js', 'React'], link: 'https://github.com/alchemist-sourav/InfraRisk-AI', icon: Code2 },
  { id: 6, title: 'CIVORA', category: 'Civil engineering decision support', label: 'Research · Agentic systems', description: 'An AI decision-support concept for civil engineering, exploring standards retrieval, risk and cost assessment, and project intelligence. Presented as an evolving research concept rather than a finished product.', tags: ['Agentic RAG', 'Risk analysis', 'BIM research'], link: 'https://github.com/alchemist-sourav/CIVORA', icon: Code2 },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><p className="eyebrow">03 / Selected work</p><h2 className="section-heading">Things I’m building<span className="text-cyan-300">.</span></h2><p className="muted-copy mt-4 max-w-xl leading-7">A selection of products and experiments across AI, software engineering, security and decision support.</p></div>
        <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300">Explore GitHub <ArrowUpRight size={16} /></a>
      </motion.div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project, index) => { const Icon = project.icon; return (
          <motion.article key={project.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55, delay: index * .06 }} className={`glass-card group relative flex min-h-[330px] flex-col overflow-hidden p-7 md:p-9 ${project.featured ? 'md:col-span-2 md:min-h-[300px]' : ''}`}>
            <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-fuchsia-400/[.06] blur-3xl transition-all duration-500 group-hover:bg-fuchsia-400/[.12]" />
            <div className="relative flex items-start justify-between gap-4"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/[.07] text-cyan-300"><Icon size={20} /></span><div><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-cyan-300">{project.label}</p><p className="mt-1 text-xs text-slate-500">{project.category}</p></div></div><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-cyan-300/25 group-hover:text-cyan-300"><ArrowUpRight size={16} /></span></div>
            <div className="relative mt-auto pt-12"><div className="flex items-end justify-between gap-4"><h3 className="text-3xl font-semibold tracking-tight md:text-4xl">{project.title}</h3><span className="mb-1 hidden text-[10px] uppercase tracking-[.16em] text-slate-500 md:inline">0{index + 1}</span></div><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">{project.description}</p><div className="mt-6 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[.035] px-3 py-1.5 text-[10px] font-medium tracking-wide text-slate-300">{tag}</span>)}</div><a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-cyan-300 transition-colors hover:text-white">View repository <ArrowUpRight size={14} /></a></div>
          </motion.article>
        ); })}
      </div>
    </section>
  );
}
