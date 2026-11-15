import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Optimize ScrollTrigger performance
ScrollTrigger.config({
  limitCallbacks: true,
  autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize',
});

export function initScrollAnimations(
  onSectionChange: (section: { num: string; label: string }) => void
) {
  const sections = [
    { id: 'hero',         num: '01', label: 'HOME' },
    { id: 'about',        num: '02', label: 'ABOUT' },
    { id: 'services',     num: '03', label: 'SERVICES' },
    { id: 'solutions',    num: '04', label: 'SOLUTIONS' },
    { id: 'process',      num: '05', label: 'PROCESS' },
    { id: 'why',          num: '06', label: 'WHY auxra' },
    { id: 'industries',   num: '07', label: 'INDUSTRIES' },
    { id: 'faq',          num: '08', label: 'FAQ' },
    { id: 'contact',      num: '09', label: 'CONTACT' },
  ];

  const cleanups: (() => void)[] = [];

  // Navigation rail tracker for sections
  sections.forEach((sec) => {
    const el = document.getElementById(sec.id);
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => onSectionChange({ num: sec.num, label: sec.label }),
      onEnterBack: () => onSectionChange({ num: sec.num, label: sec.label }),
    });
    cleanups.push(() => st.kill());
  });

  return () => cleanups.forEach((c) => c());
}
