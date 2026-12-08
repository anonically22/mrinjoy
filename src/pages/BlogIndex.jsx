import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { blogPosts } from '../data/blogPosts';
import { SITE_URL, breadcrumbSchema } from '../seo/seoConfig';
import MaskReveal from '../components/MaskReveal';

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

      <Section className="min-h-[50vh] flex flex-col justify-end relative !pt-36 !pb-20 border-b border-blue/25">
        <div className="max-w-4xl">
          <span className="type-eyebrow block mb-6 text-blue">IP Insights</span>
          <MaskReveal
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

      <Section className="!py-24 bg-blue/[0.06]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group block h-full bg-cream border-t border-navy rounded-none p-8 md:p-10 hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy transition-colors duration-300"
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-4 text-blue type-index">
                  <span className="flex items-center gap-2">
                    <Calendar size={14} /> {post.publishDate}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-2">
                    <Clock size={14} /> {post.readingTime}
                  </span>
                </div>
                {/* Small label appearing on hover / focus */}
                <span className="type-eyebrow text-[11px] bg-navy text-cream px-2.5 py-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200">
                  {post.category || 'Read'}
                </span>
              </div>

              <h2 className="type-h2 text-[28px] md:text-[32px] text-navy leading-[1.2] mb-4 group-hover:text-blue transition-colors duration-300">
                {post.title}
              </h2>

              <p className="type-body text-blue mb-6 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-2 type-ui text-navy">
                Read Article <ArrowUpRight size={15} />
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </Motion.main>
  );
};

export default BlogIndex;
