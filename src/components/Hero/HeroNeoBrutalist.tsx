import React from 'react';
import { ArrowUpRight, Sparkles, Cpu, Layers, Zap } from 'lucide-react';
import { QuantumMatrixBackground } from './QuantumMatrixBackground';

export const HeroNeoBrutalist: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[92svh] pt-24 pb-12 sm:pb-16 px-6 sm:px-12 md:px-20 bg-[#050505] text-white flex flex-col justify-center overflow-hidden border-b-2 border-white/20"
    >
      {/* Quantum Matrix WebGL Background — interactive lightning, aura texture, framing */}
      <QuantumMatrixBackground />

      <div className="max-w-7xl mx-auto w-full relative z-30">
        {/* Top Tag Sticker */}
        <div className="mb-6 inline-block">
          <div className="inline-flex items-center gap-2 bg-acid text-ink font-mono font-bold text-sm tracking-wider px-4 py-2 border-2 border-ink rounded-full shadow-brutal-sm transform -rotate-1 hover:rotate-0 transition-transform">
            <Sparkles className="w-4 h-4 stroke-[2.5]" />
            <span>DIGITAL GROWTH × AI AUTOMATION</span>
          </div>
        </div>

        {/* 12-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column (7 cols): Editorial Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[0.98] tracking-tight mb-5 drop-shadow-sm">
              BUILD WHAT'S <span className="text-[#4E54FF] underline decoration-4 decoration-acid/80 inline-block">NEXT.</span>
            </h1>

            <p className="font-mono text-sm sm:text-base tracking-wider uppercase text-gray-200 font-normal mb-5 flex flex-wrap gap-x-3 gap-y-1">
              <span className="text-white">WE THINK DIGITAL.</span>
              <span className="text-gray-400">•</span>
              <span className="text-white">WE BUILD INTELLIGENT.</span>
              <span className="text-gray-400">•</span>
              <span className="text-white">WE MOVE BUSINESS FORWARD.</span>
            </p>

            <p className="font-body text-lg sm:text-[20px] md:text-[21px] text-gray-200 font-semibold leading-[1.45] max-w-xl mb-8">
              We combine creative design, modern technology, digital marketing and intelligent automation to help businesses build a stronger digital presence and grow with confidence.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="btn-brutal bg-acid text-ink font-display font-black text-base tracking-wider px-8 py-4 rounded-xl inline-flex items-center gap-2 hover:bg-white"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              <a
                href="#services"
                className="btn-brutal bg-white/10 text-white border-2 border-white/30 font-display font-black text-base tracking-wider px-8 py-4 rounded-xl inline-flex items-center gap-2 hover:bg-white/20 backdrop-blur-md"
              >
                <span>EXPLORE OUR SERVICES</span>
              </a>
            </div>

            {/* Quick Metrics Sticker Bar */}
            <div className="mt-12 pt-8 border-t-2 border-white/15 flex flex-wrap gap-8 items-center text-sm font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-acid border border-ink" />
                <span className="font-bold text-gray-200">WEB ARCHITECTURE</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#4E54FF] border border-white" />
                <span className="font-bold text-gray-200">WHATSAPP AI & RAG</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-acid border border-ink" />
                <span className="font-bold text-gray-200">GROWTH MARKETING</span>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Neo-Brutalist Digital Creative Composition */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Main Visual Container */}
            <div className="relative w-full max-w-md bg-[#0c0d12]/90 border-2 border-white/25 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b-2 border-white/15 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                  <div className="w-3 h-3 rounded-full bg-acid" />
                  <div className="w-3 h-3 rounded-full bg-[#4E54FF]" />
                </div>
                <span className="font-mono text-xs tracking-widest text-gray-400 uppercase font-bold">
                  auxra-STUDIO-v2.5
                </span>
              </div>

              {/* Graphic Composition: Phone mockup, AI nodes, Workflow */}
              <div className="space-y-4">
                {/* AI Assistant Simulated Card */}
                <div className="bg-[#141622] border-2 border-white/15 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display text-sm text-white">WHATSAPP AI AGENT</span>
                    <span className="font-mono text-[11px] bg-acid text-ink px-2.5 py-0.5 rounded font-bold">
                      ACTIVE 24/7
                    </span>
                  </div>
                  <p className="font-mono text-sm text-gray-300 leading-relaxed bg-[#0a0b10] p-3 border border-white/10 rounded">
                    "Hello! How can auxra accelerate your business growth today?"
                  </p>
                </div>

                {/* Workflow Diagram Node */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#141622] border-2 border-white/15 rounded-xl p-3 shadow-sm flex items-center gap-3">
                    <div className="p-2 bg-acid text-ink rounded-lg">
                      <Cpu className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <div>
                      <span className="font-display text-xs text-white block">RAG ENGINE</span>
                      <span className="font-mono text-[11px] text-gray-400">VECTORS READY</span>
                    </div>
                  </div>

                  <div className="bg-[#141622] border-2 border-white/15 rounded-xl p-3 shadow-sm flex items-center gap-3">
                    <div className="p-2 bg-[#4E54FF] text-white rounded-lg">
                      <Zap className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <div>
                      <span className="font-display text-xs text-white block">n8n FLOW</span>
                      <span className="font-mono text-[11px] text-gray-400">AUTONOMOUS</span>
                    </div>
                  </div>
                </div>

                {/* Analytics Snapshot */}
                <div className="bg-[#0a0b10] text-paper border-2 border-white/15 rounded-xl p-4 shadow-sm">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-display text-sm text-acid">CONVERSION VELOCITY</span>
                    <Layers className="w-4 h-4 text-acid" />
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-acid w-4/5" />
                  </div>
                  <div className="flex justify-between text-xs font-mono mt-2 text-gray-400">
                    <span>PERFORMANCE TARGET</span>
                    <span className="text-acid font-bold">+184% COMPOUND</span>
                  </div>
                </div>
              </div>

              {/* Floating Overlapping Card */}
              <div className="absolute -bottom-6 -left-6 bg-acid text-ink border-2 border-ink rounded-xl p-4 shadow-brutal animate-float">
                <span className="font-display text-sm block tracking-tight">DESIGN.</span>
                <span className="font-display text-sm block tracking-tight">TECHNOLOGY.</span>
                <span className="font-display text-sm block tracking-tight">GROWTH.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

