import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const capabilityCards = [
  { num: '01', title: 'WEB DEVELOPMENT', tag: 'CORE PLATFORM', desc: 'Custom, high-conversion responsive web architectures.' },
  { num: '02', title: 'SEARCH VISIBILITY', tag: 'ORGANIC GROWTH', desc: 'Technical SEO, Local SEO and Google Search Console mastery.' },
  { num: '03', title: 'SOCIAL MEDIA', tag: 'ENGAGEMENT', desc: 'Content strategy, reels and active brand storytelling.' },
  { num: '04', title: 'PERFORMANCE MARKETING', tag: 'PAID PIPELINE', desc: 'Precision Meta Ads targeting and conversion funnels.' },
  { num: '05', title: 'WHATSAPP AI', tag: 'CONVERSATIONAL', desc: '24/7 intelligent customer care and lead qualification.' },
  { num: '06', title: 'RAG SYSTEMS', tag: 'INTELLIGENCE', desc: 'Knowledge databases connected to business documents & PDFs.' },
  { num: '07', title: 'BUSINESS AUTOMATION', tag: 'OPERATIONS', desc: 'Autonomous n8n workflows eliminating repetitive labor.' },
  { num: '08', title: 'LEAD MANAGEMENT', tag: 'CONVERSION', desc: 'Unified CRM pipelines from inquiry to closed customer.' },
  { num: '09', title: 'CREATIVE BRANDING', tag: 'IDENTITY', desc: 'Distinctive visual design, video and marketing collateral.' },
];

export const HorizontalCapabilities: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full py-12 sm:py-16 md:py-20 bg-mutedCream border-b-2 border-ink overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-20 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2 reveal-init">
            <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
            <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
              CAPABILITIES IN MOTION
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[56px] text-ink leading-[1.0] tracking-tight reveal-init">
            ONE CONNECTED ECOSYSTEM.
            <br />
            <span className="text-[#2627c0] inline-block">
              MULTIPLE WAYS TO GROW.
            </span>
          </h2>
        </div>

        {/* Scroll Controls */}
        <div className="flex items-center gap-3 reveal-init stagger-1">
          <button
            onClick={scrollLeft}
            aria-label="Scroll left"
            className="p-3 bg-paper border-2 border-ink rounded-lg shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-ink stroke-[2.5]" />
          </button>
          <button
            onClick={scrollRight}
            aria-label="Scroll right"
            className="p-3 bg-acid border-2 border-ink rounded-lg shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            <ArrowRight className="w-5 h-5 text-ink stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrolling Track */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto no-scrollbar px-6 sm:px-12 md:px-20 pb-8 pt-2 scroll-smooth"
      >
        {capabilityCards.map((card, idx) => (
          <div
            key={card.num}
            className={`w-[300px] sm:w-[340px] shrink-0 card-brutal bg-paper p-8 flex flex-col justify-between shadow-brutal-lg reveal-card stagger-${(idx % 5) + 1}`}
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="font-mono text-sm font-normal text-ink/70">{card.num}</span>
                <span className="font-mono text-xs bg-acid px-2.5 py-0.5 border border-ink rounded font-normal text-ink">
                  {card.tag}
                </span>
              </div>
              <h3 className="font-display font-black text-2xl text-ink mb-3 tracking-tight">
                {card.title}
              </h3>
              <p className="font-body text-[15px] sm:text-[17px] text-ink/90 font-medium leading-[1.45]">
                {card.desc}
              </p>
            </div>

            <a
              href="#contact"
              className="mt-8 pt-4 border-t-2 border-ink/15 flex items-center justify-between text-sm font-display font-black text-ink hover:text-ink/60 transition-colors"
            >
              <span>INQUIRE CAPABILITY</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

