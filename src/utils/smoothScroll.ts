import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export function initSmoothScroll(): () => void {
  // Respect user preference for reduced motion
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Smooth Anchor Navigation Interceptor with header offset
  const handleAnchorClick = (e: MouseEvent) => {
    const target = (e.target as HTMLElement).closest('a');
    if (!target) return;

    const href = target.getAttribute('href');
    if (!href || !href.startsWith('#') || href === '#') return;

    const targetEl = document.querySelector(href);
    if (!targetEl) return;

    e.preventDefault();

    // Calculate position with fixed header offset (80px)
    const headerOffset = 80;
    const targetYPos = Math.max(
      0,
      targetEl.getBoundingClientRect().top + window.scrollY - headerOffset
    );

    window.scrollTo({
      top: targetYPos,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  document.addEventListener('click', handleAnchorClick);

  return () => {
    document.removeEventListener('click', handleAnchorClick);
  };
}
