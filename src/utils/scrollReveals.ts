/**
 * Scroll Reveal Animation Engine for auxra
 * Uses IntersectionObserver for buttery smooth 60fps reveals
 * with zero layout recalculation and full GPU acceleration.
 */

export function initScrollReveals(): () => void {
  if (typeof window === 'undefined') return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const selector = '.reveal-init, .reveal-card';

  if (prefersReduced || !('IntersectionObserver' in window)) {
    document.querySelectorAll(selector).forEach((el) => {
      el.classList.add('is-revealed');
    });
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  const observeElements = () => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        observer.observe(el);
      }
    });
  };

  let rafId: number | null = null;
  const debouncedObserve = () => {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      observeElements();
      rafId = null;
    });
  };

  // Initial observe
  observeElements();

  // Watch for dynamic DOM changes (e.g. tab switches, filters)
  const mutationObserver = new MutationObserver(() => {
    debouncedObserve();
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
  });

  return () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    observer.disconnect();
    mutationObserver.disconnect();
  };
}
