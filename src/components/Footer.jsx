import React from 'react';
import { ArrowUpRight, Terminal } from 'lucide-react';
const Footer = () => (
  <footer className="border-t border-cyan-300/15 bg-[#070812]/90 px-6 py-8 md:px-10">
    <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div><a href="#home" className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-wide text-white"><Terminal size={16} className="text-cyan-300" /> SOURAV<span className="text-fuchsia-400">_</span></a><p className="mt-2 text-xs text-slate-500">© {new Date().getFullYear()} · Built with curiosity and a little caffeine.</p></div>
      <div className="flex flex-wrap gap-6">
        <a href="https://github.com/alchemist-sourav" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 transition-colors hover:text-cyan-300">GitHub <ArrowUpRight size={12} /></a>
        <a href="https://www.linkedin.com/in/souravalchemist" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 transition-colors hover:text-cyan-300">LinkedIn <ArrowUpRight size={12} /></a>
        <a href="https://bitsb.ee/sourav.s" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 transition-colors hover:text-cyan-300">Bitsbee <ArrowUpRight size={12} /></a>
        <a href="mailto:souravs51380@gmail.com" className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 transition-colors hover:text-cyan-300">Email <ArrowUpRight size={12} /></a>
        <a href="mailto:souravs51380@gmail.com?subject=Resume%20request" className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 transition-colors hover:text-cyan-300">Résumé on request <ArrowUpRight size={12} /></a>
      </div>
    </div>
  </footer>
);
export default Footer;
