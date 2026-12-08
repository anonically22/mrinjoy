import PracticeAreaLayout from '../layouts/PracticeAreaLayout';

const Design = () => {
  return (
    <PracticeAreaLayout
      slug="design"
      eyebrow="Industrial Design Protection"
      headline="Industrial Design Protection"
      tagline="Defend the unique visual appearance, shape, and aesthetic elements of your products with industrial design rights."
      overview="In a crowded market, the visual appeal of a product is often its biggest differentiator. Industrial design registration protects the ornamental or aesthetic aspect of an article—including its shape, configuration, pattern, or color. If a competitor copies the look and feel of your product, a registered design right allows you to take immediate legal action to stop them."
      benefits={[
        { title: 'Visual Exclusivity', desc: 'Ensure no one else can legally manufacture products that look like yours.' },
        { title: 'Commercial Value', desc: 'Aesthetically pleasing designs drive sales; protecting them protects your revenue.' },
        { title: 'Licensing Opportunities', desc: 'License your protected designs to other manufacturers for a royalty.' },
        { title: 'Legal Deterrent', desc: 'A registered design strongly deters counterfeiting and imitation.' }
      ]}
      process={[
        { title: 'Design Novelty Search', desc: 'We conduct a search to ensure your design is novel and has not been previously published.' },
        { title: 'Preparation of Representations', desc: 'We prepare precise technical drawings and representations of the design from all angles.' },
        { title: 'Application Filing', desc: 'Filing the application with the Patent Office along with the necessary forms and fees.' },
        { title: 'Examination & Registration', desc: 'Responding to any defects raised by the examiner and obtaining the final registration certificate.' }
      ]}
      timelineCost={{
        timeline: '6–10 Months',
        cost: 'Shared after initial discussion'
      }}
      documents={[
        'Four copies of the representation of the design (drawings or photographs)',
        'Applicant details (Name, Address, Nationality)',
        'Class under which the design is to be registered',
        'Power of Attorney'
      ]}
      faqs={[
        { q: 'How long is a design registration valid?', a: 'Initially valid for 10 years, and can be extended for an additional 5 years (total 15 years).' },
        { q: 'Can I protect the functional aspects of a product with a design registration?', a: 'No, design registration only protects the aesthetic appearance. Functional aspects must be protected via Patents.' }
      ]}
      relatedServices={[
        { title: 'Patent Filing', slug: 'patent', desc: 'Secure exclusive legal rights for the functional aspects of your product.' },
        { title: 'Trademark Registration', slug: 'trademark', desc: 'Protect the brand name under which you sell the product.' }
      ]}
    />
  );
};

export default Design;
