import React, { useEffect, useRef } from 'react';
import { HeroTypography } from './HeroTypography';
import { HeroCurves } from './HeroCurves';
import { HeroIntroText } from './HeroIntroText';
import { HeroScrollIndicator } from './HeroScrollIndicator';
import { initHeroAnimation } from '../../animations/heroAnimations';

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const typographyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const primaryPathRef = useRef<SVGPathElement>(null);
  const secondaryPathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGCircleElement>(null);
  const haloRef = useRef<SVGCircleElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const svgContainerRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const cleanup = initHeroAnimation({
      heroContainer: containerRef.current,
      typographyContainer: typographyRef.current,
      typographyText: textRef.current,
      primaryPath: primaryPathRef.current,
      secondaryPath: secondaryPathRef.current,
      marker: markerRef.current,
      halo: haloRef.current,
      introText: introRef.current,
      scrollIndicator: indicatorRef.current,
      svgContainer: svgContainerRef.current,
    });

    return () => {
      cleanup();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[100svh] bg-[#eaeae3] overflow-hidden flex items-center justify-center select-none"
    >
      {/* Background layer */}
      <div className="absolute inset-0 bg-[#eaeae3] pointer-events-none" />

      {/* SVG Artwork layer */}
      <HeroCurves
        primaryPathRef={primaryPathRef}
        secondaryPathRef={secondaryPathRef}
        markerRef={markerRef}
        haloRef={haloRef}
        containerRef={svgContainerRef}
      />

      {/* Main Colossal Typography */}
      <div className="w-full px-4 sm:px-8 max-w-[100vw] flex items-center justify-center overflow-visible">
        <HeroTypography
          typographyRef={typographyRef}
          textRef={textRef}
        />
      </div>

      {/* Editorial Bottom-Left Information Block */}
      <HeroIntroText introRef={introRef} />

      {/* Editorial Bottom-Right Scroll Indicator */}
      <HeroScrollIndicator indicatorRef={indicatorRef} />
    </section>
  );
};

