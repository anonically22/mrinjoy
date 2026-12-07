import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { blogPosts } from '../data/blogPosts';
import { SITE_URL, breadcrumbSchema } from '../seo/seoConfig';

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
      className="bg-cream min-h-screen text-ink"
    >
      <SEOHead
        title="Intellectual Property Blog & Legal Insights | MRINJOY Partners"
        description="Read the latest articles, legal updates, and strategic insights on Trademark, Patent, and Copyright laws in India."
        path="/blog"
        jsonLd={[breadcrumbs]}
      />

      <Section className="min-h-[50vh] flex flex-col justify-end relative !pt-36 !pb-20 border-b border-mist">
        <div className="max-w-4xl">
          <span className="label block mb-6">IP Insights</span>
          <h1 className="font-display font-normal text-[clamp(48px,7vw,96px)] leading-[1.05] tracking-tight mb-8 text-ink">
            Legal Strategy. <span className="italic">Distilled.</span>
          </h1>
          <p className="text-slate text-[18px] md:text-[20px] font-body leading-[1.6] max-w-[55ch]">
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
              className="group block h-full bg-cream border-t border-mist rounded-[2px] p-8 md:p-10 hover:border-slate transition-colors duration-200"
            >
              <div className="flex items-center gap-4 text-slate font-body text-[14px] mb-5">
                <span className="flex items-center gap-2">
                  <Calendar size={14} /> {post.publishDate}
                </span>
                <span>·</span>
                <span className="flex items-center gap-2">
                  <Clock size={14} /> {post.readingTime}
                </span>
              </div>

              <h2 className="font-display font-normal text-[28px] md:text-[32px] text-ink leading-[1.2] mb-4 group-hover:text-slate transition-colors duration-200">
                {post.title}
              </h2>

              <p className="text-slate text-[17px] font-body leading-[1.6] mb-6 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-2 text-[14px] font-medium font-body text-ink">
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
