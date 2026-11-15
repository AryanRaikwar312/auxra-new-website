import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { num: '01', label: 'HOME', href: '#hero' },
  { num: '02', label: 'ABOUT', href: '#about' },
  { num: '03', label: 'SERVICES', href: '#services' },
  { num: '04', label: 'SOLUTIONS', href: '#solutions' },
  { num: '05', label: 'PROCESS', href: '#process' },
  { num: '06', label: 'WHY AUXRA', href: '#why' },
  { num: '07', label: 'INDUSTRIES', href: '#industries' },
  { num: '08', label: 'FAQ', href: '#faq' },
  { num: '09', label: 'CONTACT', href: '#contact' },
];

export const Navigation: React.FC<NavigationProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#F8F4E8] text-ink p-6 sm:p-12 flex flex-col justify-between overflow-y-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen
        ? 'opacity-100 translate-y-0 pointer-events-auto'
        : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      aria-hidden={!isOpen}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b-2 border-ink pb-6">
        <span className="font-display font-black text-3xl tracking-tight lowercase">auxra</span>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 bg-acid border-2 border-ink rounded-lg shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
        >
          <X className="w-6 h-6 stroke-[2.5]" />
        </button>
      </div>

      {/* Nav Links */}
      <div className="py-8 space-y-4">
        {navLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleLinkClick(e, item.href)}
            className="flex items-center justify-between py-3 border-b border-ink/20 hover:border-ink hover:bg-[#EFE9D9] px-3 rounded transition-all group"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-sm text-ink/60 font-bold">{item.num}</span>
              <span className="font-display font-black text-3xl sm:text-4xl text-ink group-hover:text-ink tracking-tight">
                {item.label}
              </span>
            </div>
            <ArrowUpRight className="w-5 h-5 text-ink/40 group-hover:text-ink group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
          </a>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="pt-6 border-t-2 border-ink flex flex-col sm:flex-row gap-4 items-center justify-between">
        <p className="font-body font-semibold text-sm text-ink/70">
          DIGITAL GROWTH. INTELLIGENT AUTOMATION.
        </p>
        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, '#contact')}
          className="w-full sm:w-auto text-center px-6 py-3.5 bg-acid text-ink font-display font-black text-base border-2 border-ink rounded-lg shadow-brutal hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
        >
          START A PROJECT
        </a>
      </div>
    </div>
  );
};
