import { motion as Motion, useReducedMotion } from 'framer-motion';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import EditorialIndexRow from '../components/EditorialIndexRow';
import MaskReveal from '../components/MaskReveal';

const services = [
  {
    title: 'Trademark Registration',
    slug: 'trademark',
    desc: 'Register and protect your brand name, logo, and commercial identity. Prevent unauthorized infringement across all classes in India.',
  },
  {
    title: 'Patent Filing',
    slug: 'patent',
    desc: 'Secure exclusive legal rights for your inventions and technical innovations. Full support from prior art search to grant prosecution.',
  },
  {
    title: 'Copyright Registration',
    slug: 'copyright',
    desc: 'Safeguard original creative works including software source code, digital assets, literary texts, music, and designs.',
  },
  {
    title: 'Design Protection',
    slug: 'design',
    desc: 'Defend the unique visual appearance, shape, and aesthetic elements of your products with industrial design rights.',
  },
  {
    title: 'Brand Protection',
    slug: 'trademark',
    desc: 'Active digital and physical market monitoring, anti-counterfeiting strategies, and decisive cease and desist enforcement.',
  },
  {
    title: 'IP Consultation',
    slug: 'ip-consultation',
    desc: 'Get business-first IP audits, portfolio structuring, growth strategy planning, and licensing advisory.',
  },
];

const PracticeAreas = () => {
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
        title="Practice Areas — Intellectual Property Law Firm"
        description="Explore our specialized intellectual property law practice areas: Trademark, Patent, Copyright, Design, Brand Protection, and IP Consultation across India."
        path="/practice-areas"
      />

      <Section className="min-h-[55vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-blue/25">
        <div className="max-w-4xl mx-auto text-center">
          <span className="type-eyebrow uppercase block mb-6 text-blue">Our Practice</span>
          <MaskReveal
            as="h1"
            mode="mount"
            className="type-display tracking-tight mb-8 text-navy"
            lines={[
              <span key="ae">
                Areas of <span className="type-display-accent">Expertise.</span>
              </span>,
            ]}
          />
          <p className="max-w-[60ch] type-lead text-blue mx-auto">
            MRINJOY Partners offers expert counsel across all core sectors of IP law. We protect creative and industrial assets for startups, established corporations, and independent creators across India.
          </p>
        </div>
      </Section>

      <Section className="bg-cream !py-24">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col">
            {services.map((svc, i) => (
              <EditorialIndexRow
                key={svc.title}
                number={(i + 1).toString().padStart(2, '0')}
                title={svc.title}
                description={svc.desc}
                to={`/${svc.slug}`}
              />
            ))}
            <div className="border-t border-blue/25 w-full" />
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default PracticeAreas;
