import React from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Contact() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="contact" className="contact-section">
      <div className="page-container">
        <motion.div className="contact-panel" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .42 }}>
          <div className="contact-left">
            <p className="section-kicker section-kicker--light">05 / START A CONVERSATION</p>
            <h2>Have a problem<br />worth <em>solving?</em></h2>
            <p>I’m open to AI engineering opportunities, thoughtful collaborations and conversations about building useful technology.</p>
            <a className="contact-email" href="mailto:souravs51380@gmail.com">souravs51380@gmail.com <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-right">
            <span className="contact-asterisk">✳</span>
            <div className="contact-links">
              <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
              <a href="https://www.linkedin.com/in/souravalchemist" target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
              <a href="mailto:souravs51380@gmail.com"><Mail size={17} /> Email <ArrowUpRight size={14} /></a>
            </div>
            <span className="contact-location">KERALA, INDIA · OPEN TO REMOTE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
