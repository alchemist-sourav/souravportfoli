import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X, Terminal } from 'lucide-react';

const navLinks = [
  { name: 'Work', href: '#projects' }, { name: 'Design', href: '#design' },
  { name: 'About', href: '#about' }, { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' }, { name: 'Contact', href: '#contact' },
];
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll(); window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return (
    <motion.header initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [0.22, 1, .36, 1] }} className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6 md:pt-5">
      <nav aria-label="Main navigation" className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 md:px-6 ${isScrolled ? 'border-cyan-400/20 bg-[#080b18]/95 shadow-xl shadow-black/30 backdrop-blur-2xl' : 'border-cyan-300/15 bg-[#080b18]/75 backdrop-blur-xl'}`}>
        <a href="#home" onClick={closeMenu} className="flex items-center gap-3" aria-label="Sourav home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/35 bg-cyan-300/10 text-cyan-300"><Terminal size={17} /></span>
          <span className="font-mono text-sm font-semibold tracking-tight text-white">SOURAV<span className="text-fuchsia-400">_</span></span>
        </a>
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => <a key={link.name} href={link.href} className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400 transition-colors hover:text-cyan-300">{link.name}</a>)}
        </div>
        <a href="#contact" className="hidden items-center gap-2 rounded-lg border border-cyan-300/35 bg-cyan-300/10 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-200 transition-all hover:bg-cyan-300 hover:text-slate-950 md:inline-flex">Initialize contact <ArrowUpRight size={14} /></a>
        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-300/20 text-cyan-200 lg:hidden" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && <motion.div id="mobile-navigation" initial={{ opacity: 0, y: -8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }} className="mx-auto mt-2 max-w-6xl rounded-xl border border-cyan-300/20 bg-[#080b18]/98 p-3 shadow-2xl backdrop-blur-2xl lg:hidden">
          {navLinks.map((link) => <a key={link.name} href={link.href} onClick={closeMenu} className="block rounded-lg px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors hover:bg-cyan-300/10 hover:text-cyan-200">{link.name}</a>)}
        </motion.div>}
      </AnimatePresence>
    </motion.header>
  );
};
export default Navbar;
