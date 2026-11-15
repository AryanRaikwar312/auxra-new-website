import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CinematicStage } from '../Cinematic/CinematicStage';
import { ConstellationField } from '../effects/ConstellationField';
import { Plus, ArrowUpRight, Check, Monitor, Search, Share2, Megaphone, MessageSquare, Database, Cpu, Users, Palette } from 'lucide-react';

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  headline: string;
  division: 'growth' | 'ai';
  icon: any;
  description: string;
  capabilities: string[];
}

const servicesData: ServiceItem[] = [
  {
    id: 's1',
    num: '01',
    title: 'WEBSITE DESIGN & DEVELOPMENT',
    headline: 'YOUR DIGITAL IDENTITY STARTS HERE.',
    division: 'growth',
    icon: Monitor,
    description: 'We create professional, responsive and thoughtfully designed websites that communicate your brand, showcase your services and turn visitors into meaningful inquiries.',
    capabilities: [
      'Business Website Development',
      'Landing Page Design',
      'UI/UX Design',
      'Responsive Web Development',
      'E-commerce Website Development',
      'WordPress Development',
      'Custom Website Development',
      'Website Redesign',
      'Website Speed Optimization',
      'Website Maintenance',
    ],
  },
  {
    id: 's2',
    num: '02',
    title: 'SEARCH ENGINE OPTIMIZATION',
    headline: 'BE FOUND WHERE IT MATTERS.',
    division: 'growth',
    icon: Search,
    description: 'We help businesses improve their search visibility through technical optimization, relevant content, keyword research and local search strategies.',
    capabilities: [
      'Technical SEO',
      'On-Page SEO',
      'Off-Page SEO',
      'Website SEO Audit',
      'Keyword Research',
      'Competitor Analysis',
      'Local SEO',
      'Google Business Profile Optimization',
      'Google Search Console Setup',
      'Google Analytics Integration',
      'Sitemap and Indexing',
      'Schema Markup',
      'Content Optimization',
      'SEO Reporting',
    ],
  },
  {
    id: 's3',
    num: '03',
    title: 'SOCIAL MEDIA MANAGEMENT',
    headline: 'MAKE YOUR BRAND IMPOSSIBLE TO IGNORE.',
    division: 'growth',
    icon: Share2,
    description: 'We develop social media strategies and create engaging content that communicates your brand identity, connects with your audience and maintains a consistent digital presence.',
    capabilities: [
      'Instagram Management',
      'Facebook Management',
      'LinkedIn Management',
      'Social Media Strategy',
      'Content Planning',
      'Creative Design',
      'Reels and Short-Form Videos',
      'Caption Writing',
      'Hashtag Research',
      'Content Calendars',
      'Scheduling and Publishing',
      'Festival Campaigns',
      'Performance Analytics',
    ],
  },
  {
    id: 's4',
    num: '04',
    title: 'PERFORMANCE MARKETING',
    headline: 'TURN ATTENTION INTO ACTION.',
    division: 'growth',
    icon: Megaphone,
    description: 'We plan, launch and manage digital advertising campaigns that help businesses reach relevant audiences, generate inquiries and improve marketing performance.',
    capabilities: [
      'Meta Ads Management',
      'Facebook Ads',
      'Instagram Ads',
      'Lead Generation Campaigns',
      'Audience Research',
      'Campaign Strategy',
      'Creative Development',
      'Retargeting Campaigns',
      'Conversion Tracking',
      'Pixel and Events Setup',
      'Campaign Optimization',
      'Performance Reporting',
    ],
  },
  {
    id: 's5',
    num: '05',
    title: 'WHATSAPP AI AGENTS',
    headline: 'YOUR BUSINESS. ALWAYS READY TO RESPOND.',
    division: 'ai',
    icon: MessageSquare,
    description: 'We develop AI-powered WhatsApp assistants that help businesses respond to customer inquiries, share product and service information, capture leads and automate everyday conversations.',
    capabilities: [
      'WhatsApp Business Cloud API Integration',
      'AI-Powered WhatsApp Chatbots',
      'Automated Customer Support',
      'FAQ Automation',
      'Product and Service Information',
      'Lead Collection',
      'Customer Qualification',
      'Appointment Booking',
      'Human Handover',
      'Automated Notifications',
      'Follow-Up Workflows',
    ],
  },
  {
    id: 's6',
    num: '06',
    title: 'AI & RAG SYSTEMS',
    headline: 'YOUR BUSINESS KNOWLEDGE. POWERED BY AI.',
    division: 'ai',
    icon: Database,
    description: 'We transform business information spread across documents, catalogs, websites and internal resources into intelligent knowledge systems.',
    capabilities: [
      'RAG-Based AI Systems',
      'Business-Specific AI Assistants',
      'Document-Based Knowledge Bases',
      'PDF Processing',
      'Intelligent Information Retrieval',
      'Vector Database Integration',
      'Product Knowledge Systems',
      'Service Information Assistants',
      'AI-Powered Question Answering',
      'Knowledge Base Management',
    ],
  },
  {
    id: 's7',
    num: '07',
    title: 'BUSINESS PROCESS AUTOMATION',
    headline: 'LESS REPETITION. MORE MOMENTUM.',
    division: 'ai',
    icon: Cpu,
    description: 'We connect business applications and build intelligent workflows that reduce repetitive tasks and improve operational efficiency.',
    capabilities: [
      'n8n Workflow Automation',
      'Email Automation',
      'Inquiry Notifications',
      'WhatsApp Automation',
      'Lead Routing',
      'Appointment Booking',
      'Automated Follow-Ups',
      'Form-to-CRM Integration',
      'Third-Party API Integration',
      'Business Process Automation',
    ],
  },
  {
    id: 's8',
    num: '08',
    title: 'LEAD MANAGEMENT & CRM',
    headline: 'EVERY INQUIRY HAS POTENTIAL.',
    division: 'ai',
    icon: Users,
    description: 'We create connected lead management systems that help businesses capture, organize, track and manage customer inquiries throughout their journey.',
    capabilities: [
      'Lead Capture Systems',
      'Lead Qualification',
      'CRM Integration',
      'Customer Inquiry Dashboards',
      'Lead Tracking',
      'Automated Notifications',
      'Follow-Up Automation',
      'Customer Database Management',
      'Sales Pipeline Organization',
    ],
  },
  {
    id: 's9',
    num: '09',
    title: 'CONTENT CREATION & BRANDING',
    headline: 'GIVE YOUR BRAND A DISTINCTIVE VOICE.',
    division: 'growth',
    icon: Palette,
    description: 'We create brand assets and promotional content that help businesses communicate their personality, showcase their offerings and connect with their audience.',
    capabilities: [
      'Brand Identity Design',
      'Logo and Visual Design',
      'Creative Direction',
      'Social Media Creatives',
      'Promotional Videos',
      'Reels and Short-Form Videos',
      'UGC-Style Video Content',
      'Festival Creatives',
      'Campaign Designs',
      'Content Strategy',
      'Marketing Collateral',
      'Visual Storytelling',
    ],
  },
];

