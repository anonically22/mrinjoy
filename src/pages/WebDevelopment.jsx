import PracticeAreaLayout from '../layouts/PracticeAreaLayout';

const WebDevelopment = () => {
  return (
    <PracticeAreaLayout
      slug="web-development"
      eyebrow="Tech & Web Development"
      headline="Web Design & Digital Solutions"
      tagline="Custom tech solutions, high-performance websites, and digital product development."
      overview="In today's digital economy, your website is your digital storefront and your most important brand asset. We build high-performance, secure, and aesthetically striking web applications that convert visitors into clients. Our technical solutions are built with a deep understanding of digital IP and data compliance."
      benefits={[
        { title: 'Brand Credibility', desc: 'A premium, custom-designed website establishes immediate trust with your audience.' },
        { title: 'Performance & SEO', desc: 'Blazing fast load times and technical SEO foundations to drive organic traffic.' },
        { title: 'Security & Compliance', desc: 'Built-in security measures and compliance with data privacy regulations.' },
        { title: 'Scalable Architecture', desc: 'Modern tech stacks that grow with your business without technical debt.' }
      ]}
      process={[
        { title: 'Discovery & Strategy', desc: 'Understanding your business goals, target audience, and functional requirements.' },
        { title: 'UI/UX Design', desc: 'Creating wireframes and high-fidelity mockups for your approval.' },
        { title: 'Development', desc: 'Writing clean, optimized code using modern frameworks.' },
        { title: 'Testing & Launch', desc: 'Rigorous QA testing across devices before deploying to production.' }
      ]}
      timelineCost={{
        timeline: '4–8 Weeks',
        cost: 'Shared after initial discussion'
      }}
      documents={[
        'Brand Guidelines (Logo, Colors, Fonts)',
        'Website Content & Copy',
        'High-Resolution Imagery',
        'Domain Access Credentials'
      ]}
      faqs={[
        { q: 'Do you provide ongoing maintenance?', a: 'Yes, we offer ongoing maintenance and support retainers to keep your site secure and up-to-date.' },
        { q: 'Is the website optimized for mobile?', a: 'Absolutely. All our websites are built with a mobile-first approach, ensuring flawless performance across all devices.' }
      ]}
      relatedServices={[
        { title: 'Copyright Registration', slug: 'copyright', desc: 'Protect the source code and digital assets of your new website.' },
        { title: 'IP Consultation', slug: 'ip-consultation', desc: 'Ensure your digital product complies with IP and privacy laws.' }
      ]}
    />
  );
};

export default WebDevelopment;
