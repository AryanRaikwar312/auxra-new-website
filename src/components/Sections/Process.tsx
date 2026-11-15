import React, { useState } from 'react';
import { CinematicStage } from '../Cinematic/CinematicStage';
import { CrtBackground } from '../effects/crt/CrtBackground';

const processSteps = [
  {
    num: '01',
    title: 'DISCOVER',
    tagline: 'Understand before we build.',
    description: 'We understand your business, customers, goals and challenges through in-depth architectural discovery.',
  },
  {
    num: '02',
    title: 'STRATEGIZE',
    tagline: 'Create a clear direction.',
    description: 'We identify the right digital approach and develop a strategy aligned with your objectives.',
  },
  {
    num: '03',
    title: 'CREATE',
    tagline: 'Turn ideas into experiences.',
    description: 'We design, develop and build your website, digital assets and technology solutions.',
  },
  {
    num: '04',
    title: 'CONNECT',
    tagline: 'Make everything work together.',
    description: 'We integrate the necessary tools, platforms, AI systems and automation workflows.',
  },
  {
    num: '05',
    title: 'GROW',
    tagline: 'Improve. Optimize. Evolve.',
    description: 'We monitor performance, identify opportunities and help your digital ecosystem improve over time.',
  },
];

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* 1. Stationary Background Pinned Stage */}
      <CinematicStage
        id="process-cinematic"
        sectionNum="05"
        sectionLabel="PROCESS"
        bgDark={true}
        heading={
          <>
            FROM IDEAS TO{' '}
            <span className="text-[#5B63FF] font-black inline-block mt-2 tracking-tight drop-shadow-[0_0_24px_rgba(91,99,255,0.4)]">
              IMPACT.
            </span>
          </>
        }
        backgroundContent={
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <CrtBackground
              variant="terminal"
              speed={1.00}
              typeSpeed={1.00}
              motion={1.00}
              hue={0}
              saturation={1.00}
              brightness={1.00}
              opacity={1.00}
            />
          </div>
        }
      />

      {/* 2. Process Stepper Architecture - Tightened Spacing */}
      <section id="process" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-paper border-b-2 border-ink">
        <div className="max-w-7xl mx-auto">
          {/* Section Tag */}
          <div className="flex items-center gap-3 mb-8 reveal-init">
            <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
            <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
              OUR PROCESS
            </span>
          </div>

          {/* 5-Step Bento Row */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {processSteps.map((step, idx) => {
              const isActive = activeStep === idx;

              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`card-brutal p-6 cursor-pointer flex flex-col justify-between transition-all reveal-card stagger-${idx + 1} ${isActive ? 'bg-acid shadow-brutal-lg' : 'bg-paper hover:bg-[#EFE9D9]'
                    }`}
                >
                  <div>
                    <span className="font-display font-black text-4xl sm:text-5xl text-ink/80 block mb-3">
                      {step.num}
                    </span>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-ink tracking-tight mb-2">
                      {step.title}
                    </h3>
                    <p className="font-mono text-sm font-normal text-ink/80 mb-4">
                      {step.tagline}
                    </p>
                  </div>

                  <p className="font-body text-sm sm:text-[16px] text-ink font-semibold leading-relaxed border-t-2 border-ink/15 pt-4">
                    {step.description}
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
