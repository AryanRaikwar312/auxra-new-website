import React from 'react';
import { CinematicStage } from '../Cinematic/CinematicStage';
import { PredictiveArcCanvas } from '../effects/PredictiveArcCanvas';
import { Compass, Palette, Cpu, Network, BarChart3, ShieldCheck } from 'lucide-react';

const whyItems = [
  {
    num: '01',
    title: 'STRATEGY-LED THINKING',
    icon: Compass,
    description: 'We understand your business objectives before recommending solutions. Strategy precedes every line of code.',
  },
  {
    num: '02',
    title: 'DESIGN THAT COMMUNICATES',
    icon: Palette,
    description: 'We create digital experiences that represent your brand and make information easier to understand.',
  },
  {
    num: '03',
    title: 'INTELLIGENT AUTOMATION',
    icon: Cpu,
    description: 'We connect technology and AI to simplify repetitive business processes and operate seamlessly 24/7.',
  },
  {
    num: '04',
    title: 'CONNECTED SOLUTIONS',
    icon: Network,
    description: 'We bring websites, marketing, customer communication and automation together into one unified engine.',
  },
  {
    num: '05',
    title: 'PERFORMANCE-FOCUSED EXECUTION',
    icon: BarChart3,
    description: 'We focus on clear objectives, meaningful measurement and continuous improvement without vanity metrics.',
  },
  {
    num: '06',
    title: 'SCALABLE FOUNDATIONS',
    icon: ShieldCheck,
    description: 'We build digital systems that can evolve alongside your business with zero technical debt.',
  },
];

export const WhyAuxra: React.FC = () => {
  return (
    <>
      {/* 1. Stationary Background Pinned Stage */}
      <CinematicStage
        id="why-cinematic"
        sectionNum="06"
        sectionLabel="WHY auxra"
        bgDark={true}
        heading={
          <>
            TECHNOLOGY WITH PURPOSE.
            <br />
            <span className="text-[#5B63FF] font-black inline-block mt-2 tracking-tight drop-shadow-[0_0_24px_rgba(91,99,255,0.4)]">
              CREATIVITY
            </span>{' '}
            WITH DIRECTION.
          </>
        }
        backgroundContent={
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <PredictiveArcCanvas
              variant="signal-particles"
              mode="dark"
              speed={1.00}
              hue={0}
              saturation={1.00}
              brightness={1.00}
            />
          </div>
        }
      />

      {/* 2. Six Core Bento Cards - Tightened Spacing */}
      <section id="why" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-mutedCream border-b-2 border-ink">
        <div className="max-w-7xl mx-auto">
          {/* Section Tag */}
          <div className="flex items-center gap-3 mb-8 reveal-init">
            <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
            <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
              THE auxra APPROACH
            </span>
          </div>

          {/* 6-Card Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {whyItems.map((item, idx) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.num}
                  className={`card-brutal p-8 bg-paper flex flex-col justify-between group hover:bg-[#FAF7EE] reveal-card stagger-${(idx % 3) + 1}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-sm text-ink/70 font-normal">
                        {item.num} / ADVANTAGE
                      </span>
                      <div className="w-10 h-10 bg-acid border-2 border-ink rounded-lg flex items-center justify-center group-hover:rotate-6 transition-transform">
                        <Icon className="w-5 h-5 text-ink stroke-[2.5]" />
                      </div>
                    </div>

                    <h3 className="font-display font-black text-xl sm:text-2xl text-ink tracking-tight mb-3">
                      {item.title}
                    </h3>
                  </div>

                  <p className="font-body text-[16px] sm:text-[17px] text-ink/90 font-medium leading-[1.45] border-t-2 border-ink/10 pt-4 mt-4">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
