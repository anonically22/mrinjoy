import { useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { blogPosts } from '../data/blogPosts';
import { SITE_URL, breadcrumbSchema, organizationSchema } from '../seo/seoConfig';
import MaskReveal from '../components/MaskReveal';
import LinkUnderline from '../components/LinkUnderline';

const BlogPost = () => {
  const { slug } = useParams();
  const shouldReduceMotion = useReducedMotion();

  const post = useMemo(() => blogPosts.find((p) => p.slug === slug), [slug]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const articleUrl = `${SITE_URL}/blog/${post.slug}`;

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Blog', url: `${SITE_URL}/blog` },
    { name: post.title, url: articleUrl },
  ]);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: organizationSchema,
    datePublished: post.publishDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream min-h-screen text-navy"
    >
      <SEOHead title={`${post.title} | MRINJOY Partners`} description={post.excerpt} path={`/blog/${post.slug}`} jsonLd={[breadcrumbs, articleSchema]} />

      <Section className="!pt-36 !pb-12 border-b border-blue/25">
        <div className="max-w-3xl mx-auto">
          <LinkUnderline to="/blog" className="type-eyebrow uppercase text-blue hover:text-navy mb-10">
            <ArrowLeft size={14} className="inline mr-1" /> Back to Insights
          </LinkUnderline>

          <div className="flex flex-wrap items-center gap-4 text-blue type-index mb-6">
            <span className="flex items-center gap-2">
              <Calendar size={14} /> {post.publishDate}
            </span>
            <span>·</span>
            <span className="flex items-center gap-2">
              <Clock size={14} /> {post.readingTime}
            </span>
            <span>·</span>
            <span className="flex items-center gap-2">
              <User size={14} /> {post.author}
            </span>
          </div>

          <MaskReveal
            as="h1"
            mode="mount"
            className="type-h2 text-[clamp(36px,5vw,56px)] tracking-tight mb-8 text-navy"
            lines={[post.title]}
          />
        </div>
      </Section>

      <Section className="!py-16 bg-blue/[0.06]">
        <div className="max-w-3xl mx-auto">
          <div
            className="prose max-w-none font-body text-navy leading-[1.7] text-[17px]
              prose-headings:font-display prose-headings:text-navy prose-headings:font-normal prose-h2:text-[32px] prose-h2:mt-12 prose-h2:mb-6
              prose-p:mb-6 prose-li:mb-2 prose-ul:mb-6 prose-ol:mb-6
              prose-strong:text-navy prose-strong:font-medium
              prose-blockquote:border-l-2 prose-blockquote:border-navy prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-navy"
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/\n/g, '<br />')
                .replace(/## (.*?)<br \/>/g, '<h2>$1</h2>')
                .replace(/> "(.*?)"/g, '<blockquote>"$1"</blockquote>'),
            }}
          />

          <div className="mt-16 pt-10 border-t border-navy/30 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-cream border border-navy/30 rounded-[2px] text-navy type-index">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default BlogPost;
