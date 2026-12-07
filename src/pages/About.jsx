import { motion as Motion, useReducedMotion } from 'framer-motion';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-ink min-h-screen"
    >
      <SEOHead
        title="About Us — MRINJOY Partners"
        description="Learn about MRINJOY Partners, our mission, values, and why we are India's trusted Intellectual Property Law Firm."
        path="/about"
      />

      {/* ── Section 1: Hero ── */}
      <Section className="min-h-[65vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-mist">
        <div className="max-w-4xl">
          <span className="label block mb-6">About MRINJOY Partners</span>
          <h1 className="font-display font-normal text-[clamp(48px,7vw,96px)] leading-[1.05] tracking-tight mb-8 text-ink">
            Who We Are.
          </h1>
          <p className="text-slate text-[18px] md:text-[20px] font-body leading-[1.6] max-w-[55ch]">
            Founded in 2022, MRINJOY Partners was established with a singular focus: to provide aggressive, business-first intellectual property protection for India&apos;s rapidly growing ecosystem of startups, creators, and enterprises.
          </p>
        </div>
      </Section>

      {/* ── Section 2: Mission ── */}
      <Section className="!py-24 md:!py-32 bg-sand border-b border-mist">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-6">
            <span className="label block mb-6">Our Mission</span>
            <blockquote className="font-display italic font-normal text-[32px] md:text-[44px] leading-[1.15] text-ink">
              &ldquo;To make world-class intellectual property protection accessible, strategic, and uncompromising.&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-cream border-t border-mist rounded-[2px] p-8 md:p-12 space-y-6 text-slate text-[17px] leading-[1.65] font-body">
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
          <span className="label block mb-4">Core Principles</span>
          <h2 className="font-display font-normal text-[clamp(32px,4vw,52px)] leading-[1.1] text-ink">
            Our Values
          </h2>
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
              <span className="font-body text-[14px] font-medium text-slate mb-6 block">0{i + 1}</span>
              <h3 className="font-display font-normal text-[26px] text-ink mb-4">{v.title}</h3>
              <p className="text-slate text-[17px] font-body leading-[1.6]">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 4: Developer & IP Background ── */}
      <Section className="!py-24 md:!py-32 bg-sand border-t border-mist">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <span className="label block mb-6">Development &amp; IP</span>
            <h2 className="font-display font-normal text-[clamp(32px,4vw,48px)] leading-[1.1] mb-6 text-ink">
              Engineering meets <span className="italic">Legal Acumen.</span>
            </h2>
            <p className="text-slate text-[17px] font-body leading-[1.6] mb-8">
              At MRINJOY Partners, our digital presence is crafted by an engineer with firsthand experience inside the Indian Intellectual Property Office. This unique blend ensures our systems are as legally sound as they are technologically advanced.
            </p>
            <ul className="space-y-3">
              {[
                'Former IP Intern at O/o CGPDTM, Kolkata',
                'Exposure to IPR Law & Trademark Analysis',
                'Published Researcher on IPR Fundamentals',
                'Full-Stack Dev & Machine Learning Engineer',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-[16px] font-body text-ink">
                  <span className="w-1.5 h-1.5 bg-slate rounded-[2px] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-cream border-t border-mist rounded-[2px] p-8 md:p-12 flex flex-col gap-3">
              <span className="font-display font-normal text-[32px] text-ink">Anirbaan Sarkar</span>
              <span className="label block mb-4">Developer &amp; IP Researcher</span>
              <p className="text-slate text-[17px] leading-[1.6] font-body max-w-[50ch] mb-6 border-l-2 border-mist pl-6">
                &ldquo;Building secure, product-first platforms with a deep understanding of the intellectual property frameworks that protect them.&rdquo;
              </p>
              <div>
                <a href="/developer" className="btn-primary">
                  View Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default About;
