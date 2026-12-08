import PracticeAreaLayout from '../layouts/PracticeAreaLayout';

const Trademark = () => {
  return (
    <PracticeAreaLayout
      slug="trademark"
      eyebrow="Trademark Registration & Brand Protection"
      headline="Trademark Registration & Brand Protection"
      tagline="Protect your brand identity, logos, and slogans from unauthorized use and active infringement."
      overview="Your brand name is your most valuable asset. Registering a trademark gives you the exclusive legal right to use it nationwide. If you don't actively police your intellectual property, it dilutes over time. Aggressive brand protection maintains the exclusivity and premium value of your brand."
      benefits={[
        { title: 'Exclusive Legal Rights', desc: 'Secure the sole right to operate under your brand name across India.' },
        { title: 'Prevent Copycats', desc: 'Stop competitors from using confusingly similar names and logos.' },
        { title: 'Asset Valuation', desc: 'Registered trademarks are intangible assets that increase your company valuation.' },
        { title: 'Franchise & Licensing', desc: 'Legally license your brand to others and generate royalty revenue.' }
      ]}
      process={[
        { title: 'Comprehensive TM Search', desc: 'We conduct exhaustive searches across the IP India database to ensure your mark is unique and available.' },
        { title: 'Application Filing', desc: 'We draft and file robust applications under the correct classes.' },
        { title: 'Examination & Objection', desc: 'Handling any registry objections or examination reports swiftly with legal arguments.' },
        { title: 'Registration & Protection', desc: 'Upon grant, we monitor for infringement and ensure timely renewals.' }
      ]}
      timelineCost={{
        timeline: '18–24 Months',
        cost: 'Shared after initial discussion'
      }}
      documents={[
        'Logo or Brand Name',
        'Applicant ID Proof',
        'Incorporation Certificate (for companies)',
        'MSME / Start-up Certificate (for fee reduction)'
      ]}
      faqs={[
        { q: 'How long is a trademark valid in India?', a: 'A registered trademark is valid for 10 years from the date of filing. It can be renewed indefinitely for subsequent 10-year periods.' },
        { q: 'Can I use the TM and ® symbols?', a: 'You can use the TM symbol immediately after filing the application. The ® symbol can only be used after the trademark is successfully registered.' }
      ]}
      relatedServices={[
        { title: 'Copyright Registration', slug: 'copyright', desc: 'Protect creative expressions — including software code, writing, and digital artwork.' },
        { title: 'Patent Filing', slug: 'patent', desc: 'Secure exclusive legal rights for your technology inventions and industrial processes.' }
      ]}
    />
  );
};

export default Trademark;
