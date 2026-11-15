import React from 'react';

interface MarqueeProps {
  text?: string;
  bgColor?: string;
  textColor?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  text = 'DIGITAL GROWTH × CREATIVE THINKING × AI AUTOMATION × TECHNOLOGY × ',
  bgColor = 'bg-acid',
  textColor = 'text-ink',
}) => {
  return (
    <div className={`w-full overflow-hidden border-y-2 border-ink py-3 ${bgColor} ${textColor} select-none`}>
      <div className="flex whitespace-nowrap font-display font-black text-base sm:text-lg md:text-xl tracking-wider animate-marquee">
        <span className="mx-4">{text}</span>
        <span className="mx-4">{text}</span>
        <span className="mx-4">{text}</span>
        <span className="mx-4">{text}</span>
      </div>
    </div>
  );
};

