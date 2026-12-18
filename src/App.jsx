import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import IntroLoader from './components/IntroLoader';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import GraphicDesign from './components/sections/GraphicDesign';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';

function App() {
  const prefersReducedMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !window.sessionStorage.getItem('alchemist-portfolio-intro-seen');
    } catch {
      return false;
    }
  });

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem('alchemist-portfolio-intro-seen', 'true');
    } catch {
      // The intro can still be dismissed when session storage is unavailable.
    }
    setShowIntro(false);
  }, []);

  useEffect(() => {
    if (!showIntro) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(finishIntro, prefersReducedMotion ? 80 : 1150);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [showIntro, prefersReducedMotion, finishIntro]);

  return (
    <div className="min-h-screen relative">
      <div className="noise-overlay" />
      <AnimatePresence>{showIntro && <IntroLoader key="portfolio-intro" onSkip={finishIntro} reduceMotion={Boolean(prefersReducedMotion)} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <GraphicDesign />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
