import React from 'react';

interface HeroTypographyProps {
  typographyRef: React.RefObject<HTMLDivElement>;
  textRef: React.RefObject<HTMLHeadingElement>;
}

export const HeroTypography: React.FC<HeroTypographyProps> = ({
  typographyRef,
  textRef
}) => {
  return (
    <div
      ref={typographyRef}
      className="relative z-0 flex items-center justify-center w-full will-change-transform select-none"
      style={{ transformOrigin: '46% 62%' }}
    >
      <h1
        ref={textRef}
        className="font-hero text-[#121212] text-[24vw] sm:text-[26vw] md:text-[25vw] tracking-[0.03em] leading-none whitespace-nowrap text-center will-change-transform cursor-default"
      >
        auxra
      </h1>
    </div>
  );
};
