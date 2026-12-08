import PracticeAreaLayout from '../layouts/PracticeAreaLayout';

const IPConsultation = () => {
  return (
    <PracticeAreaLayout
      slug="ip-consultation"
      eyebrow="IP Consultation"
      headline="Strategic IP Consultation"
      tagline="Get business-first IP audits, portfolio structuring, growth strategy planning, and licensing advisory."
      overview="Intellectual Property is not just a legal requirement; it's a critical business asset. Our consultation services bridge the gap between legal protection and business strategy. We help you identify hidden IP assets, audit existing portfolios for gaps, and develop monetization strategies that align with your commercial goals."
      benefits={[
        { title: 'Asset Identification', desc: 'Uncover hidden IP within your business processes and products.' },
        { title: 'Risk Mitigation', desc: 'Identify potential infringement risks before launching new products.' },
        { title: 'Portfolio Optimization', desc: 'Streamline your existing IP portfolio to reduce maintenance costs.' },
        { title: 'Commercialization Strategy', desc: 'Develop licensing and franchising models to generate revenue.' }
      ]}
      process={[
        { title: 'Discovery Session', desc: 'An in-depth review of your business model, products, and existing IP.' },
        { title: 'Comprehensive Audit', desc: 'We conduct a full IP audit to identify gaps, risks, and opportunities.' },
        { title: 'Strategy Formulation', desc: 'Developing a customized IP roadmap aligned with your business objectives.' },
        { title: 'Implementation Support', desc: 'Assistance with filing, enforcement, and negotiation of IP agreements.' }
      ]}
      timelineCost={{
        timeline: 'Flexible Engagements',
        cost: 'Shared after initial discussion'
      }}
      documents={[
        'Existing IP Registration Certificates (if any)',
        'Business Plan or Pitch Deck',
        'Details of Key Products/Services',
        'Current Contracts and NDAs'
      ]}
      faqs={[
        { q: 'Do I need an IP consultation if I am just starting out?', a: 'Yes, early IP strategy prevents costly mistakes, such as adopting an infringing brand name or losing patent rights due to public disclosure.' },
        { q: 'Can you help negotiate licensing agreements?', a: 'Absolutely. We draft, review, and negotiate IP licensing and assignment agreements to ensure your interests are protected.' }
      ]}
      relatedServices={[
        { title: 'Trademark Registration', slug: 'trademark', desc: 'Register the brand assets identified during the audit.' },
        { title: 'Patent Filing', slug: 'patent', desc: 'Secure patents for the technical innovations uncovered.' }
      ]}
    />
  );
};

export default IPConsultation;
