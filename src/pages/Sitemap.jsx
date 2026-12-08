import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import MaskReveal from '../components/MaskReveal';
import LinkUnderline from '../components/LinkUnderline';
import { blogPosts } from '../data/blogPosts';
import { Link } from 'react-router-dom';

const directoryGroups = [
  {
    heading: 'Practice Areas',
    links: [
      { label: 'All Practice Areas', to: '/practice-areas' },
      { label: 'Trademark Registration', to: '/trademark' },
      { label: 'Patent Filing', to: '/patent' },
      { label: 'Copyright Registration', to: '/copyright' },
      { label: 'Design Protection', to: '/design' },
      { label: 'Web Design & Development', to: '/web-development' },
      { label: 'IP Consultation', to: '/ip-consultation' },
      { label: 'Trademark Registration in Kolkata', to: '/trademark-registration-kolkata' },
    ],
  },
  {
    heading: 'Firm & Resources',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Our Process', to: '/process' },
      { label: 'Insights & Blog', to: '/blog' },
      { label: 'Frequently Asked Questions', to: '/faq' },
      { label: 'Contact', to: '/contact' },
      { label: 'Developer & Site Credits', to: '/developer' },
      { label: 'Manage Portal', href: 'https://work.mrinjoypartners.in/', external: true },
    ],
  },
  {
    heading: 'Legal & Technical',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Cookie Policy', to: '/cookie-policy' },
      { label: 'Terms of Use', to: '/terms-of-service' },
      { label: 'Legal Disclaimer', to: '/disclaimer' },
      { label: 'XML Sitemap', href: '/sitemap.xml', external: true },
    ],
  },
];

const Sitemap = () => {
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
        title="Sitemap — MRINJOY Partners"
        description="Complete directory of practice areas, firm resources, insights, and legal policies on MRINJOY Partners."
        path="/sitemap"
      />

      <Section className="!pt-36 !pb-16 border-b border-blue/25">
        <LinkUnderline to="/" className="mb-10 type-eyebrow uppercase text-blue hover:text-navy">
          <ArrowLeft size={14} className="inline mr-1" /> Back to Home
        </LinkUnderline>

        <div className="max-w-4xl">
          <span className="type-eyebrow uppercase block mb-4 text-blue">Directory</span>
          <MaskReveal
            as="h1"
            mode="mount"
            className="type-display tracking-tight mb-6 text-navy"
            lines={[
              <span key="map">
                Site <span className="type-display-accent">Map.</span>
              </span>,
            ]}
          />
          <p className="type-lead text-blue max-w-[52ch]">
            A structured index of all practice areas, firm pages, published insights, and legal notices.
          </p>
        </div>
      </Section>

      <Section className="!py-20 bg-blue/[0.06]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {directoryGroups.map((group) => (
            <div key={group.heading}>
              <h2 className="type-eyebrow text-blue mb-6">{group.heading}</h2>
              <ul className="border-t border-blue/25">
                {group.links.map((item) => (
                  <li key={item.label} className="border-b border-blue/25">
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-3.5 text-navy hover:text-blue transition-colors type-ui"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={15} className="shrink-0 opacity-70 group-hover:opacity-100" />
                      </a>
                    ) : (
                      <Link
                        to={item.to}
                        className="group flex items-center justify-between py-3.5 text-navy hover:text-blue transition-colors type-ui"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={15} className="shrink-0 opacity-70 group-hover:opacity-100" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t border-blue/25">
          <h2 className="type-eyebrow text-blue mb-6">Published Articles</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-blue/25">
            {blogPosts.map((post) => (
              <li key={post.id} className="border-b border-blue/25">
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex items-center justify-between gap-4 py-4 text-navy hover:text-blue transition-colors type-ui"
                >
                  <span>{post.title}</span>
                  <ArrowUpRight size={15} className="shrink-0 opacity-70 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Sitemap;
