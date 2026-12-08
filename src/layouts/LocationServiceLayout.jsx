import { motion as Motion, useReducedMotion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { SITE_URL, breadcrumbSchema } from '../seo/seoConfig';
import MaskReveal from '../components/MaskReveal';
import RollButton from '../components/RollButton';

const LocationServiceLayout = ({
  slug,
  serviceName,
  locationName,
  tagline,
  benefits,
  description,
}) => {
  const servicePath = `/${slug}`;
  const shouldReduceMotion = useReducedMotion();

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Locations', url: `${SITE_URL}/locations` },
    { name: `${serviceName} in ${locationName}`, url: `${SITE_URL}${servicePath}` },
  ]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${serviceName} in ${locationName}`,
    description: tagline,
    provider: {
      '@type': 'LegalService',
      name: 'MRINJOY Partners',
      url: SITE_URL,
    },
    areaServed: { '@type': 'City', name: locationName },
    url: `${SITE_URL}${servicePath}`,
  };

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream min-h-screen text-navy"
    >
      <SEOHead
        title={`${serviceName} in ${locationName} | MRINJOY Partners`}
        description={tagline}
        path={servicePath}
        jsonLd={[breadcrumbs, serviceSchema]}
      />

      <Section className="min-h-[60vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-blue/25">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 type-eyebrow uppercase mb-6 text-blue">
            <MapPin size={14} /> Local Expertise
          </span>
          <MaskReveal
            as="h1"
            mode="mount"
            className="type-display tracking-tight mb-8 text-navy"
            lines={[
              <span key="loc">
                {serviceName} in <span className="type-display-accent">{locationName}</span>
              </span>,
            ]}
          />
          <p className="type-lead text-blue max-w-[55ch] mb-10">{tagline}</p>
          <RollButton to="/contact" variant="primary">
            Book a Local Consultation <ArrowUpRight size={16} />
          </RollButton>
        </div>
      </Section>

      <Section className="!py-24 bg-blue/[0.06]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span className="type-eyebrow uppercase block mb-6 text-navy">Overview</span>
            <p className="type-body text-navy">{description}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-cream border-t border-navy rounded-[2px] p-8 md:p-10">
              <span className="type-eyebrow uppercase block mb-6 text-blue">Key Benefits in {locationName}</span>
              <ul className="space-y-4">
                {benefits.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 border-l-2 border-blue/25 pl-5 py-1">
                    <span className="type-h3 text-navy">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default LocationServiceLayout;
