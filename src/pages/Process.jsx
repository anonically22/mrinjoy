import { useState, useRef } from 'react';
import { motion as Motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import FAQItem from '../components/FAQItem';
import MaskReveal from '../components/MaskReveal';

const steps = [
  {
    title: 'Initial Consultation',
    desc: 'We begin with a deep dive into your business model, identifying existing intellectual assets and unprotected vulnerabilities.',
    timeline: '1–2 Days',
  },
  {
    title: 'IP Audit & Strategy',
    desc: 'Our team conducts comprehensive prior art, trademark, and novelty searches to assess viability and formulate a robust filing strategy.',
    timeline: '1–2 Weeks',
  },
  {
    title: 'Documentation & Filing',
    desc: 'We draft precise technical specifications, coordinate required NOCs, and submit error-free applications to the respective registries.',
    timeline: '1–3 Weeks',
  },
  {
    title: 'Examination & Response',
    desc: 'We monitor registry feedback, rapidly respond to examination reports, and represent you in hearings to overcome objections.',
    timeline: '6–18 Months',
  },
  {
    title: 'Registration & Protection',
    desc: 'Upon securing the grant or registration certificate, we help you leverage your new monopoly rights for business growth.',
    timeline: 'Varies by IP Type',
  },
  {
    title: 'Ongoing Monitoring',
    desc: 'We actively scan the market for potential infringers and manage your renewal schedules to ensure perpetual protection.',
    timeline: 'Continuous',
  },
];

const faqs = [
  {
    q: 'Will I be kept updated during the long waiting periods?',
    a: 'Yes. We maintain a proactive communication policy. You will receive automated status updates whenever there is a shift in your application status at the registry.',
  },
  {
    q: 'What happens if my application faces an objection?',
    a: 'Objections are common. Our attorneys are highly experienced in drafting strong legal replies and attending hearings to defend your claims and overcome registry rejections.',
  },
  {
    q: 'Do you offer expedited filing?',
    a: 'Yes. For certain categories like patents (specifically for startups or female applicants), the Indian Patent Office allows expedited examination which we can facilitate.',
  },
];

const Process = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (i) => setOpenFaq((p) => (p === i ? null : i));
  const shouldReduceMotion = useReducedMotion();

  const processRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ['start 70%', 'end 30%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-navy min-h-screen"
    >
      <SEOHead
        title="Our Process — MRINJOY Partners"
        description="Learn about our rigorous methodology for securing and enforcing your intellectual property rights."
        path="/process"
      />

      <Section className="min-h-[60vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-blue/25">
        <div className="max-w-4xl">
          <span className="type-eyebrow uppercase block mb-6 text-blue">Methodology</span>
          <MaskReveal as="h1" mode="mount" className="type-display tracking-tight mb-8 text-navy" lines={['Our process.']} />
          <p className="type-lead text-blue max-w-[55ch]">
            A transparent, rigorous, and highly systematic approach to intellectual property protection.
          </p>
        </div>
      </Section>

      {/* ── Timeline ── */}
      <Section className="!py-24 md:!py-32 bg-blue/[0.06] relative">
        <div ref={processRef} className="max-w-5xl mx-auto relative">
          <div className="absolute top-[40px] bottom-[40px] left-[24px] lg:left-1/2 lg:-translate-x-1/2 w-[1px] bg-navy/30">
            <Motion.div className="w-full bg-navy origin-top" style={{ scaleY: shouldReduceMotion ? 1 : lineHeight }} />
          </div>

          <div className="space-y-12 lg:space-y-24 relative z-10">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-0 ${
                  i % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`lg:w-1/2 pl-16 lg:pl-0 ${i % 2 !== 0 ? 'lg:pl-16' : 'lg:pr-16 lg:text-right'}`}>
                  <div className="bg-cream border-t border-navy rounded-[2px] p-8">
                    <span className="type-index text-blue block mb-4">0{i + 1}</span>
                    <h3 className="type-h3 text-navy mb-3">{step.title}</h3>
                    <p className="type-body text-blue mb-5">{step.desc}</p>
                    <div className="inline-flex border border-navy/30 px-3 py-1.5 bg-blue/[0.06] rounded-[2px]">
                      <span className="type-eyebrow text-navy">Timeline: {step.timeline}</span>
                    </div>
                  </div>
                </div>

                <div className="absolute left-[24px] lg:left-1/2 -translate-x-1/2 w-10 h-10 rounded-[2px] bg-cream border border-navy flex items-center justify-center z-20">
                  <div className="w-2.5 h-2.5 bg-navy rounded-[2px]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FAQ Block ── */}
      <Section className="!py-24 md:!py-32 bg-cream border-t border-blue/25">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="type-eyebrow uppercase block mb-6 text-blue">What to Expect</span>
            <MaskReveal as="h2" className="type-h2 mb-6 text-navy" lines={['Process FAQs']} />
            <p className="type-body text-blue max-w-[40ch]">
              Common questions about our timelines, examination reports, and registry communications.
            </p>
          </div>
          <div className="lg:col-span-7">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} isOpen={openFaq === i} onToggle={() => toggleFaq(i)} />
            ))}
            <div className="border-t border-blue/25 w-full" />
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Process;
