import React from 'react';
import { Menu, X, ArrowUpRight, Home, Layers, Cpu, Boxes, Workflow, ShieldCheck, HelpCircle, Send } from 'lucide-react';
import { MagnificationDock, type DockItemData } from './Navigation/MagnificationDock';

interface HeaderProps {
  isMenuOpen: boolean;
  onOpenMenu: () => void;
  currentSection?: { num: string; label: string };
}

export const Header: React.FC<HeaderProps> = ({ isMenuOpen, onOpenMenu, currentSection }) => {
  const scrollTo = (hash: string) => {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeLabel = currentSection?.label?.toUpperCase() ?? 'HOME';

  const dockItems: DockItemData[] = [
    {
      id: 'nav-home',
      icon: <Home className="w-5 h-5 stroke-[2]" />,
      label: 'Home',
      onClick: () => scrollTo('#hero'),
      isActive: activeLabel === 'HOME' || activeLabel === 'HERO',
    },
    {
      id: 'nav-about',
      icon: <Layers className="w-5 h-5 stroke-[2]" />,
      label: 'About',
      onClick: () => scrollTo('#about'),
      isActive: activeLabel === 'ABOUT' || activeLabel === 'WHO WE ARE',
    },
    {
      id: 'nav-services',
      icon: <Cpu className="w-5 h-5 stroke-[2]" />,
      label: 'Services',
      onClick: () => scrollTo('#services'),
      isActive: activeLabel === 'SERVICES' || activeLabel === 'WHAT WE DO',
    },
    {
      id: 'nav-solutions',
      icon: <Boxes className="w-5 h-5 stroke-[2]" />,
      label: 'Solutions',
      onClick: () => scrollTo('#solutions'),
      isActive: activeLabel === 'SOLUTIONS' || activeLabel === 'WHAT WE BUILD',
    },
    {
      id: 'nav-process',
      icon: <Workflow className="w-5 h-5 stroke-[2]" />,
      label: 'Process',
      onClick: () => scrollTo('#process'),
      isActive: activeLabel === 'PROCESS' || activeLabel === 'OUR PROCESS',
    },
    {
      id: 'nav-why',
      icon: <ShieldCheck className="w-5 h-5 stroke-[2]" />,
      label: 'Why auxra',
      onClick: () => scrollTo('#why'),
      isActive: activeLabel === 'WHY auxra'.toUpperCase() || activeLabel === 'THE auxra APPROACH'.toUpperCase(),
    },
    {
      id: 'nav-faq',
      icon: <HelpCircle className="w-5 h-5 stroke-[2]" />,
      label: 'FAQ',
      onClick: () => scrollTo('#faq'),
      isActive: activeLabel === 'FAQ' || activeLabel === 'GOT QUESTIONS?',
    },
    {
      id: 'nav-contact',
      icon: <Send className="w-5 h-5 stroke-[2]" />,
      label: "Let's Talk",
      onClick: () => scrollTo('#contact'),
      isActive: activeLabel === 'CONTACT',
      className: '!bg-acid hover:!bg-white !text-ink',
    },
  ];

  return (
    <header className="fixed top-4 inset-x-4 sm:inset-x-8 md:inset-x-12 z-50 pointer-events-auto">
      <div className="max-w-7xl mx-auto bg-[#F8F4E8]/95 backdrop-blur-md border-2 border-ink rounded-xl shadow-brutal-sm px-5 py-2.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="font-display font-black text-2xl sm:text-3xl text-ink tracking-tight lowercase glitch-hover flex items-center gap-2 group shrink-0"
        >
          <span className="lowercase">auxra</span>
          <span className="w-2.5 h-2.5 bg-[#2627c0] border border-ink inline-block transform rotate-12 group-hover:rotate-45 transition-transform" />
        </a>

        {/* Desktop Dock Navigation — centered */}
        <div className="hidden lg:flex flex-1 items-center justify-center overflow-visible">
          <MagnificationDock
            items={dockItems}
            panelHeight={50}
            baseItemSize={40}
            magnification={58}
            distance={140}
            spring={{ mass: 0.18, stiffness: 170, damping: 24 }}
            className="!bg-transparent !border-0 !shadow-none !backdrop-blur-none !px-0 gap-2"
          />
        </div>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 bg-acid text-ink font-display font-black text-sm tracking-wider px-4 py-2 border-2 border-ink rounded-lg shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            <span>LET'S TALK</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>

          <button
            onClick={onOpenMenu}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-2 bg-[#EFE9D9] border-2 border-ink rounded-lg shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-ink focus:outline-none"
          >
            {isMenuOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
          </button>
        </div>
      </div>
    </header>
  );
};
