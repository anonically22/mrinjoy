import { useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { SITE_URL, breadcrumbSchema } from '../seo/seoConfig';
import EditorialIndexRow from '../components/EditorialIndexRow';
import FAQItem from '../components/FAQItem';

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
      className="bg-cream min-h-screen text-ink"
    >
      <SEOHead title={`${eyebrow} — MRINJOY Partners`} description={tagline} path={servicePath} jsonLd={[breadcrumbs, serviceSchema]} />

      {/* Hero Section */}
      <Section className="min-h-[60vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-mist">
        <div className="mb-12">
          <Link to="/practice-areas" className="inline-flex items-center gap-2 label hover:text-ink transition-colors">
            <ArrowLeft size={14} />
            Services
          </Link>
        </div>

        <div className="max-w-4xl">
          <span className="label block mb-6">{eyebrow}</span>
          <h1 className="font-display font-normal text-[clamp(44px,6vw,84px)] leading-[1.05] tracking-tight mb-8 text-ink whitespace-pre-line">
            {headline}
          </h1>
          <p className="text-slate text-[18px] md:text-[20px] font-body leading-[1.6] max-w-[55ch] mb-10">{tagline}</p>
          <Link to="/contact" className="btn-primary">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </Section>

      {/* Main Content */}
      <Section className="!py-24 md:!py-32 bg-sand">
        <div className="max-w-4xl mx-auto space-y-24">
          {overview && (
            <div>
              <span className="label block mb-6">Overview</span>
              <p className="text-[19px] md:text-[21px] font-body text-ink leading-[1.65]">{overview}</p>
            </div>
          )}

          {benefits && (
            <div>
              <span className="label block mb-8">Why it matters</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {benefits.map((benefit, i) => (
                  <div key={i} className="border-t border-mist pt-6">
                    <h3 className="font-display font-normal text-[24px] text-ink mb-3">{benefit.title}</h3>
                    <p className="text-slate text-[17px] font-body leading-[1.6]">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {process && (
            <div>
              <span className="label block mb-10">Our process</span>
              <div>
                {process.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-6 md:gap-10 border-t border-mist py-8 hover:border-slate transition-colors duration-200"
                  >
                    <span className="font-display font-normal text-[36px] text-slate leading-none shrink-0 w-12">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-display font-normal text-[24px] text-ink mb-3">{step.title}</h3>
                      <p className="text-slate text-[17px] font-body leading-[1.6]">{step.desc}</p>
                    </div>
                  </div>
                ))}
                <div className="border-t border-mist w-full" />
              </div>
            </div>
          )}

          {timelineCost && (
            <div>
              <span className="label block mb-6">Timeline and cost</span>
              <div className="bg-cream border-t border-mist rounded-[2px] p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="label mb-3">Estimated timeline</h4>
                    <p className="font-display font-normal text-[28px] text-ink">{timelineCost.timeline}</p>
                  </div>
                  <div>
                    <h4 className="label mb-3">Pricing</h4>
                    <p className="font-display font-normal text-[28px] text-ink">{timelineCost.cost}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {documents && (
            <div>
              <span className="label block mb-6">Required documents</span>
              <ul>
                {documents.map((doc, i) => (
                  <li key={i} className="flex items-center gap-4 text-[17px] text-ink font-body border-t border-mist py-4 last:border-b">
                    <span className="w-1.5 h-1.5 bg-slate rounded-[2px] shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {faqs && (
            <div>
              <span className="label block mb-6">FAQ</span>
              <div>
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={i}
                    faq={faq}
                    index={i}
                    isOpen={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                  />
                ))}
                <div className="border-t border-mist w-full" />
              </div>
            </div>
          )}

          <div className="text-center bg-cream border-t border-mist rounded-[2px] p-10 md:p-14">
            <span className="label block mb-4">Ready to Start?</span>
            <h2 className="font-display font-normal text-[clamp(32px,4vw,44px)] leading-[1.15] mb-8 text-ink">
              Secure Your {eyebrow}
            </h2>
            <Link to="/contact" className="btn-primary">
              Schedule a Free Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Section>

      {relatedServices.length > 0 && (
        <Section className="bg-cream !py-24 border-t border-mist">
          <div className="max-w-5xl mx-auto">
            <span className="label block mb-10">Related practice areas</span>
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
              <div className="border-t border-mist w-full" />
            </div>
          </div>
        </Section>
      )}
    </Motion.main>
  );
};

export default PracticeAreaLayout;
