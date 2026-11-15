import React from 'react';

interface HeroScrollIndicatorProps {
  indicatorRef: React.RefObject<HTMLDivElement>;
}

export const HeroScrollIndicator: React.FC<HeroScrollIndicatorProps> = ({ indicatorRef }) => {
  return (
    <div
      ref={indicatorRef}
      className="absolute bottom-6 sm:bottom-12 right-6 sm:right-16 z-20 flex items-center gap-2.5 sm:gap-3 select-none pointer-events-none"
    >
      <span className="font-meta text-[9px] sm:text-[11px] tracking-[0.22em] text-[#121212]/75 font-medium">
        SCROLL TO EXPLORE
      </span>
      <div className="w-[1.5px] h-4 sm:h-5 bg-[#2627c0] animate-pulse" />
    </div>
  );
};
