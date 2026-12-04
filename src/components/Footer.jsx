import React from 'react';
import { ArrowUpRight } from 'lucide-react';
const Footer = () => (
  <footer className="border-t border-slate-200/80 bg-white/75 px-6 py-8 md:px-10">
    <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div><a href="#home" className="text-sm font-semibold tracking-wide text-slate-950">Sourav<span className="text-violet-600">.</span></a><p className="mt-1 text-xs text-slate-500">© {new Date().getFullYear()} · Built with curiosity and care.</p></div>
      <div className="flex flex-wrap gap-6">
        <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-violet-700">GitHub <ArrowUpRight size={12} /></a>
        <a href="https://www.linkedin.com/in/souravalchemist" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-violet-700">LinkedIn <ArrowUpRight size={12} /></a>
        <a href="https://bitsb.ee/sourav.s" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-violet-700">Bitsbee <ArrowUpRight size={12} /></a>
        <a href="mailto:souravs51380@gmail.com" className="inline-flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-violet-700">Email <ArrowUpRight size={12} /></a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-violet-700">Résumé <ArrowUpRight size={12} /></a>
      </div>
    </div>
  </footer>
);
export default Footer;
