import React, { useState, useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'What services does auxra provide?',
    a: 'auxra provides website development, SEO, social media management, performance marketing, WhatsApp AI agents, RAG-based AI systems, business automation, lead management and creative content services.',
  },
  {
    q: 'Can auxra build a complete business website?',
    a: 'Yes. We create business websites, landing pages, multi-page websites and e-commerce experiences based on your requirements.',
  },
  {
    q: 'Can you integrate an AI chatbot with WhatsApp?',
    a: 'Yes. We can integrate WhatsApp Business Cloud API with an AI assistant to automate customer communication, answer business-related questions and collect inquiries.',
  },
  {
    q: 'How does the WhatsApp AI assistant get business information?',
    a: 'We can connect the assistant to a business-specific knowledge base containing approved information such as services, products, FAQs, catalogs and documents.',
  },
  {
    q: 'Do you provide Google SEO services?',
    a: 'Yes. Our SEO services include technical SEO, on-page optimization, keyword research, local SEO, Google Business Profile optimization and performance monitoring.',
  },
  {
    q: 'Do you manage Facebook and Instagram advertisements?',
    a: 'Yes. We plan and manage Meta advertising campaigns, including audience research, campaign setup, creative coordination, optimization and reporting. Advertising spend is separate.',
  },
  {
    q: 'Can you automate existing business processes?',
    a: 'Yes. We evaluate existing processes and build workflows using automation platforms, APIs and business integrations.',
  },
  {
    q: 'Do you provide social media management?',
    a: 'Yes. We help businesses with content strategy, creative development, reels, scheduling, publishing and performance reporting.',
  },
  {
    q: 'Can you work with an existing website?',
    a: 'Yes. We can review an existing website and help with redesign, optimization, SEO, integrations and additional functionality.',
  },
  {
    q: 'Are domain and hosting charges included?',
    a: 'Domain registration and website hosting are separate expenses. These are purchased and renewed separately according to the selected provider and plan.',
  },
  {
    q: 'Are WhatsApp API and AI usage charges included?',
    a: 'WhatsApp API, AI model usage and other third-party service charges depend on the provider and usage. These are billed separately where applicable.',
  },
  {
    q: 'How can I start a project?',
    a: 'You can contact auxra through the project inquiry form or WhatsApp. Share your requirements and our team can discuss the appropriate solution.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isTouchRef = useRef<boolean>(false);

  useEffect(() => {
    // Detect whether device supports real hover
    if (typeof window !== 'undefined') {
      const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!isFinePointer) {
        isTouchRef.current = true;
      }
    }
  }, []);

  const handleMouseEnter = (idx: number) => {
    if (isTouchRef.current) return;
    setOpenIndex(idx);
  };

  const handleMouseLeave = (idx: number) => {
    if (isTouchRef.current) return;
    setOpenIndex((prev) => (prev === idx ? null : prev));
  };

  const handleTouchStart = () => {
    isTouchRef.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      isTouchRef.current = false;
    }
  };

  const handleClick = (idx: number) => {
    if (isTouchRef.current) {
      // Mobile touch toggle behavior
      setOpenIndex((prev) => (prev === idx ? null : idx));
    } else {
      // Desktop: clicking ensures it remains open
      setOpenIndex(idx);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpenIndex((prev) => (prev === idx ? null : idx));
    }
  };

  return (
    <section id="faq" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-paper border-b-2 border-ink">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-3 mb-3 reveal-init">
            <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
            <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
              GOT QUESTIONS?
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[56px] text-ink leading-[1.0] tracking-tight reveal-init">
            A FEW THINGS YOU SHOULD{' '}
            <span className="text-[#2627c0] inline-block">
              KNOW.
            </span>
          </h2>
        </div>

        {/* Accordion Stack */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.q}
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={() => handleMouseLeave(idx)}
                onTouchStart={handleTouchStart}
                onPointerMove={handlePointerMove}
                onClick={() => handleClick(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                tabIndex={0}
                role="button"
                aria-expanded={isOpen}
                aria-label={faq.q}
                className={`card-brutal p-6 transition-colors duration-300 cursor-pointer select-none reveal-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                  isOpen ? 'bg-white' : 'bg-paper'
                }`}
              >
                <div className="w-full flex items-center justify-between text-left gap-4">
                  <span className="font-display font-black text-lg sm:text-2xl text-ink tracking-tight">
                    {faq.q}
                  </span>
                  <div
                    className="w-8 h-8 shrink-0 bg-acid border-2 border-ink rounded flex items-center justify-center transition-transform duration-300"
                    aria-hidden="true"
                  >
                    <Plus
                      className={`w-4 h-4 text-ink stroke-[3] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="faq-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                        transition: {
                          height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: 0.05 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.2, ease: 'easeOut' },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="font-body text-[18px] sm:text-[20px] text-ink font-medium leading-[1.45] mt-4 pt-4 border-t-2 border-ink/10">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;