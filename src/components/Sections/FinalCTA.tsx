import React from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative w-full py-16 sm:py-24 px-6 sm:px-12 md:px-20 bg-acid text-ink border-b-2 border-ink select-none overflow-hidden">
      <div className="max-w-6xl mx-auto text-center flex flex-col items-center">
        {/* Top Mini Badge */}
        <span className="font-mono text-sm font-normal bg-paper border-2 border-ink px-4 py-1.5 rounded-full shadow-brutal-sm mb-6 inline-block uppercase tracking-widest reveal-init">
          LET'S COLLABORATE
        </span>

        {/* Oversized Headline */}
        <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.98] mb-6 reveal-init">
          THE NEXT MOVE
          <br />
          <span className="text-[#2627c0]">STARTS HERE.</span>
        </h2>

        <p className="font-body text-[19px] sm:text-[21px] text-ink font-semibold max-w-2xl leading-[1.45] mb-8 reveal-init stagger-1">
          Your business has potential. Let's bring the right digital ideas, technology and creativity together to turn that potential into progress.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-4 reveal-card stagger-2">
          <a
            href="#contact"
            className="btn-brutal bg-ink text-paper font-display font-black text-base tracking-wider px-8 py-4 rounded-xl inline-flex items-center gap-3 hover:bg-paper hover:text-ink"
          >
            <span>START A PROJECT</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>

          <a
            href="https://wa.me/918085778257?text=Hi%20AUXRA%20Team!%20I%20would%20like%20to%20discuss%20your%20services%20and%20explore%20how%20you%20can%20help%20my%20business%20grow."
            target="_blank"
            rel="noreferrer"
            className="btn-brutal bg-paper text-ink font-display font-black text-base tracking-wider px-8 py-4 rounded-xl inline-flex items-center gap-3 hover:bg-[#EFE9D9]"
          >
            <MessageSquare className="w-4 h-4 stroke-[2.5]" />
            <span>TALK TO OUR TEAM</span>
          </a>
        </div>
      </div>
    </section>
  );
};