export const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'growth' | 'ai'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isTouchRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!isFinePointer) {
        isTouchRef.current = true;
      }
    }
  }, []);

  const filteredServices = servicesData.filter((item) => {
    if (activeTab === 'all') return true;
    return item.division === activeTab;
  });

  const handleMouseEnter = (id: string) => {
    if (isTouchRef.current) return;
    setExpandedId(id);
  };

  const handleMouseLeave = (id: string) => {
    if (isTouchRef.current) return;
    setExpandedId((prev) => (prev === id ? null : prev));
  };

  const handleTouchStart = () => {
    isTouchRef.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      isTouchRef.current = false;
    }
  };

  const handleClick = (id: string) => {
    if (isTouchRef.current) {
      setExpandedId((prev) => (prev === id ? null : id));
    } else {
      setExpandedId(id);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setExpandedId((prev) => (prev === id ? null : id));
    }
  };

  return (
    <>
      {/* 1. Stationary Background Pinned Cinematic Stage */}
      <CinematicStage
        id="services-cinematic"
        sectionNum="03"
        sectionLabel="SERVICES"
        heading={
          <>
            EVERYTHING DIGITAL.
            <br />
            <span className="text-[#2627c0] font-black inline-block mt-2 tracking-tight">
              CONNECTED
            </span>{' '}
            BY INTELLIGENCE.
          </>
        }
        backgroundContent={
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <ConstellationField
              variant="gateway-flow"
              mode="light"
              speed={1.00}
              size={1.00}
              length={1.00}
              density={1.00}
              opacity={1.00}
              hue={0}
              saturation={1.00}
              brightness={1.00}
            />
          </div>
        }
      />

      {/* 2. Interactive Service Architecture - Tightened Spacing */}
      <section id="services" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-paper border-b-2 border-ink">
        <div className="max-w-7xl mx-auto">
          {/* Section Header & Filters */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3 reveal-init">
                <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
                <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
                  WHAT WE DO
                </span>
              </div>
              <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[56px] text-ink leading-[1.0] tracking-tight reveal-init">
                OUR SERVICES
              </h2>
            </div>

            {/* Division Filter Buttons */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-mutedCream border-2 border-ink rounded-xl shadow-brutal-sm reveal-init stagger-1">
              {[
                { id: 'all', label: 'ALL SERVICES (09)' },
                { id: 'growth', label: '01 / DIGITAL GROWTH' },
                { id: 'ai', label: '02 / AI & AUTOMATION' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 text-sm font-mono font-normal tracking-wider rounded-lg transition-all ${activeTab === tab.id
                    ? 'bg-acid text-ink border-2 border-ink shadow-brutal-sm'
                    : 'text-ink/70 hover:text-ink'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Service Cards Accordion / List */}
          <div className="space-y-4">
            {filteredServices.map((service) => {
              const isExpanded = expandedId === service.id;
              const Icon = service.icon;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => handleMouseEnter(service.id)}
                  onMouseLeave={() => handleMouseLeave(service.id)}
                  onTouchStart={handleTouchStart}
                  onPointerMove={handlePointerMove}
                  onClick={() => handleClick(service.id)}
                  onKeyDown={(e) => handleKeyDown(e, service.id)}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isExpanded}
                  aria-label={service.title}
                  className={`card-brutal p-6 sm:p-8 transition-colors duration-300 cursor-pointer select-none reveal-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${isExpanded ? 'bg-white' : 'bg-paper'
                    }`}
                >
                  <div className="w-full flex items-center justify-between text-left">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-acid border-2 border-ink rounded-xl flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-ink stroke-[2.5]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-sm text-ink/70 font-normal">
                            {service.num}
                          </span>
                          <span className="text-xs font-mono font-normal uppercase bg-mutedCream border border-ink/40 px-2.5 py-0.5 rounded">
                            {service.division === 'growth' ? 'DIGITAL GROWTH' : 'AI AUTOMATION'}
                          </span>
                        </div>
                        <h3 className="font-display font-black text-2xl sm:text-3xl text-ink tracking-tight">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div
                      className="p-2.5 bg-paper border-2 border-ink rounded-lg shadow-brutal-sm transition-transform duration-300"
                      aria-hidden="true"
                    >
                      <Plus
                        className={`w-5 h-5 text-ink stroke-[2.5] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded ? 'rotate-45' : 'rotate-0'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Expanded Content with Smooth Height & Opacity Animation */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="service-details"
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
                        <div className="mt-6 pt-6 border-t-2 border-ink/15 grid grid-cols-1 lg:grid-cols-12 gap-8">
                          <div className="lg:col-span-5">
                            <span className="font-subheading text-lg sm:text-xl text-ink font-extrabold block mb-2">
                              {service.headline}
                            </span>
                            <p className="font-body text-[18px] sm:text-[19px] md:text-[20px] text-ink/90 font-medium leading-[1.45] mb-6">
                              {service.description}
                            </p>
                            <a
                              href="#contact"
                              onClick={(e) => e.stopPropagation()}
                              className="btn-brutal inline-flex items-center gap-2 bg-acid text-ink font-display font-black text-sm px-5 py-3 rounded-lg"
                            >
                              <span>INQUIRE ABOUT THIS SERVICE</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          </div>

                          <div className="lg:col-span-7">
                            <span className="font-mono text-xs font-normal tracking-widest text-ink/70 block mb-3 uppercase">
                              CAPABILITIES & DELIVERABLES
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {service.capabilities.map((cap) => (
                                <div
                                  key={cap}
                                  className="flex items-start gap-2 bg-[#EFE9D9] border border-ink/30 px-3 py-2 rounded text-sm font-mono font-normal text-ink"
                                >
                                  <Check className="w-3.5 h-3.5 text-ink stroke-[3] mt-0.5 shrink-0" />
                                  <span>{cap}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
