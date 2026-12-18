import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <a href="#home" className="footer-brand">ALCHEMIST<span> / </span>STUDIO</a>
        <span>© {new Date().getFullYear()} SOURAV S. · BUILT WITH INTENT.</span>
        <a href="#home">Back to top <ArrowUpRight size={13} /></a>
      </div>
    </footer>
  );
}
