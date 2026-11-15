import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { CustomCursor } from './components/CustomCursor';
import { Marquee } from './components/Marquee';
import { HeroNeoBrutalist } from './components/Hero/HeroNeoBrutalist';
import { Introduction } from './components/Sections/Introduction';
import { About } from './components/Sections/About';
import { Services } from './components/Sections/Services';
import { Solutions } from './components/Sections/Solutions';
import { Process } from './components/Sections/Process';
import { WhyAuxra } from './components/Sections/WhyAuxra';
import { Industries } from './components/Sections/Industries';
import { HorizontalCapabilities } from './components/Sections/HorizontalCapabilities';
import { FAQ } from './components/Sections/FAQ';
import { Contact } from './components/Sections/Contact';
import { FinalCTA } from './components/Sections/FinalCTA';
import { Footer } from './components/Sections/Footer';

import { initScrollAnimations } from './animations/scrollAnimations';
import { initSmoothScroll } from './utils/smoothScroll';
import { initScrollReveals } from './utils/scrollReveals';

export const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState({
    num: '01',
    label: 'HOME',
  });

  useEffect(() => {
    const cleanupScroll = initScrollAnimations((section) => {
      setCurrentSection((prev) => {
        if (prev.num === section.num && prev.label === section.label) return prev;
        return section;
      });
    });

    const cleanupSmooth = initSmoothScroll();
    const cleanupReveals = initScrollReveals();

    return () => {
      cleanupScroll();
      cleanupSmooth();
      cleanupReveals();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-paper text-ink overflow-x-hidden selection:bg-acid selection:text-ink noise-overlay">
      {/* Custom Desktop Difference Cursor */}
      <CustomCursor />

      {/* Sticky Neo-Brutalist Header */}
      <Header
        isMenuOpen={isMenuOpen}
        onOpenMenu={() => setIsMenuOpen((prev) => !prev)}
        currentSection={currentSection}
      />

      {/* Mobile Menu Overlay */}
      <Navigation
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      {/* Main Website Flow */}
      <main className="relative z-10">
        {/* 01. Hero Section */}
        <HeroNeoBrutalist />

        {/* Global Highlight Marquee */}
        <Marquee />

        {/* 02. Introduction (Cinematic Stage + Bento Intro) */}
        <Introduction />

        {/* 03. About auxra */}
        <About />

        {/* 04. Services (Cinematic Stage + 9 Services in 2 Divisions) */}
        <Services />

        {/* 05. Digital Solutions (Cinematic Stage + 2 Flagship Solution Panels) */}
        <Solutions />

        {/* 06. How We Work / Process (Cinematic Stage + 5 Steps) */}
        <Process />

        {/* 07. The auxra Approach / Why auxra (Cinematic Stage + 6 Bento Cards) */}
        <WhyAuxra />

        {/* 08. Industries We Serve */}
        <Industries />

        {/* 09. Horizontal Scrolling Capabilities */}
        <HorizontalCapabilities />

        {/* 10. FAQ Accordion (12 Questions & Answers) */}
        <FAQ />

        {/* 11. Contact Section (Split Layout with Functional Form) */}
        <Contact />

        {/* 12. Final CTA */}
        <FinalCTA />
      </main>

      {/* 13. Neo-Brutalist Ink Footer */}
      <Footer />
    </div>
  );
};

export default App;
