import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Work', href: '#projects' },
  { name: 'Design', href: '#design' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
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
      <nav aria-label="Main navigation" className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-3 transition-all duration-300 md:px-6 ${isScrolled ? 'border-black/10 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-2xl' : 'border-black/[.06] bg-white/75 backdrop-blur-xl'}`}>
        <a href="#home" onClick={closeMenu} className="flex items-center gap-3" aria-label="Sourav home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-sm font-bold text-white">S.</span>
          <span className="text-sm font-semibold tracking-tight text-slate-950">Sourav<span className="text-violet-600">.</span></span>
        </a>
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => <a key={link.name} href={link.href} className="text-[11px] font-semibold text-slate-600 transition-colors hover:text-violet-700">{link.name}</a>)}
        </div>
        <a href="#contact" className="hidden items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-violet-700 md:inline-flex">Let’s talk <ArrowUpRight size={14} /></a>
        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-900 lg:hidden" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && <motion.div id="mobile-navigation" initial={{ opacity: 0, y: -8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }} className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-2xl lg:hidden">
          {navLinks.map((link) => <a key={link.name} href={link.href} onClick={closeMenu} className="block rounded-xl px-4 py-3 text-sm text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-700">{link.name}</a>)}
        </motion.div>}
      </AnimatePresence>
    </motion.header>
  );
};
export default Navbar;
