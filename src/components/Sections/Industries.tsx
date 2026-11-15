import React from 'react';
import { GraduationCap, HeartPulse, Building2, ShoppingBag, Utensils, Factory, Briefcase } from 'lucide-react';

const industriesData = [
  {
    title: 'EDUCATION & COACHING',
    icon: GraduationCap,
    desc: 'Websites, admission inquiry systems, WhatsApp AI assistants and automated student communication.',
  },
  {
    title: 'HEALTHCARE',
    icon: HeartPulse,
    desc: 'Clinic and hospital websites, appointment inquiry automation, service information systems and customer communication.',
  },
  {
    title: 'REAL ESTATE',
    icon: Building2,
    desc: 'Property websites, lead generation campaigns, inquiry management and automated follow-ups.',
  },
  {
    title: 'RETAIL & E-COMMERCE',
    icon: ShoppingBag,
    desc: 'Product websites, online catalogs, digital marketing, customer support and sales automation.',
  },
  {
    title: 'HOSPITALITY',
    icon: Utensils,
    desc: 'Hotel and restaurant websites, booking inquiries, customer communication and social media marketing.',
  },
  {
    title: 'MANUFACTURING & DISTRIBUTION',
    icon: Factory,
    desc: 'Product catalogs, business websites, quotation inquiry systems, lead management and automated customer communication.',
  },
  {
    title: 'PROFESSIONAL SERVICES',
    icon: Briefcase,
    desc: 'Business websites, local SEO, social media management, lead capture and customer support automation.',
  },
];

export const Industries: React.FC = () => {
  return (
    <section id="industries" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-paper border-b-2 border-ink">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-3 mb-3 reveal-init">
            <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
            <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
              WHO WE WORK WITH
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[56px] text-ink leading-[1.0] tracking-tight max-w-3xl reveal-init">
            DIGITAL SOLUTIONS FOR EVERY KIND OF{' '}
            <span className="text-[#2627c0] inline-block">
              AMBITION.
            </span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industriesData.map((item, idx) => {
            const Icon = item.icon;
            const isLarge = idx === 0 || idx === 3;

            return (
              <div
                key={item.title}
                className={`card-brutal p-6 flex flex-col justify-between reveal-card stagger-${(idx % 4) + 1} ${isLarge ? 'sm:col-span-2 bg-[#EFE9D9]' : 'bg-paper'
                  }`}
              >
                <div>
                  <div className="w-10 h-10 bg-acid border-2 border-ink rounded-lg flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-ink stroke-[2.5]" />
                  </div>
                  <h3 className="font-display font-black text-xl sm:text-2xl text-ink mb-2 tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="font-body text-[15px] sm:text-[17px] text-ink/90 font-medium leading-[1.45] border-t border-ink/20 pt-4 mt-4">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

