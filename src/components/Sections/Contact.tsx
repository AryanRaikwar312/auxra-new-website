import React, { useState } from 'react';
import { ArrowUpRight, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    service: 'Website Design & Development',
    message: '',
    website: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit form');
      }

      setSubmitted(true);
      setFormData({
        name: '',
        businessName: '',
        email: '',
        phone: '',
        service: 'Website Design & Development',
        message: '',
        website: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative w-full py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-20 bg-paper border-b-2 border-ink">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Heading & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4 reveal-init">
                <span className="w-3 h-3 bg-[#2627c0] border-2 border-ink" />
                <span className="font-mono text-sm tracking-widest text-ink font-normal uppercase">
                  HAVE SOMETHING IN MIND?
                </span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[56px] text-ink leading-[1.0] tracking-tight mb-6 reveal-init">
                LET'S BUILD
                <br />
                <span className="text-[#2627c0] inline-block mt-1">
                  WHAT'S NEXT.
                </span>
              </h2>

              <p className="font-body text-[19px] sm:text-[20px] md:text-[21px] text-ink font-medium leading-[1.45] mb-4 reveal-init stagger-1">
                Every great digital experience starts with an idea. Whether you want to build a new website, strengthen your digital presence, automate customer communication or develop an intelligent business system, auxra is ready to explore what's possible with you.
              </p>

              <p className="font-body text-[19px] sm:text-[20px] md:text-[21px] text-ink font-medium leading-[1.45] mb-8 reveal-init stagger-2">
                Tell us about your business and what you want to achieve.
              </p>
            </div>

            {/* Direct Connect Box */}
            <div className="card-brutal p-6 bg-mutedCream space-y-4 reveal-card stagger-3">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-ink/70 font-normal block mb-1">
                  DIRECT EMAIL INQUIRIES
                </span>
                <a
                  href="mailto:aryanraikwar312005@gmail.com"
                  className="font-mono text-base sm:text-lg font-normal text-ink hover:underline flex items-center gap-2"
                >
                  <span>aryanraikwar312005@gmail.com</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>

              <div className="pt-4 border-t border-ink/20">
                <span className="font-mono text-xs uppercase tracking-widest text-ink/70 font-normal block mb-1">
                  GLOBAL DIGITAL STUDIO
                </span>
                <p className="font-mono text-sm text-ink/75 font-normal">
                  Remote-First Operations • Worldwide Deployment
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Neo-Brutalist Form */}
          <div className="lg:col-span-7">
            <div className="card-brutal p-8 sm:p-12 bg-white shadow-brutal-lg reveal-card stagger-1">
              {submitted ? (
                <div className="py-16 text-center space-y-6">
                  <div className="w-16 h-16 bg-acid border-3 border-ink rounded-2xl flex items-center justify-center mx-auto shadow-brutal">
                    <CheckCircle2 className="w-8 h-8 text-ink stroke-[2.5]" />
                  </div>
                  <h3 className="font-display font-black text-3xl sm:text-4xl text-ink">
                    THANK YOU FOR REACHING OUT.
                  </h3>
                  <p className="font-body text-base sm:text-lg text-ink/80 max-w-md mx-auto leading-relaxed">
                    Your inquiry has been received. Our team will review your requirements and get in touch with you promptly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        businessName: '',
                        email: '',
                        phone: '',
                        service: 'Website Design & Development',
                        message: '',
                        website: '',
                      });
                    }}
                    className="btn-brutal bg-acid text-ink font-display font-black text-sm px-6 py-3 rounded-lg"
                  >
                    SEND ANOTHER INQUIRY
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Invisible Honeypot to block automated spam bots */}
                  <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                    <label htmlFor="website">Leave this blank</label>
                    <input
                      id="website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono text-sm font-normal text-ink uppercase tracking-wider block mb-2">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full bg-paper border-2 border-ink rounded-lg px-4 py-3 text-base font-body text-ink placeholder-ink/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-acid transition-all"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-sm font-normal text-ink uppercase tracking-wider block mb-2">
                        BUSINESS NAME *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="Enter your company or business name"
                        className="w-full bg-paper border-2 border-ink rounded-lg px-4 py-3 text-base font-body text-ink placeholder-ink/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-acid transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono text-sm font-normal text-ink uppercase tracking-wider block mb-2">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={255}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter your email address"
                        className="w-full bg-paper border-2 border-ink rounded-lg px-4 py-3 text-base font-body text-ink placeholder-ink/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-acid transition-all"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-sm font-normal text-ink uppercase tracking-wider block mb-2">
                        PHONE / WHATSAPP *
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={30}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Enter your contact number"
                        className="w-full bg-paper border-2 border-ink rounded-lg px-4 py-3 text-base font-body text-ink placeholder-ink/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-acid transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-sm font-normal text-ink uppercase tracking-wider block mb-2">
                      WHAT ARE YOU LOOKING FOR?
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-paper border-2 border-ink rounded-lg px-4 py-3 text-base font-body text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-acid transition-all"
                    >
                      <option value="Website Design & Development">Website Design & Development</option>
                      <option value="SEO & Google Optimization">SEO & Google Optimization</option>
                      <option value="Social Media Management">Social Media Management</option>
                      <option value="Meta Ads Management">Meta Ads Management</option>
                      <option value="WhatsApp AI Agent">WhatsApp AI Agent</option>
                      <option value="AI & RAG Systems">AI & RAG Systems</option>
                      <option value="Business Process Automation">Business Process Automation</option>
                      <option value="Lead Management & CRM">Lead Management & CRM</option>
                      <option value="Content Creation & Branding">Content Creation & Branding</option>
                      <option value="Complete Digital Growth Solution">Complete Digital Growth Solution</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-mono text-sm font-normal text-ink uppercase tracking-wider block mb-2">
                      TELL US ABOUT YOUR PROJECT
                    </label>
                    <textarea
                      rows={4}
                      maxLength={3000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your business, requirements and what you would like to achieve. (Optional)"
                      className="w-full bg-paper border-2 border-ink rounded-lg px-4 py-3 text-base font-body text-ink placeholder-ink/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-acid transition-all"
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-3 p-4 bg-ink/5 border border-ink/20 rounded-lg mb-6" role="alert">
                      <AlertCircle className="w-5 h-5 text-ink flex-shrink-0" />
                      <p className="font-body text-base text-ink">{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-brutal w-full py-4 px-8 bg-acid text-ink font-display font-black text-base tracking-wider rounded-xl flex items-center justify-center gap-3 shadow-brutal hover:bg-paper disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-acid"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 stroke-[2.5] animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND PROJECT INQUIRY</span>
                        <Send className="w-4 h-4 stroke-[2.5]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
