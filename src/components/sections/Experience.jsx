import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, Palette } from 'lucide-react';

const experiences = [
  { type: 'Internship', icon: Briefcase, title: 'Full Stack Developer Intern', company: 'BYAMN (Byamn LMS)', period: 'Jul 2026 — Aug 2026', description: 'Developed and merged a paginated, searchable admin REST API in a Next.js, TypeScript and MongoDB learning-management system. Worked with admin-only authorization, feature branches, pull requests and code review.' },
  { type: 'Internship', icon: Briefcase, title: 'Data Science Intern', company: 'Zetheta Algorithms Private Limited', period: 'May 2026 — Jul 2026', description: 'Built data-driven analytics applications for AI-powered infrastructure and supply-chain use cases using FastAPI, scikit-learn and XGBoost, with React dashboards for visualization.' },
  { type: 'Internship', icon: Briefcase, title: 'Data Science Intern', company: 'The Skybrisk', period: 'May 2026 — Jul 2026', description: 'Data science internship listed in the LinkedIn profile.' },
  { type: 'Internship', icon: Briefcase, title: 'Web Developer', company: 'Future Interns', period: 'May 2026 — Jun 2026', description: 'Developed full-stack web applications with React.js, Node.js and REST APIs, integrating frontend interfaces with backend services.', certificate: '/certificates/sourav_internship_certificate.pdf' },
  { type: 'Leadership', icon: Users, title: 'Tech Lead', company: 'CFRA CEK Karunagappally', period: 'Jul 2026 — Present', description: 'Technical leadership role in the student community at College of Engineering Karunagappally.' },
  { type: 'Leadership', icon: Users, title: 'Creative Lead', company: 'MuLearn.KNP', period: 'Jan 2026 — Present', description: 'Creative leadership role supporting community initiatives and communication.' },
  { type: 'Community', icon: Users, title: 'Web Lead', company: 'TinkerHub CEK Karunagappally', period: 'Jul 2025 — May 2026', description: 'Maintained web interfaces for a 100+ member student tech community and collaborated on technical events.' },
  { type: 'Design', icon: Palette, title: 'Design Lead', company: 'FOSS Club CEKNPY', period: 'Jan 2026 — Jul 2026', description: 'Design leadership role supporting the student FOSS community.' },
  { type: 'Design', icon: Palette, title: 'Design Lead', company: 'IIC CEKNPY', period: 'Jul 2025 — Jul 2026', description: 'Design leadership role supporting institutional innovation and entrepreneurship activities.' },
  { type: 'Design', icon: Palette, title: 'Design Intern', company: 'IEEE Student Branch, CEK', period: 'Sep 2025 — Feb 2026', description: 'Design role supporting student-branch communications and activities.' },
  { type: 'Design', icon: Palette, title: 'Graphic Design Intern', company: 'InAmigos Foundation', period: 'Nov 2025', description: 'Short-term graphic design internship.' },
];

const credentials = ['BCG Data Science Job Simulation', 'Deloitte Australia Data Analytics Job Simulation', 'Skyscanner Front-End Software Engineering (Forage)', 'Gridlock Hackathon 2.0 — participant'];

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14"><p className="eyebrow">05 / The journey</p><h2 className="section-heading">Experience & community<span className="text-cyan-300">.</span></h2><p className="muted-copy mt-4 max-w-2xl leading-7">Practical engineering, data work, student leadership and design experience that continue to shape how I build.</p></motion.div>
        <div className="space-y-3">{experiences.map((exp, index) => { const Icon = exp.icon; return <motion.article key={exp.title + exp.company} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: Math.min(index * .035, .3) }} className="glass-card grid gap-4 p-6 md:grid-cols-[190px_1fr] md:gap-8 md:p-7"><div><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-cyan-300">{exp.period}</p><p className="mt-2 text-sm font-semibold text-slate-300">{exp.company}</p></div><div className="flex items-start gap-3"><span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[.035] text-slate-300"><Icon size={15} /></span><div><h3 className="text-base font-semibold text-slate-100">{exp.title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{exp.description}</p>{exp.certificate && <a href={exp.certificate} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:text-white">View certificate <span aria-hidden="true">↗</span></a>}<p className="mt-3 text-[10px] uppercase tracking-[.16em] text-slate-600">{exp.type}</p></div></div></motion.article>; })}</div>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card mt-8 p-6 md:p-8"><p className="text-xs font-semibold uppercase tracking-[.16em] text-cyan-300">Credentials & milestones</p><div className="mt-5 flex flex-wrap gap-2">{credentials.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[.035] px-4 py-2 text-xs text-slate-300">{item}</span>)}</div></motion.div>
      </div>
    </section>
  );
}
