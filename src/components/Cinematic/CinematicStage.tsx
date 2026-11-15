import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface CinematicStageProps {
  id?: string;
  sectionNum: string;
  sectionLabel: string;
  heading: React.ReactNode;
  subheading?: string;
  bgDark?: boolean;
  scrollDistance?: string; // e.g. '+=160%'
  accentColor?: string;
  backgroundContent?: React.ReactNode;
}

export const CinematicStage: React.FC<CinematicStageProps> = ({
  id,
  sectionNum,
  sectionLabel,
  heading,
  subheading,
  bgDark = false,
  scrollDistance = '+=100%',
  accentColor = '#2627c0',
  backgroundContent,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const textLayer = textLayerRef.current;
    const label = labelRef.current;
    const sub = subheadingRef.current;

    if (!stage || !textLayer) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set([textLayer, label, sub], { opacity: 1, scale: 1 });
      return;
    }

    // Phase 01: Initial distant text (opacity: 0, scale: 0.35, centered)
    gsap.set(textLayer, {
      opacity: 0,
      scale: 0.35,
      transformOrigin: '50% 50%',
      force3D: true,
    });

    if (sub) {
      gsap.set(sub, { opacity: 0, scale: 0.85, transformOrigin: '50% 50%' });
    }
    if (label) {
      gsap.set(label, { opacity: 0 });
    }

    // Pinned Viewport Stage with GSAP ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: scrollDistance,
        pin: true,
        anticipatePin: 1,
        scrub: 0.6,
        fastScrollEnd: true,
        invalidateOnRefresh: true,
      },
    });

    // Label emerges early
    if (label) {
      tl.to(label, { opacity: 1, duration: 0.15, ease: 'power1.out' }, 0);
    }

    // Phase 01 -> Phase 02: Approaching text (scale 0.35 -> 0.75, opacity 0 -> 1)
    tl.to(
      textLayer,
      {
        opacity: 1,
        scale: 0.75,
        ease: 'power2.out',
        duration: 0.25,
      },
      0
    );

    // Phase 03: Full visibility & readable focus hold (scale 0.75 -> 1.0, opacity 1)
    tl.to(
      textLayer,
      {
        opacity: 1,
        scale: 1.0,
        ease: 'none',
        duration: 0.3,
      },
      0.25
    );

    if (sub) {
      tl.to(
        sub,
        {
          opacity: 1,
          scale: 1.0,
          ease: 'power1.out',
          duration: 0.2,
        },
        0.3
      );
    }

    // Phase 04: Foreground expansion (scale 1.0 -> 1.4)
    tl.to(
      textLayer,
      {
        scale: 1.4,
        opacity: 0.95,
        ease: 'power1.in',
        duration: 0.25,
      },
      0.55
    );

    if (sub) {
      tl.to(
        sub,
        {
          opacity: 0,
          scale: 1.15,
          ease: 'power1.in',
          duration: 0.2,
        },
        0.55
      );
    }

    // Phase 05: Disappearance (scale 1.4 -> 1.85, opacity 1 -> 0)
    tl.to(
      textLayer,
      {
        scale: 1.85,
        opacity: 0,
        ease: 'power2.in',
        duration: 0.2,
      },
      0.8
    );

    if (label) {
      tl.to(
        label,
        {
          opacity: 0.2,
          duration: 0.2,
        },
        0.8
      );
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [scrollDistance]);

  return (
    <div
      id={id}
      ref={stageRef}
      className={`relative w-full h-[100vh] h-[100svh] overflow-hidden flex items-center justify-center select-none ${
        bgDark ? 'bg-ink text-paper' : 'bg-paper text-ink'
      }`}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
    >
      {/* 1. Stationary Background */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          bgDark ? 'bg-ink' : 'bg-paper'
        }`}
      >
        {backgroundContent}
      </div>

      {/* 2. Fixed Corner Section Sticker */}
      <div
        ref={labelRef}
        className="absolute top-20 sm:top-24 left-6 sm:left-12 md:left-20 z-10 flex items-center gap-3 pointer-events-none"
      >
        <span
          className="w-3 h-3 border-2 border-ink"
          style={{ backgroundColor: accentColor }}
        />
        <span
          className={`font-mono text-sm sm:text-base tracking-[0.2em] font-normal ${
            bgDark ? 'text-paper/70' : 'text-ink/70'
          }`}
        >
          {sectionNum} / {sectionLabel}
        </span>
      </div>

      {/* 3. 3D Perspective Foreground Animation Container */}
      <div
        className="relative z-20 w-full max-w-6xl mx-auto px-6 sm:px-12 md:px-20 text-center flex flex-col items-center justify-center pointer-events-none"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          ref={textLayerRef}
          className="will-change-transform flex flex-col items-center justify-center"
          style={{ transformOrigin: '50% 50%' }}
        >
          <div className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.98] tracking-tight text-center">
            {heading}
          </div>
          {subheading && (
            <p
              ref={subheadingRef}
              className={`font-body text-lg sm:text-xl md:text-2xl mt-6 sm:mt-8 max-w-2xl mx-auto font-semibold leading-[1.45] ${
                bgDark ? 'text-paper/90' : 'text-ink/90'
              }`}
            >
              {subheading}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
