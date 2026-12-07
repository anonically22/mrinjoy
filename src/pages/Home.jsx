import { useState, useCallback, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, useInView, animate, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { generateFaqSchema, organizationSchema, localBusinessSchema, SITE_URL, legalServiceSchema, breadcrumbSchema } from '../seo/seoConfig';
import EditorialIndexRow from '../components/EditorialIndexRow';
import FAQItem from '../components/FAQItem';

const services = [
  { title: 'Trademark Registration', slug: 'trademark', desc: 'Register and defend your brand name, logo, and identity to build legal brand equity in India.' },
  { title: 'Patent Filing', slug: 'patent', desc: 'Secure exclusive legal rights for your technology inventions and industrial processes.' },
  { title: 'Copyright Registration', slug: 'copyright', desc: 'Protect creative expressions — including software code, writing, and digital artwork.' },
  { title: 'Design Protection', slug: 'design', desc: 'Safeguard the unique visual appearance and industrial shape designs of your products.' },
  { title: 'Web Design & Development', slug: 'web-development', desc: 'Custom tech solutions, high-performance websites, and digital product development.' },
  { title: 'IP Consultation', slug: 'ip-consultation', desc: 'Receive expert advisory on IP audits, portfolio growth, and strategic licensing.' },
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
  <div className="w-full py-5 border-y border-mist overflow-hidden bg-cream relative z-10">
    <div className="marquee-track flex gap-8 whitespace-nowrap text-[14px] font-body font-medium tracking-[0.06em] text-slate">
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
      <span ref={nodeRef} className="block font-display font-normal text-[48px] lg:text-[56px] leading-none text-ink mb-4">
        {shouldReduceMotion ? value : `0${suffix}`}
      </span>
      <span className="label block">{label}</span>
    </div>
  );
};

