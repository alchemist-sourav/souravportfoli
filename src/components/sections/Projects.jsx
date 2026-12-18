import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import ProjectVisual from './ProjectVisual';

const projects = [
  {
    number: '01', title: 'AI Chief of Staff', category: 'AGENTIC SYSTEMS / PRODUCTIVITY',
    description: 'A personal AI work companion with a modular tool registry, approval gates and connected workflows for tasks, memory and everyday operations.',
    stack: ['FastAPI', 'Next.js', 'Groq', 'JWT', 'pytest'], visual: 'chief', tone: 'project-card--chief',
    link: 'https://github.com/alchemist-sourav/ai-chief-of-staff', linkLabel: 'Explore repository',
    featured: true,
  },
  {
    number: '02', title: 'NEETHI', category: 'LEGAL TECH / RETRIEVAL-AUGMENTED GENERATION',
    description: 'An AI legal-awareness platform that retrieves relevant passages from Indian legal documents and generates context-grounded answers.',
    stack: ['LangChain', 'ChromaDB', 'FastAPI', 'Next.js'], visual: 'neethi', tone: 'project-card--neethi',
    link: 'https://github.com/alchemist-sourav/NEETHI', linkLabel: 'Explore repository',
  },
  {
    number: '03', title: 'OpportunityHunter AI', category: 'DISCOVERY / MATCHING ENGINE',
    description: 'A discovery platform that extracts, verifies and matches opportunities to user profiles, with SSRF protections and a public explorer.',
    stack: ['FastAPI', 'Next.js', 'Supabase', 'Firecrawl'], visual: 'opportunity', tone: 'project-card--opportunity',
    link: 'https://github.com/alchemist-sourav/OpportunityHunter-AI-', linkLabel: 'Explore repository',
  },
  {
    number: '04', title: 'Alchemist OS', category: 'PERSONAL AI / LOCAL-FIRST SYSTEMS',
    description: 'An experimental desktop assistant architecture combining an LLM planner, tool registry, voice and vision modules, browser automation and SQLite memory.',
    stack: ['Python', 'FastAPI', 'Groq', 'SQLite', 'Playwright'], visual: 'os', tone: 'project-card--os',
    link: 'https://github.com/alchemist-sourav/-Alchemist-OS', linkLabel: 'Explore repository',
    note: 'Early-stage prototype',
  },
  {
    number: '05', title: 'CIVORA', category: 'CIVIL ENGINEERING / DECISION SUPPORT',
    description: 'A research concept exploring how AI-assisted standards retrieval, risk assessment and cost intelligence could support civil-engineering workflows.',
    stack: ['Agentic RAG', 'Risk analysis', 'BIM research'], visual: 'civora', tone: 'project-card--civora',
    link: 'https://github.com/alchemist-sourav/CIVORA', linkLabel: 'Explore repository',
    note: 'Research concept',
  },
  {
    number: '06', title: 'AI_REDTEAM', category: 'LLM SECURITY / EVALUATION',
    description: 'An LLM application security assessment platform for configuring targets, running adversarial tests, evaluating responses and generating risk reports.',
    stack: ['FastAPI', 'PostgreSQL', 'LLM security'], visual: 'redteam', tone: 'project-card--redteam',
    link: 'https://github.com/alchemist-sourav/AI_REDTEAM', linkLabel: 'Explore repository',
    note: 'Dashboard in development',
  },
];

function ProjectCard({ project, index, reduceMotion }) {
  return (
    <motion.article
      className={`project-card ${project.tone} ${project.featured ? 'project-card--featured' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .12 }}
      transition={{ duration: .42, delay: reduceMotion ? 0 : (index % 2) * .06 }}
    >
      <ProjectVisual type={project.visual} />
      <div className="project-content">
        <div className="project-meta"><span>{project.number} / {project.category}</span>{project.note && <span className="project-note">{project.note}</span>}</div>
        <div className="project-title-row"><h3>{project.title}</h3><a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} repository`}><ArrowUpRight size={18} /></a></div>
        <p>{project.description}</p>
        <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel} <ArrowUpRight size={14} /></a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="work" className="section-block work-section">
      <div className="page-container">
        <div className="section-intro">
          <div><p className="section-kicker">01 / SELECTED WORK</p><h2 className="section-title">A few things I’ve<br /><em>put into the world.</em></h2></div>
          <p className="section-intro-copy">I like projects that sit at the intersection of AI, useful software and real-world constraints. Here are the systems, prototypes and research ideas I’ve been shaping.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} reduceMotion={reduceMotion} />)}
        </div>
        <div className="work-footnote"><span>MORE EXPERIMENTS, NOTES & CODE</span><a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer">Browse GitHub <ArrowUpRight size={14} /></a></div>
      </div>
    </section>
  );
}
