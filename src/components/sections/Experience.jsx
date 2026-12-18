import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users } from 'lucide-react';

const experiences = [
  { type: 'Internship', icon: Briefcase, title: 'Full Stack Developer Intern', company: 'BYAMN (Byamn LMS)', period: 'Jul 2026 — Aug 2026', description: 'Built a paginated, searchable admin REST API in a Next.js, TypeScript and MongoDB learning platform. Worked on admin-only authorization, feature branches, pull requests and code review.' },
  { type: 'Internship', icon: Briefcase, title: 'Data Science Intern', company: 'Zetheta Algorithms', period: 'May 2026 — Jul 2026', description: 'Built analytics applications for AI-powered infrastructure and supply-chain use cases using FastAPI, scikit-learn and XGBoost, with React dashboards.' },
  { type: 'Internship', icon: Briefcase, title: 'Web Developer', company: 'Future Interns', period: 'May 2026 — Jun 2026', description: 'Developed full-stack web applications with React, Node.js and REST APIs.' },
  { type: 'Leadership', icon: Users, title: 'Tech Lead', company: 'CFRA · CEK Karunagappally', period: 'Jul 2026 — Present', description: 'Technical leadership role supporting student engineering initiatives.' },
  { type: 'Community', icon: Users, title: 'Web Lead', company: 'TinkerHub CEK Karunagappally', period: 'Jul 2025 — May 2026', description: 'Maintained web interfaces for a 100+ member student tech community and collaborated on technical events.' },
  { type: 'Community', icon: Users, title: 'Creative Lead', company: 'MuLearn.KNP', period: 'Jan 2026 — Present', description: 'Contributed creative direction and communication for a student technology community.' },
];

const credentials = ['BCG · Data Science Simulation', 'Deloitte · Data Analytics Simulation', 'Skyscanner · Front-End Engineering', 'Gridlock Hackathon 2.0'];

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .35 }} className="mb-9">
          <p className="eyebrow">04 / Experience</p><h2 className="section-heading">Work & community<span className="text-cyan-300">.</span></h2><p className="muted-copy mt-3 max-w-2xl text-sm leading-6">Engineering internships and community roles that have shaped my approach to building products.</p>
        </motion.div>
        <div className="space-y-2.5">
          {experiences.map((item, index) => { const Icon = item.icon; return <motion.article key={item.title + item.company} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .28, delay: index * .025 }} className="glass-card grid gap-3 p-4 sm:grid-cols-[170px_1fr] sm:gap-6 sm:p-5">
            <div><p className="font-mono text-[10px] text-cyan-200">{item.period}</p><p className="mt-1 text-xs font-medium text-slate-400">{item.company}</p></div>
            <div className="flex items-start gap-3"><span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 text-slate-400"><Icon size={14} /></span><div><h3 className="text-sm font-semibold text-slate-100">{item.title}</h3><p className="mt-1.5 text-[13px] leading-6 text-slate-400">{item.description}</p></div></div>
          </motion.article>; })}
        </div>
        <div className="mt-5 rounded-xl border border-white/[.08] bg-white/[.02] p-4"><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">Certifications & milestones</p><div className="mt-3 flex flex-wrap gap-2">{credentials.map((item) => <span key={item} className="rounded-md border border-white/[.08] px-2.5 py-1.5 text-[10px] text-slate-400">{item}</span>)}</div></div>
      </div>
    </section>
  );
}