const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = useCallback((i) => setOpenFaq((p) => (p === i ? null : i)), []);
  const shouldReduceMotion = useReducedMotion();

  const breadcrumbs = breadcrumbSchema([{ name: 'Home', url: SITE_URL }]);

  const processRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ['start 80%', 'end 20%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const lineWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-ink min-h-screen"
    >
      <SEOHead
        title="MRINJOY Partners | Intellectual Property Law Firm"
        description="MRINJOY Partners provides aggressive, business-first IP protection for startups and enterprises across India."
        path="/"
        jsonLd={[organizationSchema, localBusinessSchema, generateFaqSchema(faqs), legalServiceSchema, breadcrumbs]}
      />

      {/* ── HERO ── */}
      <Section className="min-h-[90vh] flex flex-col justify-center relative !pt-36 !pb-20 overflow-hidden">
        <div className="relative z-10 flex flex-col items-start max-w-5xl">
          <span className="label block mb-8">Intellectual Property Law Firm · India</span>

          <h1 className="font-display font-normal text-[clamp(48px,9vw,128px)] leading-[1.0] tracking-tight text-ink mb-8">
            Protecting
            <br />
            What You
            <br />
            Create.
          </h1>

          <p className="text-slate text-[18px] md:text-[20px] font-body leading-[1.6] mb-10 max-w-[55ch]">
            Trademark · Patent · Copyright · Design — across India.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="btn-primary">
              Free Consultation <ArrowRight size={16} />
            </Link>
            <a href="#services" className="btn-outline">
              Explore Services
            </a>
          </div>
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

      {/* ── FEATURED SERVICES (Editorial Index) ── */}
      <Section id="services" className="bg-cream !py-24 md:!py-32">
        <div className="mb-14 flex flex-col items-start gap-4">
          <span className="label block">Services</span>
          <h2 className="font-display font-normal text-[clamp(32px,4vw,52px)] leading-[1.1] text-ink">
            Areas of practice
          </h2>
        </div>

        <div className="flex flex-col">
          {services.map((svc, i) => (
            <EditorialIndexRow
              key={svc.slug}
              number={(i + 1).toString().padStart(2, '0')}
              title={svc.title}
              description={svc.desc}
              to={`/${svc.slug}`}
            />
          ))}
          <div className="border-t border-mist w-full" />
        </div>
      </Section>

      {/* ── WHY CHOOSE US / OUR APPROACH ── */}
      <Section id="why-choose-us" className="bg-sand border-y border-mist">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <span className="label block mb-6">Our approach</span>
            <h2 className="font-display font-normal text-[clamp(32px,4vw,52px)] leading-[1.1] mb-8 text-ink">
              Built for Innovators. Trusted by Businesses.
            </h2>
            <div className="text-slate text-[17px] leading-[1.6] font-body max-w-[60ch]">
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
                  <li key={i} className="flex items-center gap-3 text-ink">
                    <span className="w-1.5 h-1.5 bg-slate rounded-[2px] shrink-0" />
                    <span className="font-body">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-10">
              <Link to="/about" className="btn-outline">
                Learn More About Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-cream border-t border-mist rounded-[2px] p-8 md:p-12">
              <div className="flex flex-col gap-6">
                {['Patent Strategy', 'Trademark Protection', 'Copyright Enforcement', 'IP Litigation'].map((w, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="w-6 h-px bg-mist shrink-0" />
                    <span className="font-display font-normal text-[24px] text-ink">{w}</span>
                  </div>
                ))}
                <div className="mt-6 pt-6 border-t border-mist">
                  <span className="label block">Est. 2022 — Serving clients across India.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── PROCESS SECTION ── */}
      <Section id="process" className="bg-cream overflow-hidden">
        <div className="mb-20 flex flex-col items-start gap-4">
          <span className="label block">Methodology</span>
          <h2 className="font-display font-normal text-[clamp(32px,4vw,52px)] leading-[1.1] text-ink">
            Our process
          </h2>
        </div>

        <div ref={processRef} className="relative max-w-5xl mx-auto">
          {/* Desktop horizontal line */}
          <div className="hidden md:block absolute top-[24px] left-[10%] right-[10%] h-[1px] bg-mist">
            <Motion.div className="h-full bg-slate origin-left" style={{ scaleX: shouldReduceMotion ? 1 : lineWidth }} />
          </div>

          {/* Mobile vertical line */}
          <div className="md:hidden absolute top-[24px] bottom-[10%] left-[24px] w-[1px] bg-mist">
            <Motion.div className="w-full bg-slate origin-top" style={{ scaleY: shouldReduceMotion ? 1 : lineHeight }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative z-10">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-row md:flex-col items-start gap-6 md:gap-0">
                <div className="shrink-0 w-12 h-12 md:mb-8 rounded-[2px] bg-sand border border-mist flex items-center justify-center font-body text-[14px] font-medium text-ink z-10">
                  {s.num}
                </div>
                <div>
                  <h3 className="font-display font-normal text-[24px] text-ink mb-2">{s.title}</h3>
                  <p className="text-slate text-[16px] font-body leading-[1.6] md:pr-4">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FAQ SECTION ── */}
      <Section id="faq" className="bg-sand border-t border-mist">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <span className="label block mb-6">FAQ</span>
            <h2 className="font-display font-normal text-[clamp(32px,4vw,52px)] leading-[1.1] mb-6 text-ink">
              Frequently Asked Questions
            </h2>
            <p className="text-slate text-[17px] font-body leading-[1.6] max-w-[40ch]">
              Find answers to the most common questions about intellectual property protection in India.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="flex flex-col">
              {faqs.map((f, i) => (
                <FAQItem key={i} faq={f} index={i} isOpen={openFaq === i} onToggle={() => toggleFaq(i)} />
              ))}
              <div className="border-t border-mist w-full" />
            </div>
          </div>
        </div>
      </Section>

      {/* ── CONTACT CTA SECTION ── */}
      <Section className="bg-cream border-t border-mist !py-28">
        <div className="max-w-4xl mx-auto text-center">
          <span className="label block mb-6">Ready to Start?</span>
          <h2 className="font-display font-normal text-[clamp(32px,4vw,52px)] leading-[1.1] mb-8 text-ink">
            Protect Your Intellectual Property Today
          </h2>
          <Link to="/contact" className="btn-primary">
            Schedule a Free Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Home;
