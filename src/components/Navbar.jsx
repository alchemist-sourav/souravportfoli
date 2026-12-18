import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a href="#home" className="brand" onClick={close} aria-label="Alchemist Studio home">
          <span className="brand-mark">A<span>.</span></span>
          <span className="brand-copy"><strong>ALCHEMIST</strong><small>ENGINEERING NOTES</small></span>
        </a>
        <div className="nav-links">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
        <button className="mobile-menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="mobile-nav" id="mobile-nav">
          {links.map((link) => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
          <a href="#contact" onClick={close}>Contact <ArrowUpRight size={14} /></a>
        </div>
      )}
    </header>
  );
}
