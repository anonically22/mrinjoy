import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { SITE_URL, breadcrumbSchema } from '../seo/seoConfig';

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
      className="bg-cream min-h-screen text-ink"
    >
      <SEOHead
        title={`${serviceName} in ${locationName} | MRINJOY Partners`}
        description={tagline}
        path={servicePath}
        jsonLd={[breadcrumbs, serviceSchema]}
      />

      <Section className="min-h-[60vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-mist">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 label mb-6">
            <MapPin size={14} /> Local Expertise
          </span>
          <h1 className="font-display font-normal text-[clamp(44px,6vw,84px)] leading-[1.05] tracking-tight mb-8 text-ink whitespace-pre-line">
            {serviceName} in {locationName}
          </h1>
          <p className="text-slate text-[18px] md:text-[20px] font-body leading-[1.6] max-w-[55ch] mb-10">{tagline}</p>
          <Link to="/contact" className="btn-primary">
            Book a Local Consultation
          </Link>
        </div>
      </Section>

      <Section className="!py-24 bg-sand">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span className="label block mb-6">Overview</span>
            <p className="text-slate text-[17px] font-body leading-[1.65]">{description}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-cream border-t border-mist rounded-[2px] p-8 md:p-10">
              <span className="label block mb-6">Key Benefits in {locationName}</span>
              <ul className="space-y-4">
                {benefits.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 border-l-2 border-mist pl-5 py-1">
                    <span className="font-display font-normal text-[20px] text-ink">{item}</span>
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
