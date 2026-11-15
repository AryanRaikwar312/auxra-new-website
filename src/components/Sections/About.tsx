import React from 'react';
import { Layers, Lightbulb, TrendingUp, Cpu, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-mutedCream border-b-2 border-ink">
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-6 reveal-init">
          <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
          <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
            WHO WE ARE
          </span>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Story & Philosophy */}
          <div className="lg:col-span-7">
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[56px] text-ink leading-[1.0] tracking-tight mb-6 reveal-init">
              CREATIVITY MEETS{' '}
              <span className="text-[#2627c0] underline decoration-4 decoration-acid/60 inline-block">
                TECHNOLOGY.
              </span>
            </h2>

            <p className="font-body text-[19px] sm:text-[20px] md:text-[21px] text-ink font-medium leading-[1.45] mb-5 reveal-init stagger-1">
              auxra is a digital growth and technology agency focused on helping businesses adapt, connect and grow in an increasingly digital world.
            </p>

            <p className="font-body text-[19px] sm:text-[20px] md:text-[21px] text-ink font-medium leading-[1.45] mb-8 reveal-init stagger-2">
              We work across digital experiences, web development, search engine optimization, performance marketing and AI-powered automation. Our approach combines thoughtful design with practical technology. Every website, campaign and automated workflow is built around a clear purpose: making your business more accessible, efficient and connected.
            </p>

            {/* Philosophy Box */}
            <div className="card-brutal bg-white p-6 sm:p-7 reveal-card stagger-3">
              <span className="font-mono text-sm text-[#2627c0] font-normal block mb-3 uppercase tracking-widest">
                OUR CORE PHILOSOPHY
              </span>
              <div className="space-y-2.5 font-display font-black text-lg sm:text-xl text-ink">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-[#2627c0] text-white border border-ink rounded flex items-center justify-center shrink-0">
                    <CheckCircle className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>DESIGN WITH INTENTION.</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-[#2627c0] text-white border border-ink rounded flex items-center justify-center shrink-0">
                    <CheckCircle className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>BUILD WITH PURPOSE.</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-acid text-ink border border-ink rounded flex items-center justify-center shrink-0">
                    <CheckCircle className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>GROW WITH INTELLIGENCE.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Pillar Cards - Fully Visible & High Contrast */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {/* 01 Design */}
            <div className="card-brutal bg-white p-5 sm:p-6 flex flex-col justify-between aspect-square reveal-card stagger-1">
              <div className="w-10 h-10 bg-acid border-2 border-ink rounded-lg flex items-center justify-center shadow-brutal-sm">
                <Layers className="w-5 h-5 text-ink stroke-[2.5]" />
              </div>
              <div>
                <span className="font-mono text-sm text-ink/70 font-normal block mb-1">01 / PILLAR</span>
                <h3 className="font-display font-black text-xl sm:text-2xl text-ink tracking-tight">DESIGN</h3>
                <p className="font-body text-sm sm:text-base text-ink/90 font-semibold mt-1 leading-snug">
                  Memorable interfaces that engage and convert.
                </p>
              </div>
            </div>

            {/* 02 Marketing */}
            <div className="card-brutal bg-paper p-5 sm:p-6 flex flex-col justify-between aspect-square reveal-card stagger-2">
              <div className="w-10 h-10 bg-ink text-acid border-2 border-ink rounded-lg flex items-center justify-center shadow-brutal-sm">
                <TrendingUp className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-mono text-sm text-ink/70 font-normal block mb-1">02 / PILLAR</span>
                <h3 className="font-display font-black text-xl sm:text-2xl text-ink tracking-tight">MARKETING</h3>
                <p className="font-body text-sm sm:text-base text-ink/90 font-semibold mt-1 leading-snug">
                  High-intent audience reach and visibility.
                </p>
              </div>
            </div>

            {/* 03 Tech - Explicit solid black card with clear white & acid text */}
            <div className="card-brutal !bg-[#09090B] !text-white p-5 sm:p-6 flex flex-col justify-between aspect-square shadow-brutal reveal-card stagger-3">
              <div className="w-10 h-10 bg-white text-ink border-2 border-white rounded-lg flex items-center justify-center">
                <Lightbulb className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-mono text-sm text-acid font-normal block mb-1">03 / PILLAR</span>
                <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight">TECH</h3>
                <p className="font-body text-sm sm:text-base text-[#F8F4E8] font-semibold mt-1 leading-snug">
                  Modern, lightning-fast digital stacks.
                </p>
              </div>
            </div>

            {/* 04 AI Agents */}
            <div className="card-brutal bg-white p-5 sm:p-6 flex flex-col justify-between aspect-square reveal-card stagger-4">
              <div className="w-10 h-10 bg-acid border-2 border-ink rounded-lg flex items-center justify-center shadow-brutal-sm">
                <Cpu className="w-5 h-5 text-ink stroke-[2.5]" />
              </div>
              <div>
                <span className="font-mono text-sm text-ink/70 font-normal block mb-1">04 / PILLAR</span>
                <h3 className="font-display font-black text-xl sm:text-2xl text-ink tracking-tight">AI AGENTS</h3>
                <p className="font-body text-sm sm:text-base text-ink/90 font-semibold mt-1 leading-snug">
                  24/7 intelligent automated workflows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
