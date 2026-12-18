import React from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const nodes = [
  { id: '01', title: 'Understand', sub: 'Problem & context', className: 'node-one' },
  { id: '02', title: 'Engineer', sub: 'Models & systems', className: 'node-two' },
  { id: '03', title: 'Deliver', sub: 'Useful software', className: 'node-three' },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="page-container hero-layout">
        <div className="hero-copy">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="eyebrow"><span className="eyebrow-dot" /> AI ENGINEERING · PRODUCT BUILDING · KERALA, INDIA</motion.div>
          <motion.p initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .08 }} className="hero-index">SOURAV S. <span>/</span> AI & DATA SCIENCE ENGINEER</motion.p>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .08, ease: [0.22, 1, .36, 1] }} className="hero-title">
            I turn complex ideas into <em>useful software.</em>
          </motion.h1>
          <motion.p initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .2 }} className="hero-description">
            I build AI-powered applications, agentic workflows and full-stack products — connecting thoughtful engineering with problems that matter.
          </motion.p>
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28 }} className="hero-actions">
            <a className="button-primary" href="#work">Explore selected work <ArrowUpRight size={16} /></a>
            <a className="button-text" href="#contact">Get in touch <ArrowDownRight size={15} /></a>
          </motion.div>
          <div className="hero-socials">
            <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={16} /></a>
            <a href="https://www.linkedin.com/in/souravalchemist" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            <a href="mailto:souravs51380@gmail.com" aria-label="Email"><Mail size={16} /></a>
            <span>OPEN TO AI / SOFTWARE OPPORTUNITIES</span>
          </div>
        </div>

        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .7, delay: .16 }} className="hero-visual" aria-label="Illustration of an engineering workflow">
          <div className="visual-topline"><span>FIELDNOTE / 001</span><span>HOW I BUILD</span></div>
          <div className="visual-heading">From a messy problem<br />to a <em>working system.</em></div>
          <div className="system-map">
            <svg className="system-connectors" viewBox="0 0 520 250" preserveAspectRatio="none" aria-hidden="true">
              <path d="M106 54 C170 54 165 124 226 124 S286 54 348 54 S410 124 464 124" />
              <path d="M106 196 C170 196 165 124 226 124 S286 196 348 196 S410 124 464 124" />
              <path className="connector-dash" d="M106 54 C170 54 165 124 226 124 S286 54 348 54 S410 124 464 124" />
            </svg>
            {nodes.map((node, index) => (
              <motion.div key={node.id} className={`system-node ${node.className}`} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : .38 + index * .12, duration: .45 }}>
                <span>{node.id}</span><strong>{node.title}</strong><small>{node.sub}</small>
              </motion.div>
            ))}
            <div className="system-core"><span>AI</span><small>BUILD LOOP</small></div>
            <div className="system-orbit orbit-a" />
            <div className="system-orbit orbit-b" />
          </div>
          <div className="visual-footer"><span>RAG / LLMs / AGENTS / APIS</span><span className="visual-signal"><i /> SYSTEMS THINKING, ALWAYS</span></div>
          <div className="visual-sticker">IDEAS<br /><b>INTO</b><br />IMPACT.</div>
        </motion.div>
      </div>

      <div className="page-container proof-strip">
        <div className="proof-intro">A few signals<br />from the work.</div>
        <div className="proof-item"><strong>384</strong><span>backend tests passed<br />AI Chief of Staff</span></div>
        <div className="proof-item"><strong>133</strong><span>backend tests passed<br />OpportunityHunter AI</span></div>
        <div className="proof-item"><strong>03</strong><span>engineering & data<br />internships</span></div>
        <div className="proof-note">Built through real projects,<br />teamwork and iteration.</div>
      </div>
    </section>
  );
}
