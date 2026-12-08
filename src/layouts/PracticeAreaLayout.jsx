import { useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { SITE_URL, breadcrumbSchema } from '../seo/seoConfig';
import EditorialIndexRow from '../components/EditorialIndexRow';
import FAQItem from '../components/FAQItem';
import MaskReveal from '../components/MaskReveal';
import RollButton from '../components/RollButton';
import LinkUnderline from '../components/LinkUnderline';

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
  relatedServices = [],
}) => {
  const servicePath = `/${slug}`;
  const [openFaq, setOpenFaq] = useState(null);
  const shouldReduceMotion = useReducedMotion();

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
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream min-h-screen text-navy"
    >
      <SEOHead title={`${eyebrow} — MRINJOY Partners`} description={tagline} path={servicePath} jsonLd={[breadcrumbs, serviceSchema]} />

      {/* Hero Section */}
      <Section className="min-h-[60vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-sand">
        <div className="mb-12">
          <LinkUnderline to="/practice-areas" className="type-eyebrow uppercase text-blue hover:text-navy">
            <ArrowLeft size={14} className="inline mr-1" />
            Services
          </LinkUnderline>
        </div>

        <div className="max-w-4xl">
          <span className="type-eyebrow uppercase block mb-6 text-blue">{eyebrow}</span>
          <MaskReveal
            as="h1"
            mode="mount"
            className="type-display tracking-tight mb-8 text-navy"
            lines={headline.split('\n')}
          />
          <p className="type-lead text-blue max-w-[55ch] mb-10">{tagline}</p>
          <RollButton to="/contact" variant="primary">
            Get Started <ArrowUpRight size={16} />
          </RollButton>
        </div>
      </Section>

      {/* Main Content (bg-sand: navy text for AA contrast) */}
      <Section className="!py-24 md:!py-32 bg-sand">
        <div className="max-w-4xl mx-auto space-y-24">
          {overview && (
            <div>
              <span className="type-eyebrow uppercase block mb-6 text-navy">Overview</span>
              <p className="type-lead text-navy">{overview}</p>
            </div>
          )}

          {benefits && (
            <div>
              <span className="type-eyebrow uppercase block mb-8 text-navy">Why it matters</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {benefits.map((benefit, i) => (
                  <div key={i} className="border-t border-navy/30 pt-6">
                    <h3 className="type-h3 text-navy mb-3">{benefit.title}</h3>
                    <p className="type-body text-navy">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {process && (
            <div>
              <span className="type-eyebrow uppercase block mb-10 text-navy">Our process</span>
              <div>
                {process.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-6 md:gap-10 border-t border-navy/30 py-8 hover:border-navy transition-colors duration-200"
                  >
                    <span className="type-index text-navy leading-none shrink-0 w-12 pt-2">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="type-h3 text-navy mb-3">{step.title}</h3>
                      <p className="type-body text-navy">{step.desc}</p>
                    </div>
                  </div>
                ))}
                <div className="border-t border-navy/30 w-full" />
              </div>
            </div>
          )}

          {timelineCost && (
            <div>
              <span className="type-eyebrow uppercase block mb-6 text-navy">Timeline and cost</span>
              <div className="bg-cream border-t border-navy rounded-[2px] p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="type-eyebrow uppercase text-blue mb-3">Estimated timeline</h4>
                    <p className="type-h3 text-navy">{timelineCost.timeline}</p>
                  </div>
                  <div>
                    <h4 className="type-eyebrow uppercase text-blue mb-3">Pricing</h4>
                    <p className="type-h3 text-navy">{timelineCost.cost}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {documents && (
            <div>
              <span className="type-eyebrow uppercase block mb-6 text-navy">Required documents</span>
              <ul>
                {documents.map((doc, i) => (
                  <li key={i} className="flex items-center gap-4 type-body text-navy border-t border-navy/30 py-4 last:border-b">
                    <span className="w-1.5 h-1.5 bg-navy rounded-[2px] shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {faqs && (
            <div>
              <span className="type-eyebrow uppercase block mb-6 text-navy">FAQ</span>
              <div>
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={i}
                    faq={faq}
                    index={i}
                    onSand={true}
                    isOpen={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                  />
                ))}
                <div className="border-t border-navy/30 w-full" />
              </div>
            </div>
          )}

          <div className="text-center bg-cream border-t border-navy rounded-none p-10 md:p-14">
            <span className="type-eyebrow uppercase block mb-4 text-blue">Ready to Start?</span>
            <MaskReveal as="h2" className="type-h2 mb-8 text-navy" lines={[`Secure Your ${eyebrow}`]} />
            <RollButton to="/contact" variant="primary">
              Schedule a Free Consultation <ArrowUpRight size={16} />
            </RollButton>
          </div>
        </div>
      </Section>

      {relatedServices.length > 0 && (
        <Section className="bg-cream !py-24 border-t border-sand">
          <div className="max-w-5xl mx-auto">
            <span className="type-eyebrow uppercase block mb-10 text-blue">Related practice areas</span>
            <div className="flex flex-col">
              {relatedServices.map((svc, i) => (
                <EditorialIndexRow
                  key={svc.slug}
                  number={(i + 1).toString().padStart(2, '0')}
                  title={svc.title}
                  description={svc.desc}
                  to={`/${svc.slug}`}
                />
              ))}
              <div className="border-t border-sand w-full" />
            </div>
          </div>
        </Section>
      )}
    </Motion.main>
  );
};

export default PracticeAreaLayout;
