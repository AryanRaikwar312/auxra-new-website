import React from 'react';
import { CinematicStage } from '../Cinematic/CinematicStage';
import { PortalFieldCollection } from '../effects/CloudField';
import { ArrowUpRight, Check } from 'lucide-react';

export const Solutions: React.FC = () => {
  return (
    <>
      {/* 1. Stationary Background Pinned Stage */}
      <CinematicStage
        id="solutions-cinematic"
        sectionNum="04"
        sectionLabel="SOLUTIONS"
        bgDark={true}
        heading={
          <>
            TWO WAYS TO{' '}
            <span className="text-[#5B63FF] font-black inline-block mt-2 tracking-tight drop-shadow-[0_0_24px_rgba(91,99,255,0.4)]">
              MOVE FORWARD.
            </span>
          </>
        }
        backgroundContent={
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <PortalFieldCollection
              variant="cloud-field"
              hue={0}
              saturation={1.00}
              brightness={1.00}
            />
          </div>
        }
      />

      {/* 2. Solutions Panels - Tightened Spacing & Bold High-Contrast Text */}
      <section id="solutions" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-mutedCream border-b-2 border-ink">
        <div className="max-w-7xl mx-auto">
          {/* Section Tag */}
          <div className="flex items-center gap-3 mb-8 reveal-init">
            <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
            <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
              WHAT WE BUILD
            </span>
          </div>

          {/* 2 Flagship Solution Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Solution 01: Digital Presence */}
            <div className="card-brutal bg-white p-7 sm:p-10 flex flex-col justify-between reveal-card">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="font-mono text-sm bg-mutedCream border border-ink px-3 py-1 rounded font-normal text-ink">
                    SOLUTION 01
                  </span>
                  <span className="font-mono text-xs tracking-widest bg-acid border border-ink px-3 py-1 rounded font-normal text-ink">
                    FOUNDATION
                  </span>
                </div>

                <h3 className="font-display font-black text-3xl sm:text-4xl md:text-[42px] text-ink mb-2 tracking-tight">
                  DIGITAL PRESENCE
                </h3>

                <p className="font-subheading text-base uppercase tracking-wider text-[#2627c0] font-black mb-4">
                  ESTABLISH YOUR DIGITAL IDENTITY.
                </p>

                <p className="font-body text-[18px] sm:text-[20px] text-ink font-medium leading-[1.45] mb-6">
                  A professional digital foundation for businesses that want to build their online presence, showcase their services and become easier to discover.
                </p>

                <div className="pt-5 border-t-2 border-ink/15 mb-6">
                  <span className="font-mono text-xs sm:text-sm font-normal tracking-widest text-ink/70 block mb-3 uppercase">
                    WHAT IS INCLUDED
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[15px] sm:text-base font-mono font-normal text-ink">
                    {[
                      'Professional Business Website',
                      'Landing Pages',
                      'Mobile-Responsive Design',
                      'Google Business Profile Setup',
                      'Website SEO',
                      'Local SEO',
                      'Search Console Integration',
                      'Google Analytics',
                      'Social Media Profile Setup',
                      'Social Media Content Management',
                      'Inquiry Forms',
                      'Basic Business Automation',
                      'Website Performance Monitoring',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#2627c0] stroke-[3] mt-0.5 shrink-0" />
                        <span className="text-ink">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href="#contact"
                className="btn-brutal inline-flex items-center justify-between w-full py-4 px-6 bg-ink text-paper font-display font-black text-sm tracking-wider rounded-xl hover:bg-acid hover:text-ink mt-2"
              >
                <span>EXPLORE DIGITAL PRESENCE</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>

            {/* Solution 02: AI Business Growth - Solid Black Card with 100% Readable White & Acid Text */}
            <div className="card-brutal !bg-[#09090B] !text-white p-7 sm:p-10 flex flex-col justify-between shadow-brutal-lg reveal-card stagger-1">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="font-mono text-sm bg-white text-ink border border-white px-3 py-1 rounded font-normal">
                    SOLUTION 02
                  </span>
                  <span className="font-mono text-xs tracking-widest bg-acid text-ink border border-acid px-3 py-1 rounded font-normal">
                    INTEGRATED SUITE
                  </span>
                </div>

                <h3 className="font-display font-black text-3xl sm:text-4xl md:text-[42px] text-white mb-2 tracking-tight">
                  AI BUSINESS GROWTH
                </h3>

                <p className="font-subheading text-base uppercase tracking-wider text-acid font-black mb-4">
                  CONNECT EVERYTHING. GROW INTELLIGENTLY.
                </p>

                <p className="font-body text-[18px] sm:text-[20px] text-[#F8F4E8] font-medium leading-[1.45] mb-6">
                  A connected digital ecosystem that brings your website, customer communication, marketing and business operations together.
                </p>

                <div className="pt-5 border-t-2 border-white/20 mb-6">
                  <span className="font-mono text-xs sm:text-sm font-normal tracking-widest text-acid block mb-3 uppercase">
                    WHAT IS INCLUDED
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[15px] sm:text-base font-mono font-normal text-white">
                    {[
                      'Advanced Website Development',
                      'WhatsApp AI Agent',
                      'WhatsApp Cloud API Integration',
                      'RAG-Based Knowledge System',
                      'AI-Powered Customer Support',
                      'Advanced n8n Automation',
                      'Automated Lead Collection',
                      'CRM Integration',
                      'Advanced SEO',
                      'Google Business Profile Management',
                      'Social Media Management',
                      'Meta Ads Management',
                      'Content Creation',
                      'Performance Analytics',
                      'Automated Customer Workflows',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-acid stroke-[3] mt-0.5 shrink-0" />
                        <span className="text-white">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href="#contact"
                className="btn-brutal inline-flex items-center justify-between w-full py-4 px-6 bg-acid text-ink font-display font-black text-sm tracking-wider rounded-xl hover:bg-white mt-2"
              >
                <span>EXPLORE AI BUSINESS GROWTH</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
