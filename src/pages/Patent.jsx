import PracticeAreaLayout from '../layouts/PracticeAreaLayout';

const Patent = () => {
  return (
    <PracticeAreaLayout
      slug="patent"
      eyebrow="Patent Registration"
      headline="Patent Filing & Prosecution"
      tagline="Secure exclusive legal rights for your technology inventions and industrial processes."
      overview="A patent is a powerful legal instrument that grants you a monopoly over your invention for 20 years. Without patent protection, competitors can freely reverse-engineer and commercialize your R&D. We provide end-to-end patent prosecution services from prior-art searches to final grant."
      benefits={[
        { title: '20-Year Monopoly', desc: 'Prevent others from making, using, or selling your invention.' },
        { title: 'Licensing Revenue', desc: 'Generate significant ROI by licensing your patented technology to manufacturers.' },
        { title: 'Market Positioning', desc: 'Establish your company as an innovative market leader.' },
        { title: 'Attract Investors', desc: 'Investors look for strong patent portfolios as a sign of defensibility.' }
      ]}
      process={[
        { title: 'Prior Art Search', desc: 'We conduct a global search to ensure your invention meets the novelty and non-obviousness criteria.' },
        { title: 'Drafting Specifications', desc: 'Our technical experts draft precise provisional or complete specifications with robust claims.' },
        { title: 'Filing & Publication', desc: 'Filing the application with the Indian Patent Office, followed by publication in the official journal.' },
        { title: 'Examination & Grant', desc: 'Responding to First Examination Reports (FER) and attending hearings to secure the grant.' }
      ]}
      timelineCost={{
        timeline: '3–5 Years',
        cost: 'Custom Quote Based on Technology'
      }}
      documents={[
        'Detailed Invention Disclosure',
        'Technical Drawings or Flowcharts',
        'Applicant & Inventor Details',
        'Proof of Right to File (if applicant is not the inventor)'
      ]}
      faqs={[
        { q: 'What is the difference between a provisional and complete specification?', a: 'A provisional specification secures your priority date when the invention is still being finalized. You have 12 months to file the complete specification with full claims.' },
        { q: 'Is a patent granted in India valid worldwide?', a: 'No, patents are territorial. To protect your invention globally, you must file a PCT application or file directly in each target country within 12 months.' }
      ]}
      relatedServices={[
        { title: 'Design Protection', slug: 'design', desc: 'Defend the unique visual appearance and industrial shape designs of your products.' },
        { title: 'Trademark Registration', slug: 'trademark', desc: 'Protect the branding under which you will sell your patented product.' }
      ]}
    />
  );
};

export default Patent;
