import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const groups = [
  { number: '01', title: 'AI & machine learning', summary: 'Building intelligent behavior', skills: ['Python', 'RAG', 'LLM APIs', 'LangChain', 'Embeddings', 'ChromaDB', 'scikit-learn', 'XGBoost'] },
  { number: '02', title: 'Backend & data', summary: 'Reliable services and data', skills: ['FastAPI', 'REST APIs', 'JWT auth', 'PostgreSQL', 'MongoDB', 'Supabase', 'pytest'] },
  { number: '03', title: 'Frontend & product', summary: 'Turning systems into experiences', skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Figma'] },
  { number: '04', title: 'Tools & workflow', summary: 'Building with a feedback loop', skills: ['Git & GitHub', 'Postman', 'Linux / WSL', 'Code review', 'API testing'] },
];

export default function Skills() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="stack" className="section-block stack-section">
      <div className="page-container">
        <div className="section-intro section-intro--tight">
          <div><p className="section-kicker">04 / TOOLBOX</p><h2 className="section-title">A practical<br /><em>engineering toolkit.</em></h2></div>
          <p className="section-intro-copy">The tools change with the problem. These are the technologies I’ve used most across the projects and internships in this portfolio.</p>
        </div>
        <div className="stack-grid">
          {groups.map((group, index) => (
            <motion.article key={group.number} className="stack-group" initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .3, delay: reduceMotion ? 0 : index * .05 }}>
              <div className="stack-number">{group.number}</div><div className="stack-content"><h3>{group.title}</h3><p>{group.summary}</p><div className="stack-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
