import { useState, useCallback, useRef, useEffect } from 'react';
import { motion as Motion, useInView, animate, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { generateFaqSchema, organizationSchema, localBusinessSchema, SITE_URL, legalServiceSchema, breadcrumbSchema } from '../seo/seoConfig';
import PracticeCard from '../components/PracticeCard';
import FAQItem from '../components/FAQItem';
import MaskReveal from '../components/MaskReveal';
import RollButton from '../components/RollButton';
import CornerMarkers from '../components/CornerMarkers';
import LinkUnderline from '../components/LinkUnderline';

const EASE = [0.22, 1, 0.36, 1];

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

const steps = [
  { num: '01', title: 'Consultation', desc: 'Understanding your IP landscape, goals, and objectives.' },
  { num: '02', title: 'Evaluation', desc: 'Comprehensive review and formulating a strategy.' },
  { num: '03', title: 'Filing', desc: 'Documentation, submissions, and legal proceedings.' },
  { num: '04', title: 'Protection', desc: 'Ongoing monitoring, enforcement, and threat detection.' },
];

const faqs = [
  { q: 'How long does trademark registration take in India?', a: 'Typically 18–24 months from filing to registration, depending on objections and opposition.' },
  { q: 'What is the difference between a trademark and a copyright?', a: 'Trademarks protect brand identity (names, logos, slogans). Copyrights protect original creative works (art, writing, music, code). Both are forms of IP but cover different assets.' },
  { q: 'Do I need a lawyer to file a patent in India?', a: 'While self-filing is possible, a patent attorney significantly improves the quality and scope of claims, reducing chances of rejection.' },
  { q: 'Can I trademark a logo that\'s similar to an existing one?', a: 'No — a trademark search is conducted before filing to identify conflicts. We handle this as part of our trademark service.' },
  { q: 'What happens if someone infringes on my registered trademark?', a: 'You have legal grounds to send a cease & desist, file for injunction, and claim damages. MRINJOY handles enforcement cases.' },
];

const TickerMarquee = () => (
  <div className="w-full py-5 border-y border-sand overflow-hidden bg-cream relative z-10">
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
    <div ref={inViewRef} className="editorial-card text-left">
      <span ref={nodeRef} className="block font-display font-bold text-[48px] lg:text-[56px] leading-none text-navy mb-4">
        {shouldReduceMotion ? value : `0${suffix}`}
      </span>
      <span className="type-eyebrow text-navy block">{label}</span>
    </div>
  );
};

