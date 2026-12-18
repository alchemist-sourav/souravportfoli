import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Lightbulb, Code2 } from 'lucide-react';

const principles = [
  { number: '01', icon: Compass, title: 'Start with the problem', copy: 'Understand the people, constraints and actual workflow before deciding what to build.' },
  { number: '02', icon: Lightbulb, title: 'Design the whole system', copy: 'Think through data, retrieval, APIs, interfaces, permissions and failure states together.' },
  { number: '03', icon: Code2, title: 'Ship, test, improve', copy: 'Turn ideas into usable software, validate the important paths and keep iterating.' },
];

export default function About() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="approach" className="section-block approach-section">
      <div className="page-container">
        <div className="approach-lead">
          <p className="section-kicker">02 / HOW I THINK</p>
          <h2 className="section-title">The interesting part is<br />what happens <em>under the hood.</em></h2>
          <div className="approach-copy">
            <p>I’m Sourav — an AI & Data Science engineering student from Kerala, India. I enjoy taking a vague idea, understanding the system behind it, and turning it into something people can actually use.</p>
            <p>My work spans RAG applications, agentic workflows, data-driven tools and full-stack products. I care about the details that make software useful: good architecture, clear interfaces, safe actions and reliable behavior.</p>
            <a href="https://www.linkedin.com/in/souravalchemist" target="_blank" rel="noopener noreferrer">A little more about my journey <span>↗</span></a>
          </div>
        </div>
        <div className="principles-grid">
          {principles.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.number} className="principle-card" initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .35, delay: reduceMotion ? 0 : index * .06 }}>
                <div className="principle-top"><span>{item.number}</span><Icon size={19} strokeWidth={1.5} /></div>
                <h3>{item.title}</h3><p>{item.copy}</p>
              </motion.article>
            );
          })}
        </div>
        <div className="education-line"><span>EDUCATION</span><strong>B.Tech · Artificial Intelligence & Data Science</strong><small>College of Engineering Karunagappally / 2023—2027</small></div>
      </div>
    </section>
  );
}
