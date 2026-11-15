/**
 * auxra Dock Menu
 * Seamlessly integrates the macOS-inspired MagnificationDock
 * into auxra's neo-brutalist interactive user interface.
 */

import React from 'react';
import {
  Home,
  Layers,
  Cpu,
  Boxes,
  Workflow,
  ShieldCheck,
  HelpCircle,
  Send,
} from 'lucide-react';
import { MagnificationDock, type DockItemData } from './MagnificationDock';

interface AuxraDockMenuProps {
  currentSection?: {
    num: string;
    label: string;
  };
}

export const AuxraDockMenu: React.FC<AuxraDockMenuProps> = ({ currentSection }) => {
  const scrollTo = (hash: string) => {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeLabel = currentSection?.label?.toUpperCase() ?? 'HOME';

  const dockItems: DockItemData[] = [
    {
      id: 'nav-home',
      icon: <Home className="w-5 h-5 stroke-[2.2]" />,
      label: 'Home',
      onClick: () => scrollTo('#hero'),
      isActive: activeLabel === 'HOME' || activeLabel === 'HERO',
    },
    {
      id: 'nav-about',
      icon: <Layers className="w-5 h-5 stroke-[2.2]" />,
      label: 'About',
      onClick: () => scrollTo('#about'),
      isActive: activeLabel === 'ABOUT' || activeLabel === 'WHO WE ARE',
    },
    {
      id: 'nav-services',
      icon: <Cpu className="w-5 h-5 stroke-[2.2]" />,
      label: 'Services',
      onClick: () => scrollTo('#services'),
      isActive: activeLabel === 'SERVICES' || activeLabel === 'WHAT WE DO',
    },
    {
      id: 'nav-solutions',
      icon: <Boxes className="w-5 h-5 stroke-[2.2]" />,
      label: 'Solutions',
      onClick: () => scrollTo('#solutions'),
      isActive: activeLabel === 'SOLUTIONS' || activeLabel === 'WHAT WE BUILD',
    },
    {
      id: 'nav-process',
      icon: <Workflow className="w-5 h-5 stroke-[2.2]" />,
      label: 'Process',
      onClick: () => scrollTo('#process'),
      isActive: activeLabel === 'PROCESS' || activeLabel === 'OUR PROCESS',
    },
    {
      id: 'nav-why',
      icon: <ShieldCheck className="w-5 h-5 stroke-[2.2]" />,
      label: 'Why auxra',
      onClick: () => scrollTo('#why'),
      isActive: activeLabel === 'WHY auxra' || activeLabel === 'THE auxra APPROACH',
    },
    {
      id: 'nav-faq',
      icon: <HelpCircle className="w-5 h-5 stroke-[2.2]" />,
      label: 'FAQ',
      onClick: () => scrollTo('#faq'),
      isActive: activeLabel === 'FAQ' || activeLabel === 'GOT QUESTIONS?',
    },
    {
      id: 'nav-contact',
      icon: <Send className="w-5 h-5 stroke-[2.2]" />,
      label: "Let's Talk",
      onClick: () => scrollTo('#contact'),
      isActive: activeLabel === 'CONTACT',
      className: '!bg-acid hover:!bg-white !text-ink',
    },
  ];

  return (
    <aside
      aria-label="Quick Navigation Dock"
      className="fixed bottom-5 sm:bottom-6 inset-x-0 z-40 flex justify-center pointer-events-none select-none"
    >
      <div className="pointer-events-auto transform transition-transform hover:-translate-y-1">
        <MagnificationDock
          items={dockItems}
          panelHeight={58}
          baseItemSize={44}
          magnification={66}
          distance={160}
          dockHeight={140}
        />
      </div>
    </aside>
  );
};

export default AuxraDockMenu;
