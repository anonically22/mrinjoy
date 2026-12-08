import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import MaskReveal from '../components/MaskReveal';
import RollButton from '../components/RollButton';

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-navy min-h-screen"
    >
      <SEOHead
        title="About Us — MRINJOY Partners"
        description="Learn about MRINJOY Partners, our mission, values, and why we are India's trusted Intellectual Property Law Firm."
        path="/about"
      />

      {/* ── Section 1: Hero ── */}
      <Section className="min-h-[65vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-sand">
        <div className="max-w-4xl">
          <span className="type-eyebrow uppercase block mb-6 text-blue">About MRINJOY Partners</span>
          <MaskReveal
            as="h1"
            mode="mount"
            className="type-display tracking-tight mb-8 text-navy"
            lines={[
              <span key="who">
                Who We <span className="type-display-accent">Are.</span>
              </span>,
            ]}
          />
          <p className="type-lead text-blue max-w-[55ch]">
            Founded in 2022, MRINJOY Partners was established with a singular focus: to provide aggressive, business-first intellectual property protection for India&apos;s rapidly growing ecosystem of startups, creators, and enterprises.
          </p>
        </div>
      </Section>

      {/* ── Section 2: Mission (bg-sand: navy text for AA contrast) ── */}
      <Section className="!py-24 md:!py-32 bg-sand border-b border-navy/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-6">
            <span className="type-eyebrow uppercase block mb-6 text-navy">Our Mission</span>
            <blockquote className="font-display italic font-light text-[32px] md:text-[44px] leading-[1.15] text-navy">
              &ldquo;To make world-class intellectual property protection accessible, strategic, and uncompromising.&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-cream border-t border-navy rounded-[2px] p-8 md:p-12 space-y-6 type-body text-blue">
              <p>
                The traditional legal landscape is often fragmented and opaque. Our mission is to bridge the gap between complex IP laws and practical business needs. We don&apos;t just file paperwork; we build impenetrable moats around your commercial assets.
              </p>
              <p>
                From prosecuting intricate software patents to enforcing global trademark rights, we act as a formidable shield for your innovation.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Section 3: Values ── */}
      <Section className="!py-24 md:!py-32 bg-cream">
        <div className="mb-14">
          <span className="type-eyebrow uppercase block mb-4 text-blue">Core Principles</span>
          <MaskReveal as="h2" className="type-h2 text-navy" lines={['Our Values']} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Integrity',
              desc: "Total transparency in counsel, billing, and likelihood of success. We never advise filings that don't serve your commercial goals.",
            },
            {
              title: 'Expertise',
              desc: 'Deep, specialized knowledge of IP law. We focus exclusively on intellectual property so we can be absolute masters of our domain.',
            },
            {
              title: 'Innovation',
              desc: 'We utilize modern tech to streamline our processes, delivering faster turnarounds and more accurate prior art searches.',
            },
          ].map((v, i) => (
            <div key={i} className="editorial-card flex flex-col">
              <span className="type-index text-navy mb-6 block">0{i + 1}</span>
              <h3 className="type-h3 text-navy mb-4">{v.title}</h3>
              <p className="type-body text-navy">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 4: Developer & IP Background (bg-sand: navy text) ── */}
      <Section className="!py-24 md:!py-32 bg-sand border-t border-navy/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <span className="type-eyebrow uppercase block mb-6 text-navy">Development &amp; IP</span>
            <MaskReveal
              as="h2"
              className="type-h2 mb-6 text-navy"
              lines={[
                <span key="eng">
                  Engineering meets <span className="italic">Legal Acumen.</span>
                </span>,
              ]}
            />
            <p className="type-body text-navy mb-8">
              At MRINJOY Partners, our digital presence is crafted by an engineer with firsthand experience inside the Indian Intellectual Property Office. This unique blend ensures our systems are as legally sound as they are technologically advanced.
            </p>
            <ul className="space-y-3">
              {[
                'Former IP Intern at O/o CGPDTM, Kolkata',
                'Exposure to IPR Law & Trademark Analysis',
                'Published Researcher on IPR Fundamentals',
                'Full-Stack Dev & Machine Learning Engineer',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 type-body text-navy">
                  <span className="w-1.5 h-1.5 bg-navy rounded-[2px] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-cream border-t border-navy rounded-[2px] p-8 md:p-12 flex flex-col gap-3">
              <span className="type-h3 text-[30px] text-navy">Anirbaan Sarkar</span>
              <span className="type-eyebrow uppercase block mb-4 text-blue">Developer &amp; IP Researcher</span>
              <p className="type-body text-blue max-w-[50ch] mb-6 border-l-2 border-sand pl-6">
                &ldquo;Building secure, product-first platforms with a deep understanding of the intellectual property frameworks that protect them.&rdquo;
              </p>
              <div>
                <RollButton to="/developer" variant="primary">
                  View Portfolio <ArrowUpRight size={16} />
                </RollButton>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default About;
