import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { SITE_URL, breadcrumbSchema } from '../seo/seoConfig';
import EditorialIndexRow from '../components/EditorialIndexRow';
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const PracticeAreaLayout = ({ 
  slug,
  eyebrow,
  headline,
  tagline,
  overview,
  benefits,
  process,
  timelineCost,
  documents,
  faqs,
  relatedServices = []
}) => {
  const servicePath = `/${slug}`;
  const [openFaq, setOpenFaq] = useState(null);
  
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Practice Areas', url: `${SITE_URL}/practice-areas` },
    { name: eyebrow, url: `${SITE_URL}${servicePath}` },
  ]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: eyebrow,
    description: tagline,
    provider: {
      '@type': 'LegalService',
      name: 'MRINJOY Partners',
      url: SITE_URL,
    },
    areaServed: { '@type': 'Country', name: 'India' },
    url: `${SITE_URL}${servicePath}`,
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-background min-h-screen text-parchment"
    >
      <SEOHead
        title={`${eyebrow} — MRINJOY Partners`}
        description={tagline}
        path={servicePath}
        jsonLd={[breadcrumbs, serviceSchema]}
      />

      {/* Hero Section */}
      <Section className="min-h-[70vh] flex flex-col justify-center relative !pt-40 !pb-24 overflow-hidden border-b border-gold/20">
        <div className="mb-16 relative z-10">
          <Link to="/practice-areas" className="inline-flex items-center gap-2 label text-xs uppercase tracking-[0.2em] text-gold hover:text-parchment transition-colors font-mono">
            <ArrowLeft size={14} />
            Services
          </Link>
        </div>
        
        <div className="max-w-4xl relative z-10">
          <span className="font-label text-gold block mb-6 text-[11px] uppercase tracking-[0.15em]">{eyebrow}</span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold tracking-tight leading-[1.1] mb-8 font-display text-[56px] md:text-[80px] whitespace-pre-line"
          >
            {headline}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-muted text-[18px] md:text-[22px] font-body leading-[1.8] max-w-[55ch] mb-10"
          >
            {tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <Link to="/contact" className="btn-primary group !px-8 !py-4 text-[12px]">
              GET STARTED <ArrowRight className="ml-2 btn-arrow" size={16} />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* Main Content */}
      <Section className="!py-32 bg-surface relative">
        <div className="max-w-4xl mx-auto space-y-32">
          
          {/* Overview text */}
          {overview && (
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="font-label text-gold block mb-8 text-[11px] uppercase tracking-[0.15em]">Overview</span>
              <p className="text-[20px] md:text-[24px] font-body text-parchment leading-[1.8]">{overview}</p>
            </motion.div>
          )}

          {/* Benefits / Why it matters */}
          {benefits && (
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="font-label text-gold block mb-8 text-[11px] uppercase tracking-[0.15em]">Why It Matters</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {benefits.map((benefit, i) => (
                  <div key={i}>
                    <h3 className="font-display text-[24px] text-parchment mb-4">{benefit.title}</h3>
                    <p className="text-muted text-[16px] font-body leading-[1.8]">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Process (numbered) */}
          {process && (
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="font-label text-gold block mb-12 text-[11px] uppercase tracking-[0.15em]">Our Process</span>
              <div className="space-y-12">
                {process.map((step, i) => (
                  <div key={i} className="flex items-start gap-8 md:gap-12 border-t border-gold/20 pt-10 group hover:border-gold/60 transition-colors duration-500">
                    <span className="font-mono font-bold text-[48px] text-gold/30 leading-none group-hover:text-gold transition-colors duration-500">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-[26px] text-parchment mb-4">{step.title}</h3>
                      <p className="text-muted text-[16px] font-body leading-[1.8] group-hover:text-parchment/80 transition-colors duration-500">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Timeline & Cost */}
          {timelineCost && (
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="font-label text-gold block mb-8 text-[11px] uppercase tracking-[0.15em]">Timeline & Cost</span>
              <div className="glass p-10 md:p-14 border border-gold/20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="font-label text-muted text-[11px] uppercase tracking-[0.15em] mb-4">Estimated Timeline</h4>
                    <p className="font-display text-[28px] text-parchment">{timelineCost.timeline}</p>
                  </div>
                  <div>
                    <h4 className="font-label text-muted text-[11px] uppercase tracking-[0.15em] mb-4">Pricing</h4>
                    <p className="font-display text-[28px] text-parchment">{timelineCost.cost}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Required Documents */}
          {documents && (
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="font-label text-gold block mb-8 text-[11px] uppercase tracking-[0.15em]">Required Documents</span>
              <ul className="space-y-4">
                {documents.map((doc, i) => (
                  <li key={i} className="flex items-center gap-4 text-[18px] text-parchment font-body border-b border-gold/10 pb-4">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                    {doc}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* FAQ */}
          {faqs && (
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="font-label text-gold block mb-8 text-[11px] uppercase tracking-[0.15em]">FAQ</span>
              <div className="border-t border-gold/20">
                {faqs.map((faq, i) => (
                  <div key={i} className="faq-item border-b border-gold/20 group hover:border-gold/60 transition-colors duration-500 w-full text-left">
                    <button className="w-full flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-12 py-8 cursor-pointer" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      <div className="flex-shrink-0 w-8">
                        <span className="font-mono text-[13px] text-muted group-hover:text-gold transition-colors duration-500">
                          {(i + 1).toString().padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex-1 w-full text-left flex flex-col">
                        <div className="flex items-center justify-between w-full">
                          <h3 className={`font-display text-[19px] md:text-[20px] mb-2 transition-colors duration-300 ${openFaq === i ? 'text-gold' : 'text-parchment group-hover:text-gold'}`}>
                            {faq.q}
                          </h3>
                          <div className={`flex-shrink-0 ml-4 transition-transform duration-500 ${openFaq === i ? 'rotate-90' : 'group-hover:translate-x-1'}`}>
                            <ArrowRight size={18} className={openFaq === i ? 'text-gold' : 'text-muted group-hover:text-gold'} />
                          </div>
                        </div>
                        <AnimatePresence initial={false}>
                          {openFaq === i && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                              <p className="pt-2 pb-2 text-[15px] leading-relaxed text-muted font-body max-w-[65ch]">{faq.a}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center bg-background p-16 border border-gold/20">
            <span className="font-label text-gold block mb-6 text-[11px] uppercase tracking-[0.15em]">READY TO START?</span>
            <h2 className="font-display font-bold text-[36px] mb-8 text-parchment">Secure Your {eyebrow}</h2>
            <Link to="/contact" className="btn-primary !px-10 !py-5 text-[13px]">
              SCHEDULE A FREE CONSULTATION <ArrowRight className="ml-2 btn-arrow" size={18} />
            </Link>
          </motion.div>
          
        </div>
      </Section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <Section className="bg-background !py-24 border-t border-gold/20">
          <div className="max-w-5xl mx-auto">
            <span className="font-label text-gold block mb-12 text-[11px] uppercase tracking-[0.15em]">Related Services</span>
            <div className="flex flex-col">
              {relatedServices.map((svc, i) => (
                <EditorialIndexRow
                  key={i}
                  number={(i + 1).toString().padStart(2, '0')}
                  title={svc.title}
                  description={svc.desc}
                  to={`/${svc.slug}`}
                />
              ))}
              <div className="border-t border-gold/20 w-full" />
            </div>
          </div>
        </Section>
      )}

    </motion.main>
  );
};

export default PracticeAreaLayout;
