import React from 'react';

interface HeroIntroTextProps {
  introRef: React.RefObject<HTMLDivElement>;
}

export const HeroIntroText: React.FC<HeroIntroTextProps> = ({ introRef }) => {
  return (
    <div
      ref={introRef}
      className="absolute bottom-16 sm:bottom-12 left-6 sm:left-14 md:left-20 z-20 max-w-[280px] sm:max-w-md select-none pointer-events-none"
    >
      <div className="font-meta text-[9px] sm:text-[11px] tracking-[0.22em] text-[#121212]/60 font-semibold mb-2">
        DIGITAL STUDIO · STRATEGY · TECHNOLOGY
      </div>
      <p className="font-body text-xs sm:text-sm text-[#121212]/80 leading-relaxed font-normal">
        We create thoughtful digital experiences and intelligent systems that help businesses grow, connect and move forward.
      </p>
    </div>
  );
};
