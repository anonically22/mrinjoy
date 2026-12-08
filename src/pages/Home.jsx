import { useState, useCallback, useRef, useEffect } from 'react';
import { motion as Motion, useInView, animate, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { generateFaqSchema, organizationSchema, localBusinessSchema, SITE_URL, legalServiceSchema, websiteSchema, breadcrumbSchema } from '../seo/seoConfig';
import PracticeCard from '../components/PracticeCard';
import FAQItem from '../components/FAQItem';
import MaskReveal from '../components/MaskReveal';
import RollButton from '../components/RollButton';
import CornerMarkers from '../components/CornerMarkers';
import LinkUnderline from '../components/LinkUnderline';
import HeroSection from '../components/HeroSection';
import ProcessSection from '../components/ProcessSection';

const services = [
  {
    title: 'Trademark Registration',
    slug: 'trademark',
    subServices: ['Clearance Search', 'Registry Filing & Reply', 'Opposition & Renewal'],
  },
  {
    title: 'Patent Filing',
    slug: 'patent',
    subServices: ['Prior Art Search', 'Specification Drafting', 'FER & Hearing Prosecution'],
  },
  {
    title: 'Copyright Registration',
    slug: 'copyright',
    subServices: ['Software Source Code', 'Literary & Creative Works', 'Licensing & Enforcement'],
  },
  {
    title: 'Design Protection',
    slug: 'design',
    subServices: ['Novelty Search', 'Visual Representations', 'Industrial Design Rights'],
  },
  {
    title: 'Web Design & Development',
    slug: 'web-development',
    subServices: ['Digital Storefronts', 'Performance & SEO', 'Compliance Architecture'],
  },
  {
    title: 'IP Consultation',
    slug: 'ip-consultation',
    subServices: ['Portfolio Audits', 'Commercialization Strategy', 'Licensing Advisory'],
  },
];

const faqs = [
  { q: 'How long does trademark registration take in India?', a: 'Typically 18–24 months from filing to registration, depending on objections and opposition.' },
  { q: 'What is the difference between a trademark and a copyright?', a: 'Trademarks protect brand identity (names, logos, slogans). Copyrights protect original creative works (art, writing, music, code). Both are forms of IP but cover different assets.' },
  { q: 'Do I need a lawyer to file a patent in India?', a: 'While self-filing is possible, a patent attorney significantly improves the quality and scope of claims, reducing chances of rejection.' },
  { q: 'Can I trademark a logo that\'s similar to an existing one?', a: 'No — a trademark search is conducted before filing to identify conflicts. We handle this as part of our trademark service.' },
  { q: 'What happens if someone infringes on my registered trademark?', a: 'You have legal grounds to send a cease & desist, file for injunction, and claim damages. MRINJOY handles enforcement cases.' },
];

const TickerMarquee = () => (
  <div className="w-full py-5 border-y border-blue/25 overflow-hidden bg-cream relative z-10">
    <div className="marquee-track flex gap-8 whitespace-nowrap type-eyebrow text-blue">
      {[...Array(4)].map((_, i) => (
        <span key={i}>
          Trademark Registration · Patent Filing · Copyright Protection · Design IP · Web Development · IP Consultation ·{' '}
        </span>
      ))}
    </div>
  </div>
);

const AnimatedCounter = ({ value, label }) => {
  const nodeRef = useRef(null);
  const inViewRef = useRef(null);
  const isInView = useInView(inViewRef, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const numMatch = value.match(/\d+/);
  const targetNum = numMatch ? parseInt(numMatch[0], 10) : 0;
  const suffix = value.replace(/\d+/g, '');

  useEffect(() => {
    if (!isInView || !nodeRef.current) return;
    if (shouldReduceMotion) {
      nodeRef.current.textContent = targetNum + suffix;
      return;
    }
    const controls = animate(0, targetNum, {
      duration: 0.9,
      ease: 'easeOut',
      onUpdate(v) {
        if (nodeRef.current) {
          nodeRef.current.textContent = Math.round(v) + suffix;
        }
      },
    });
    return () => controls.stop();
  }, [isInView, targetNum, suffix, shouldReduceMotion]);

  return (
    <div ref={inViewRef} className="stat-card text-left">
      <span aria-hidden="true" className="stat-card-fill" />
      <div className="relative z-10">
        <span ref={nodeRef} className="stat-card-value block font-display font-bold text-[48px] lg:text-[56px] leading-none mb-4">
          {shouldReduceMotion ? value : `0${suffix}`}
        </span>
        <span className="stat-card-label type-eyebrow block">{label}</span>
      </div>
    </div>
  );
};

const Home = ({ start = true }) => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = useCallback((i) => setOpenFaq((p) => (p === i ? null : i)), []);

  const breadcrumbs = breadcrumbSchema([{ name: 'Home', url: SITE_URL }]);

  return (
    <Motion.main
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="bg-cream text-navy min-h-screen"
    >
      <SEOHead
        title="MRINJOY Partners | Intellectual Property Law Firm"
        description="MRINJOY Partners provides aggressive, business-first IP protection for startups and enterprises across India."
        path="/"
        jsonLd={[organizationSchema, localBusinessSchema, generateFaqSchema(faqs), legalServiceSchema, websiteSchema, breadcrumbs]}
      />

      {/* ── HERO ── */}
      <HeroSection
        start={start}
        actions={
          <>
            <RollButton to="/contact" variant="primary">
              Book Consultation <ArrowUpRight size={16} />
            </RollButton>
            <RollButton href="#services" variant="outline">
              Explore Services <ArrowUpRight size={16} />
            </RollButton>
          </>
        }
      />

      {/* Practice-name strip centered to hero width */}
      <div className="bg-cream border-t border-blue/25">
        <div className="wrap py-5 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {services.map((svc) => (
            <LinkUnderline key={svc.slug} to={`/${svc.slug}`} className="type-ui text-blue hover:text-navy">
              {svc.title}
            </LinkUnderline>
          ))}
        </div>
      </div>

      <TickerMarquee />

      {/* ── STATS ── */}
      <Section className="!py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { val: '100+', lbl: 'Clients Served' },
            { val: '4+', lbl: 'Years of Excellence' },
            { val: '500+', lbl: 'Cases Handled' },
            { val: '6+', lbl: 'States Covered' },
          ].map((s, i) => (
            <AnimatedCounter key={i} value={s.val} label={s.lbl} />
          ))}
        </div>
      </Section>

      {/* ── FEATURED SERVICES (Staggered PracticeCard Grid) ── */}
      <Section id="services" className="bg-cream relative !py-24 md:!py-32">
        <CornerMarkers tone="navy" />
        <div className="mb-14 flex flex-col items-start gap-4">
          <span className="type-eyebrow block text-blue">Services</span>
          <MaskReveal as="h2" className="type-h2 text-navy" lines={['Areas of practice']} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {services.map((svc, i) => (
            <div key={svc.slug} className={i % 2 === 1 ? 'md:mt-10' : ''}>
              <PracticeCard
                number={(i + 1).toString().padStart(2, '0')}
                title={svc.title}
                subServices={svc.subServices}
                to={`/${svc.slug}`}
              />
            </div>
          ))}
        </div>
      </Section>

      {/* ── OUR APPROACH ── */}
      <Section id="why-choose-us" className="bg-cream relative border-t border-blue/25">
        <CornerMarkers tone="navy" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <span className="type-eyebrow block mb-6 text-blue">Our approach</span>
            <MaskReveal
              as="h2"
              className="type-h2 mb-8 text-navy"
              lines={['Built for Innovators.', 'Trusted by Businesses.']}
            />
            <div className="type-body text-navy max-w-[60ch]">
              <p className="mb-6">
                We combine technical expertise with deep legal knowledge to provide comprehensive protection for your most valuable assets. Our approach is aggressive, business-first, and tailored to the unique needs of creators and enterprises.
              </p>
              <ul className="space-y-3">
                {[
                  'Direct Attorney Access',
                  'Engagement Scoped After Discussion',
                  'Proactive Threat Monitoring',
                  'Cross-Disciplinary Technical Team',
                ].map((point, i) => (
                  <li key={i} className="flex items-center gap-3 text-navy">
                    <span className="w-1.5 h-1.5 bg-navy shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-10">
              <RollButton to="/about" variant="outline">
                Learn More About Us <ArrowUpRight size={16} />
              </RollButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-navy text-cream border-t border-navy rounded-none p-8 md:p-12">
              <div className="flex flex-col gap-6">
                {['Patent Strategy', 'Trademark Protection', 'Copyright Enforcement', 'IP Litigation'].map((w, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      className="text-cream/85 shrink-0"
                    >
                      <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2Z" />
                    </svg>
                    <span className="type-h3 text-cream">{w}</span>
                  </div>
                ))}
                <div className="mt-6 pt-6 border-t border-cream/25">
                  <span className="type-eyebrow block text-cream/80">Est. 2022 — Serving clients across India.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── PROCESS SECTION ── */}
      <ProcessSection />

      {/* ── FAQ SECTION ── */}
      <Section id="faq" className="bg-cream border-t border-blue/25">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <span className="type-eyebrow block mb-6 text-blue">FAQ</span>
            <MaskReveal as="h2" className="type-h2 mb-6 text-navy" lines={['Frequently Asked Questions']} />
            <p className="type-body text-blue max-w-[40ch]">
              Find answers to the most common questions about intellectual property protection in India.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="flex flex-col">
              {faqs.map((f, i) => (
                <FAQItem key={i} faq={f} index={i} onNavy={false} isOpen={openFaq === i} onToggle={() => toggleFaq(i)} />
              ))}
              <div className="border-t border-blue/25 w-full" />
            </div>
          </div>
        </div>
      </Section>

      {/* ── CONTACT CTA SECTION ── */}
      <Section className="bg-cream relative border-t border-blue/25 !py-28">
        <CornerMarkers tone="navy" />
        <div className="max-w-4xl mx-auto text-center">
          <span className="type-eyebrow block mb-6 text-blue">Ready to Start?</span>
          <MaskReveal
            as="h2"
            className="type-h2 mb-8 text-navy"
            lines={['Protect Your Intellectual Property Today']}
          />
          <RollButton to="/contact" variant="primary">
            Schedule a Consultation <ArrowUpRight size={16} />
          </RollButton>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Home;
