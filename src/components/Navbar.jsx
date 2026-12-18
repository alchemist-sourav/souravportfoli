import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X, Terminal } from 'lucide-react';

const navLinks = [
  { name: 'Work', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Stack', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }} className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <nav aria-label="Main navigation" className={`mx-auto flex max-w-6xl items-center justify-between rounded-xl border px-4 py-2.5 transition-colors duration-200 md:px-5 ${isScrolled ? 'border-cyan-300/20 bg-[#080b16]/95 shadow-lg shadow-black/20 backdrop-blur-xl' : 'border-white/10 bg-[#080b16]/85 backdrop-blur-lg'}`}>
        <a href="#home" onClick={closeMenu} className="flex items-center gap-2.5" aria-label="Sourav home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-300/25 bg-cyan-300/[.06] text-cyan-200"><Terminal size={15} /></span>
          <span className="font-mono text-xs font-semibold tracking-tight text-white">SOURAV<span className="text-fuchsia-400">_</span></span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => <a key={link.name} href={link.href} className="text-[11px] font-medium text-slate-400 transition-colors hover:text-cyan-200">{link.name}</a>)}
        </div>
        <a href="#contact" className="hidden items-center gap-2 rounded-lg border border-cyan-300/25 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-wide text-cyan-200 transition-colors hover:bg-cyan-300/10 sm:inline-flex">Contact <ArrowUpRight size={13} /></a>
        <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 md:hidden" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && <motion.div id="mobile-navigation" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .16 }} className="mx-auto mt-2 max-w-6xl rounded-xl border border-white/10 bg-[#080b16]/98 p-2 shadow-xl backdrop-blur-xl md:hidden">
          {navLinks.map((link) => <a key={link.name} href={link.href} onClick={closeMenu} className="block rounded-lg px-4 py-3 text-sm text-slate-300 transition-colors hover:bg-cyan-300/[.06] hover:text-cyan-200">{link.name}</a>)}
        </motion.div>}
      </AnimatePresence>
    </motion.header>
  );
}
