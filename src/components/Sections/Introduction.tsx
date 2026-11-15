import React from 'react';
import { CinematicStage } from '../Cinematic/CinematicStage';
import { ArrowUpRight, Zap, Target, Sparkles } from 'lucide-react';
import { ConstellationField } from '../effects/ConstellationField';

export const Introduction: React.FC = () => {
  return (
    <>
      {/* 1. Stationary Background Pinned Cinematic Stage */}
      <CinematicStage
        id="intro-cinematic"
        sectionNum="02"
        sectionLabel="INTRODUCTION"
        heading={
          <>
            YOUR BUSINESS.
            <br />
            <span className="text-[#2627c0] font-black inline-block mt-2 tracking-tight">
              REIMAGINED
            </span>{' '}
            <span className="text-ink font-black">DIGITALLY.</span>
          </>
        }
        backgroundContent={
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <ConstellationField
              variant="particle-drift"
              mode="light"
              speed={0.30}
              size={1.19}
              length={0.80}
              density={1.97}
              opacity={1.00}
              hue={57}
              saturation={1.62}
              brightness={0.90}
            />
          </div>
        }
      />

      {/* 2. Bento-Style Introduction Architecture - Tightened Spacing & Bold Paragraphs */}
      <section id="intro" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-paper border-b-2 border-ink">
        <div className="max-w-7xl mx-auto">
          {/* Section Tag */}
          <div className="flex items-center gap-3 mb-6 reveal-init">
            <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
            <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
              INTRODUCING auxra
            </span>
          </div>

          {/* Highlight Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Big Headline Card (8 cols) */}
            <div className="lg:col-span-8 card-brutal bg-white p-7 sm:p-10 flex flex-col justify-between reveal-card">
              <div>
                <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[52px] text-ink leading-[1.02] tracking-tight mb-6">
                  WE DON'T JUST BUILD DIGITAL PRODUCTS.{' '}
                  <span className="text-[#2627c0] inline-block">
                    WE BUILD SYSTEMS
                  </span>{' '}
                  THAT MOVE BUSINESSES FORWARD.
                </h2>

                <p className="font-body text-[19px] sm:text-[20px] md:text-[21px] text-ink font-medium leading-[1.45] mb-5">
                  auxra brings creativity, technology, marketing and intelligent automation together to help businesses build a stronger digital presence.
                </p>

                <p className="font-body text-[19px] sm:text-[20px] md:text-[21px] text-ink font-medium leading-[1.45]">
                  From building your first business website to developing AI-powered customer experiences, we create connected digital solutions that simplify operations, strengthen your brand and open new opportunities for growth.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t-2 border-ink/20 flex flex-wrap gap-2.5">
                {['CREATIVE STRATEGY', 'AI AUTOMATION', 'GROWTH MARKETING', 'DIGITAL ARCHITECTURE'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-sm px-3.5 py-1.5 bg-[#EFE9D9] border border-ink rounded font-normal text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Side Highlights (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <div className="card-brutal p-6 bg-acid flex-1 flex flex-col justify-between reveal-card stagger-1">
                <div>
                  <div className="w-10 h-10 bg-ink text-acid border-2 border-ink rounded-lg flex items-center justify-center mb-4 shadow-brutal-sm">
                    <Target className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-ink mb-2">PURPOSE-DRIVEN</h3>
                  <p className="font-body text-base sm:text-[18px] text-ink font-semibold leading-[1.4]">
                    Every line of code and marketing action is designed around your specific business goals and customer journey.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t-2 border-ink/20 flex items-center justify-between text-sm font-mono font-normal">
                  <span>DISCOVER IMPACT</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </div>

              {/* Dark Card - Explicit solid ink background with high-contrast visible text */}
              <div className="card-brutal p-6 !bg-[#09090B] !text-white flex-1 flex flex-col justify-between shadow-brutal reveal-card stagger-2">
                <div>
                  <div className="w-10 h-10 bg-white text-ink border-2 border-white rounded-lg flex items-center justify-center mb-4">
                    <Zap className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-white mb-2">
                    AUTONOMOUS <span className="text-acid">REACH</span>
                  </h3>
                  <p className="font-body text-base sm:text-[18px] text-[#F8F4E8] font-semibold leading-[1.4]">
                    AI agents and automated workflows running 24/7 so you never miss an inquiry or follow-up opportunity.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t-2 border-white/20 flex items-center justify-between text-sm font-mono font-normal text-acid">
                  <span>ALWAYS OPERATIONAL</span>
                  <Sparkles className="w-4 h-4 stroke-[2.5]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
