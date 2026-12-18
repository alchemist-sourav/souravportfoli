import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BriefcaseBusiness, Users } from 'lucide-react';

const roles = [
  { period: 'JUL — AUG 2026', type: 'INTERNSHIP', title: 'Full Stack Developer Intern', company: 'BYAMN · Byamn LMS', description: 'Built and merged a paginated, searchable admin REST API in a Next.js, TypeScript and MongoDB learning platform. Worked with role-based authorization, feature branches and code review.' },
  { period: 'MAY — JUL 2026', type: 'INTERNSHIP', title: 'Data Science Intern', company: 'Zetheta Algorithms', description: 'Built data-driven analytics applications for AI-powered infrastructure and supply-chain use cases using FastAPI, scikit-learn and XGBoost, with React dashboards.' },
  { period: 'MAY — JUN 2026', type: 'INTERNSHIP', title: 'Web Developer', company: 'Future Interns', description: 'Developed full-stack web applications with React, Node.js and REST APIs, connecting frontend interfaces to backend services.' },
  { period: 'MAY — JUL 2026', type: 'INTERNSHIP', title: 'Data Science Intern', company: 'The Skybrisk', description: 'Data science internship listed in my professional profile.' },
];

const communities = [
  { role: 'Tech Lead', group: 'CFRA · CEK Karunagappally', time: '2026 — Present' },
  { role: 'Web Lead', group: 'TinkerHub · CEK Karunagappally', time: '2025 — 2026' },
  { role: 'Creative Lead', group: 'MuLearn.KNP', time: '2026 — Present' },
];

export default function Experience() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="experience" className="section-block experience-section">
      <div className="page-container">
        <div className="section-intro section-intro--tight">
          <div><p className="section-kicker">03 / THE JOURNEY</p><h2 className="section-title">Learning by<br /><em>building with people.</em></h2></div>
          <p className="section-intro-copy">Internships, team projects and technical communities have given me a practical view of how software gets built, reviewed and shipped.</p>
        </div>
        <div className="experience-layout">
          <div className="experience-list">
            {roles.map((item, index) => (
              <motion.article key={item.company} className="experience-row" initial={reduceMotion ? false : { opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .32, delay: reduceMotion ? 0 : index * .04 }}>
                <div className="experience-period"><span>{item.period}</span><small>{item.type}</small></div>
                <div className="experience-detail"><div className="experience-heading"><h3>{item.title}</h3><BriefcaseBusiness size={16} /></div><strong>{item.company}</strong><p>{item.description}</p></div>
              </motion.article>
            ))}
          </div>
          <aside className="community-panel">
            <div className="community-heading"><Users size={18} /><span>COMMUNITY & LEADERSHIP</span></div>
            <p>Good engineering gets better when it’s shared.</p>
            {communities.map((item) => <div className="community-row" key={item.group}><div><strong>{item.role}</strong><span>{item.group}</span></div><small>{item.time}</small></div>)}
            <a href="https://www.linkedin.com/in/souravalchemist" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={14} /></a>
          </aside>
        </div>
      </div>
    </section>
  );
}
