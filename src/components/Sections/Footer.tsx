import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-ink text-paper border-t-2 border-ink pt-20 pb-12 px-6 sm:px-12 md:px-20 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Top Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-paper/15 pb-12 mb-16 gap-8">
          <div>
            <h2 className="font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-paper tracking-tight leading-none mb-4">
              auxra<span className="text-acid">.</span>
            </h2>
            <p className="font-mono text-sm sm:text-base tracking-[0.25em] text-acid font-normal">
              DIGITAL GROWTH. INTELLIGENT AUTOMATION.
            </p>
            <p className="font-body text-sm sm:text-base text-paper/80 max-w-md mt-4 leading-relaxed">
              We create digital experiences, marketing strategies and intelligent systems that help businesses connect, operate and grow.
            </p>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="btn-brutal self-start md:self-auto bg-acid text-ink px-6 py-3.5 rounded-xl font-display font-black text-sm inline-flex items-center gap-2 hover:bg-paper"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* 3-Column Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 mb-16 text-sm sm:text-base">
          <div>
            <span className="font-mono text-xs sm:text-sm font-normal tracking-widest text-acid block mb-4 uppercase">
              01 / EXPLORE
            </span>
            <ul className="space-y-2.5 font-nav font-normal text-paper/80">
              <li><a href="#hero" className="hover:text-acid transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-acid transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">Services</a></li>
              <li><a href="#solutions" className="hover:text-acid transition-colors">Solutions</a></li>
              <li><a href="#process" className="hover:text-acid transition-colors">Our Process</a></li>
              <li><a href="#faq" className="hover:text-acid transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-acid transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <span className="font-mono text-xs sm:text-sm font-normal tracking-widest text-acid block mb-4 uppercase">
              02 / SERVICES
            </span>
            <ul className="space-y-2.5 font-nav font-normal text-paper/80">
              <li><a href="#services" className="hover:text-acid transition-colors">Website Development</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">SEO & Search Visibility</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">Social Media Management</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">Performance Marketing</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">WhatsApp AI Agents</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">AI & RAG Systems</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">Business Automation</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">Lead Management</a></li>
              <li><a href="#services" className="hover:text-acid transition-colors">Branding & Content</a></li>
            </ul>
          </div>

          <div>
            <span className="font-mono text-xs sm:text-sm font-normal tracking-widest text-acid block mb-4 uppercase">
              03 / CONNECT
            </span>
            <ul className="space-y-2.5 font-nav font-normal text-paper/80">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-acid transition-colors inline-flex items-center gap-1.5">
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-acid transition-colors inline-flex items-center gap-1.5">
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-acid transition-colors inline-flex items-center gap-1.5">
                  <span>Facebook</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://wa.me/" target="_blank" rel="noreferrer" className="hover:text-acid transition-colors inline-flex items-center gap-1.5">
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="mailto:aryanraikwar312005@gmail.com" className="hover:text-acid transition-colors inline-flex items-center gap-1.5">
                  <span>aryanraikwar312005@gmail.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <span className="font-mono text-xs sm:text-sm font-normal tracking-widest text-acid block mb-4 uppercase">
              04 / STUDIO
            </span>
            <p className="font-mono text-sm text-paper/70 font-normal leading-relaxed">
              Global Digital Architecture
              <br />
              Remote-First Operations
              <br />
              Worldwide Client Reach
            </p>
          </div>
        </div>

        {/* Bottom Bar: Built for what's next & Copyright */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-8 border-t-2 border-paper/15 text-sm text-paper/60 gap-4 font-mono font-normal">
          <div className="font-display font-black text-base tracking-wider text-acid">
            BUILT FOR WHAT'S NEXT.
          </div>
          <div>
            © {new Date().getFullYear()} auxra. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
};
