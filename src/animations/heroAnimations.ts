import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface HeroAnimationRefs {
  heroContainer: HTMLElement | null;
  typographyContainer: HTMLElement | null;
  typographyText: HTMLElement | null;
  primaryPath: SVGPathElement | null;
  secondaryPath: SVGPathElement | null;
  marker: SVGCircleElement | null;
  halo: SVGCircleElement | null;
  introText: HTMLElement | null;
  scrollIndicator: HTMLElement | null;
  svgContainer: SVGSVGElement | null;
}

export function initHeroAnimation(refs: HeroAnimationRefs) {
  const {
    heroContainer,
    typographyContainer,
    typographyText,
    primaryPath,
    secondaryPath,
    marker,
    halo,
    introText,
    scrollIndicator,
    svgContainer
  } = refs;

  if (!heroContainer || !typographyContainer || !typographyText) {
    return () => {};
  }

  // Check for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return () => {};
  }

  // Create GSAP context for clean lifecycle & unmount handling
  const ctx = gsap.context(() => {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

    const targetScale = isMobile ? 2.2 : isTablet ? 2.8 : 3.6;
    const targetXPercent = isMobile ? -14 : isTablet ? -18 : -22;
    const targetYPercent = isMobile ? 2 : 4;

    // Master pinned timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroContainer,
        start: 'top top',
        end: '+=250%',
        pin: true,
        scrub: 1.1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      }
    });

    // 1. Initial Quick Fade of Supporting UI (first 20% of scroll)
    if (introText) {
      tl.to(introText, {
        opacity: 0,
        y: -15,
        duration: 0.2,
        ease: 'power1.out',
      }, 0);
    }

    if (scrollIndicator) {
      tl.to(scrollIndicator, {
        opacity: 0,
        y: 15,
        duration: 0.18,
        ease: 'power1.out',
      }, 0);
    }

    // 2. Main Typography Transformation (Starts early, continues through the pinned duration)
    // Scale & Translation to achieve oversized cropped architectural typography
    tl.to(typographyContainer, {
      scale: targetScale,
      xPercent: targetXPercent,
      yPercent: targetYPercent,
      duration: 1,
      ease: 'power2.inOut',
    }, 0);

    // Color transition: Black (#121212) -> Muted Charcoal -> Pale Grey (#dedcd4)
    tl.to(typographyText, {
      color: '#dedcd4',
      duration: 0.85,
      ease: 'power1.inOut',
    }, 0.05);

    // 3. Primary Blue Curve Transformation
    // Stretches smoothly across the composition, maintaining non-scaling stroke
    if (primaryPath) {
      tl.to(primaryPath, {
        attr: {
          d: isMobile
            ? 'M -10 760 C 250 760 550 700 850 630 C 1150 570 1450 540 1700 520'
            : 'M 20 735 C 450 745 950 670 1450 600 C 1750 560 1950 540 2050 525'
        },
        duration: 1,
        ease: 'power2.inOut',
      }, 0);
    }

    // 4. Secondary Light Blue Curve & Dot Marker Movement
    if (secondaryPath && marker && halo) {
      const targetMarkerX = isMobile ? 480 : 720;
      const targetMarkerY = isMobile ? 420 : 430;

      tl.to(secondaryPath, {
        attr: {
          d: isMobile
            ? `M 40 730 C 160 710 320 590 ${targetMarkerX} ${targetMarkerY}`
            : `M 20 735 C 220 680 480 570 ${targetMarkerX} ${targetMarkerY}`
        },
        opacity: 0.9,
        duration: 1,
        ease: 'power2.inOut',
      }, 0);

      tl.to([marker, halo], {
        attr: {
          cx: targetMarkerX,
          cy: targetMarkerY,
        },
        duration: 1,
        ease: 'power2.inOut',
      }, 0);
    }

    // 5. SVG container subtle translation to stay in visual harmony
    if (svgContainer) {
      tl.to(svgContainer, {
        yPercent: isMobile ? 2 : 3,
        duration: 1,
        ease: 'power2.inOut',
      }, 0);
    }

  }, heroContainer);

  return () => {
    ctx.revert();
  };
}
