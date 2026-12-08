import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { blogPosts } from '../data/blogPosts';
import { SITE_URL, breadcrumbSchema } from '../seo/seoConfig';
import RevealText from '../components/RevealText';

const BlogIndex = () => {
  const shouldReduceMotion = useReducedMotion();

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'IP Insights Blog', url: `${SITE_URL}/blog` },
  ]);

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream min-h-screen text-navy"
    >
      <SEOHead
        title="Intellectual Property Blog & Legal Insights | MRINJOY Partners"
        description="Read the latest articles, legal updates, and strategic insights on Trademark, Patent, and Copyright laws in India."
        path="/blog"
        jsonLd={[breadcrumbs]}
      />

      <Section className="min-h-[50vh] flex flex-col justify-end relative !pt-36 !pb-20 border-b border-sand">
        <div className="max-w-4xl">
          <span className="type-eyebrow uppercase block mb-6 text-blue">IP Insights</span>
          <RevealText
            as="h1"
            mode="mount"
            className="type-display tracking-tight mb-8 text-navy"
            lines={[
              <span key="dist">
                Legal Strategy. <span className="type-display-accent">Distilled.</span>
              </span>,
            ]}
          />
          <p className="type-lead text-blue max-w-[55ch]">
            Insights and updates on Trademark Registration, Patent Prosecution, and IP Litigation across India.
          </p>
        </div>
      </Section>

      <Section className="!py-24 bg-sand">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group block h-full bg-cream border-t border-navy rounded-[2px] p-8 md:p-10 hover:border-blue transition-colors duration-300"
            >
              <div className="flex items-center gap-4 text-blue type-index mb-5">
                <span className="flex items-center gap-2">
                  <Calendar size={14} /> {post.publishDate}
                </span>
                <span>·</span>
                <span className="flex items-center gap-2">
                  <Clock size={14} /> {post.readingTime}
                </span>
              </div>

              <h2 className="type-h2 text-[28px] md:text-[32px] text-navy leading-[1.2] mb-4 group-hover:text-blue transition-colors duration-300">
                {post.title}
              </h2>

              <p className="type-body text-blue mb-6 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-2 type-ui text-navy">
                Read Article <ChevronRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </Motion.main>
  );
};

export default BlogIndex;
