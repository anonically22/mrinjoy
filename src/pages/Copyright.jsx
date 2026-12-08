import PracticeAreaLayout from '../layouts/PracticeAreaLayout';

const Copyright = () => {
  return (
    <PracticeAreaLayout
      slug="copyright"
      eyebrow="Copyright Registration"
      headline="Copyright Protection for Creators"
      tagline="Safeguard original creative works including software source code, digital assets, literary texts, music, and designs."
      overview="A copyright is a legal right created by the law of a country that grants the creator of an original work exclusive rights for its use and distribution. While copyright exists the moment a work is created, registering it provides a public record and a strong legal foundation for enforcement against piracy and unauthorized use."
      benefits={[
        { title: 'Statutory Protection', desc: 'A registered copyright serves as prima facie evidence of ownership in court.' },
        { title: 'Prevent Piracy', desc: 'Gain the legal authority to issue takedown notices and seek damages for infringement.' },
        { title: 'Monetization', desc: 'License, sell, or transfer your rights to third parties legally and profitably.' },
        { title: 'Global Validity', desc: 'Under the Berne Convention, your Indian copyright is recognized in over 170 countries.' }
      ]}
      process={[
        { title: 'Filing the Application', desc: 'We prepare and file the copyright application with the Registrar of Copyrights.' },
        { title: 'Diary Number & Waiting Period', desc: 'A 30-day mandatory waiting period for any objections to be filed.' },
        { title: 'Examination', desc: 'The Registrar examines the application for discrepancies or objections.' },
        { title: 'Registration & Certificate', desc: 'If no objections are found, the copyright is registered and a certificate is issued.' }
      ]}
      timelineCost={{
        timeline: '6–8 Months',
        cost: 'Shared after initial discussion'
      }}
      documents={[
        'Copies of the Work (e.g., source code, manuscript)',
        'Applicant ID Proof',
        'No Objection Certificate (NOC) if applicant is not the author',
        'Form XIV and Statement of Particulars'
      ]}
      faqs={[
        { q: 'Can I copyright a software application?', a: 'Yes, software source code and object code can be protected under copyright law as literary works.' },
        { q: 'How long does a copyright last?', a: 'In India, a copyright typically lasts for the lifetime of the author plus 60 years.' }
      ]}
      relatedServices={[
        { title: 'Trademark Registration', slug: 'trademark', desc: 'Protect the brand name of your creative works.' },
        { title: 'Design Protection', slug: 'design', desc: 'Protect the physical aesthetic design of your product.' }
      ]}
    />
  );
};

export default Copyright;