const Home = ({ runEntrance = false }) => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = useCallback((i) => setOpenFaq((p) => (p === i ? null : i)), []);
  const shouldReduceMotion = useReducedMotion();
  const saveData = typeof navigator !== 'undefined' && navigator.connection?.saveData;
  const instantHero = !runEntrance || shouldReduceMotion || saveData;

  const breadcrumbs = breadcrumbSchema([{ name: 'Home', url: SITE_URL }]);

  // Hero full-width image parallax
  const heroImgRef = useRef(null);
  const { scrollYProgress: heroImgScroll } = useScroll({
    target: heroImgRef,
    offset: ['start end', 'end start'],
  });
  const heroImgY = useTransform(heroImgScroll, [0, 1], ['-8%', '0%']);

  // Process timeline scroll setup
  const processRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ['start 80%', 'end 20%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const lineWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <Motion.main
      initial={instantHero ? { opacity: 0 } : { opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: instantHero ? 0.2 : 0 }}
      className="bg-cream text-navy min-h-screen"
    >
      <SEOHead
        title="MRINJOY Partners | Intellectual Property Law Firm"
        description="MRINJOY Partners provides aggressive, business-first IP protection for startups and enterprises across India."
        path="/"
        jsonLd={[organizationSchema, localBusinessSchema, generateFaqSchema(faqs), legalServiceSchema, breadcrumbs]}
      />

      {/* ── HERO (newplan4 Phase 3 entrance) ── */}
      <Section className="min-h-[92vh] flex flex-col justify-center relative !pt-32 !pb-20 overflow-hidden">
        <CornerMarkers tone="navy" />

        <div className="relative z-10 w-full">
          <span className="type-eyebrow block mb-8 text-blue">Intellectual Property Law Firm · India</span>

          {/* Four headline parts: top left, top right, bottom left, bottom right */}
          {/* 1.7–2.7s rise; 2.7–3.4s hold; 3.4–4.3s travel inward around slit-revealed hero image */}
          <h1 className="sr-only">Protecting What You Create.</h1>

          <div aria-hidden="true" className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
            {/* Top Left */}
            <Motion.div
              className="md:col-span-6 overflow-hidden pb-2 -mb-2"
              initial={instantHero ? { x: 0 } : { x: 0 }}
              animate={instantHero ? { x: 0 } : { x: 12 }}
              transition={{ delay: 3.4, duration: 0.9, ease: EASE }}
            >
              <Motion.span
                initial={instantHero ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={instantHero ? { duration: 0.2 } : { delay: 1.7, duration: 0.45, ease: EASE }}
                className="block type-display text-navy"
              >
                Protecting
              </Motion.span>
            </Motion.div>

            {/* Top Right */}
            <Motion.div
              className="md:col-span-6 md:text-right overflow-hidden pb-2 -mb-2"
              initial={instantHero ? { x: 0 } : { x: 0 }}
              animate={instantHero ? { x: 0 } : { x: -12 }}
              transition={{ delay: 3.4, duration: 0.9, ease: EASE }}
            >
              <Motion.span
                initial={instantHero ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={instantHero ? { duration: 0.2 } : { delay: 1.95, duration: 0.45, ease: EASE }}
                className="block type-display text-navy"
              >
                What
              </Motion.span>
            </Motion.div>

            {/* Center Full-Width Image: opens from thin vertical slit (3.4–4.3s) + scroll parallax */}
            <div ref={heroImgRef} className="md:col-span-12 my-4 md:my-6 reveal-image-wrap">
              <Motion.div
                initial={
                  instantHero
                    ? { clipPath: 'inset(0% 0% 0% 0%)' }
                    : { clipPath: 'inset(0% 49.5% 0% 49.5%)' }
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={instantHero ? { duration: 0.2 } : { delay: 3.4, duration: 0.9, ease: EASE }}
                className="w-full h-[220px] sm:h-[300px] md:h-[380px] overflow-hidden border border-navy/20"
              >
                <Motion.img
                  src="/hero-architecture.jpg"
                  alt="Travertine architectural colonnade in morning light"
                  style={!shouldReduceMotion ? { y: heroImgY } : undefined}
                  className="w-full h-[116%] object-cover"
                />
              </Motion.div>
            </div>

            {/* Bottom Left */}
            <Motion.div
              className="md:col-span-5 overflow-hidden pb-2 -mb-2"
              initial={instantHero ? { x: 0 } : { x: 0 }}
              animate={instantHero ? { x: 0 } : { x: 12 }}
              transition={{ delay: 3.4, duration: 0.9, ease: EASE }}
            >
              <Motion.span
                initial={instantHero ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={instantHero ? { duration: 0.2 } : { delay: 2.2, duration: 0.45, ease: EASE }}
                className="block type-display text-navy"
              >
                You
              </Motion.span>
            </Motion.div>

            {/* Bottom Right: italic Newsreader with sand band behind lower third */}
            <Motion.div
              className="md:col-span-7 md:text-right overflow-hidden pb-2 -mb-2"
              initial={instantHero ? { x: 0 } : { x: 0 }}
              animate={instantHero ? { x: 0 } : { x: -12 }}
              transition={{ delay: 3.4, duration: 0.9, ease: EASE }}
            >
              <Motion.span
                initial={instantHero ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={instantHero ? { duration: 0.2 } : { delay: 2.45, duration: 0.45, ease: EASE }}
                className="block type-display text-navy"
              >
                <span className="type-display-accent">Create.</span>
              </Motion.span>
            </Motion.div>
          </div>

          {/* Lead & Square CTAs with diagonal arrow */}
          <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <p className="type-lead text-blue max-w-[48ch]">
              Trademark · Patent · Copyright · Design — across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <RollButton to="/contact" variant="primary">
                Free Consultation <ArrowUpRight size={16} />
              </RollButton>
              <RollButton href="#services" variant="outline">
                Explore Services <ArrowUpRight size={16} />
              </RollButton>
            </div>
          </div>

          {/* 4.5s: Row of practice names appears */}
          <Motion.div
            initial={instantHero ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={instantHero ? { duration: 0.2 } : { delay: 4.5, duration: 0.35, ease: EASE }}
            className="mt-10 pt-6 border-t border-sand flex flex-wrap gap-x-8 gap-y-3"
          >
            {services.map((svc) => (
              <LinkUnderline key={svc.slug} to={`/${svc.slug}`} className="type-ui text-blue hover:text-navy">
                {svc.title}
              </LinkUnderline>
            ))}
          </Motion.div>
        </div>
      </Section>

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

      {/* ── OUR APPROACH (bg-sand: navy text only for AA contrast) ── */}
      <Section id="why-choose-us" className="bg-sand relative border-y border-navy/20">
        <CornerMarkers tone="navy" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <span className="type-eyebrow block mb-6 text-navy">Our approach</span>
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
                  'Transparent Flat-Fee Pricing',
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
            <div className="bg-cream border-t border-navy rounded-none p-8 md:p-12">
              <div className="flex flex-col gap-6">
                {['Patent Strategy', 'Trademark Protection', 'Copyright Enforcement', 'IP Litigation'].map((w, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="w-6 h-px bg-sand shrink-0" />
                    <span className="type-h3 text-navy">{w}</span>
                  </div>
                ))}
                <div className="mt-6 pt-6 border-t border-sand">
                  <span className="type-eyebrow block text-blue">Est. 2022 — Serving clients across India.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── PROCESS SECTION ── */}
      <Section id="process" className="bg-cream overflow-hidden">
        <div className="mb-20 flex flex-col items-start gap-4">
          <span className="type-eyebrow block text-blue">Methodology</span>
          <MaskReveal as="h2" className="type-h2 text-navy" lines={['Our process']} />
        </div>

        <div ref={processRef} className="relative max-w-5xl mx-auto">
          <div className="hidden md:block absolute top-[24px] left-[10%] right-[10%] h-[1px] bg-sand">
            <Motion.div className="h-full bg-navy origin-left" style={{ scaleX: shouldReduceMotion ? 1 : lineWidth }} />
          </div>

          <div className="md:hidden absolute top-[24px] bottom-[10%] left-[24px] w-[1px] bg-sand">
            <Motion.div className="w-full bg-navy origin-top" style={{ scaleY: shouldReduceMotion ? 1 : lineHeight }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative z-10">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-row md:flex-col items-start gap-6 md:gap-0">
                <div className="shrink-0 w-12 h-12 md:mb-8 rounded-none bg-sand border border-navy flex items-center justify-center type-index text-navy z-10">
                  {s.num}
                </div>
                <div>
                  <h3 className="type-h3 text-navy mb-2">{s.title}</h3>
                  <p className="type-body text-blue md:pr-4">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FAQ SECTION (bg-sand: navy text only for AA contrast) ── */}
      <Section id="faq" className="bg-sand border-t border-navy/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <span className="type-eyebrow block mb-6 text-navy">FAQ</span>
            <MaskReveal as="h2" className="type-h2 mb-6 text-navy" lines={['Frequently Asked Questions']} />
            <p className="type-body text-navy max-w-[40ch]">
              Find answers to the most common questions about intellectual property protection in India.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="flex flex-col">
              {faqs.map((f, i) => (
                <FAQItem key={i} faq={f} index={i} onSand={true} isOpen={openFaq === i} onToggle={() => toggleFaq(i)} />
              ))}
              <div className="border-t border-navy/30 w-full" />
            </div>
          </div>
        </div>
      </Section>

      {/* ── CONTACT CTA SECTION ── */}
      <Section className="bg-cream relative border-t border-sand !py-28">
        <CornerMarkers tone="navy" />
        <div className="max-w-4xl mx-auto text-center">
          <span className="type-eyebrow block mb-6 text-blue">Ready to Start?</span>
          <MaskReveal
            as="h2"
            className="type-h2 mb-8 text-navy"
            lines={['Protect Your Intellectual Property Today']}
          />
          <RollButton to="/contact" variant="primary">
            Schedule a Free Consultation <ArrowUpRight size={16} />
          </RollButton>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Home;
