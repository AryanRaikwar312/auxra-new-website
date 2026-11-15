import React from 'react';

interface HeroNavigationRailProps {
  currentSection?: {
    num: string;
    label: string;
  };
}

export const HeroNavigationRail: React.FC<HeroNavigationRailProps> = ({
  currentSection = { num: '01', label: 'HOME' }
}) => {
  return (
    <div className="fixed right-6 sm:right-10 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end pointer-events-none select-none">
      {/* Current section indicator */}
      <div className="flex flex-col items-end mb-3 pr-2 text-right">
        <span className="font-mono text-[10px] tracking-widest text-[#121212]/70 font-semibold">
          {currentSection.num}
        </span>
        <span className="font-meta text-[9px] tracking-[0.25em] text-[#121212] font-semibold mt-0.5">
          {currentSection.label}
        </span>
      </div>

      {/* Rail line with marker & ticks */}
      <div className="relative flex flex-col items-center w-4 h-48 py-1">
        {/* Active Blue Marker */}
        <div className="absolute top-2 right-[5px] w-2 h-2 rounded-full bg-[#2627c0] ring-4 ring-[#2627c0]/20 z-10 transition-all duration-500" />

        {/* Vertical thin line */}
        <div className="w-[1px] h-full bg-[#121212]/15 relative">
          {/* Subtle tick marks */}
          <div className="absolute top-0 right-0 w-1.5 h-[1px] bg-[#121212]/30" />
          <div className="absolute top-1/4 right-0 w-1 h-[1px] bg-[#121212]/20" />
          <div className="absolute top-2/4 right-0 w-1.5 h-[1px] bg-[#121212]/25" />
          <div className="absolute top-3/4 right-0 w-1 h-[1px] bg-[#121212]/20" />
          <div className="absolute bottom-0 right-0 w-1.5 h-[1px] bg-[#121212]/30" />
        </div>
      </div>
    </div>
  );
};

