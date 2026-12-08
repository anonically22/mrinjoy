import { useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Search } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { generateFaqSchema } from '../seo/seoConfig';
import FAQItem from '../components/FAQItem';
import MaskReveal from '../components/MaskReveal';

const faqCategories = [
  {
    category: 'Trademark FAQs',
    questions: [
      { q: 'How long does trademark registration take in India?', a: 'Under the current system, a straightforward trademark application without objections or oppositions takes approximately 6 to 12 months for the registration certificate to be issued.' },
      { q: 'Can I trademark a logo that is similar to an existing one?', a: 'No. The Trademark Registry will object under Section 11 of the Trade Marks Act, 1999, if your mark is identical or deceptively similar to an earlier mark in the same class.' },
      { q: 'What is the difference between TM and ® symbols?', a: 'TM denotes that an application is pending or you are claiming rights to an unregistered mark. ® can only be used legally once the trademark is officially registered by the registry.' },
      { q: 'How long is a trademark valid for?', a: 'A trademark is valid for 10 years from the date of application. It can be renewed indefinitely for successive 10-year periods.' },
      { q: 'Do I need to file in multiple classes?', a: 'If your business provides goods or services that span across multiple NICE classification categories, filing in all relevant classes provides maximum protection.' },
      { q: 'What happens if someone infringes my registered trademark?', a: 'Registration grants you the statutory right to sue for infringement. You can seek an injunction, claim damages, and even demand the destruction of infringing goods.' },
    ],
  },
  {
    category: 'Patent FAQs',
    questions: [
      { q: 'Do I need a lawyer to file a patent in India?', a: 'While you can file independently, a registered patent agent or attorney significantly improves the technical claim drafting, ensuring your patent is robust and resilient to challenges.' },
      { q: 'What is the difference between a provisional and complete specification?', a: 'A provisional specification secures an early priority date when your invention is still in development. A complete specification contains full details and claims and must be filed within 12 months.' },
      { q: 'Can a software algorithm be patented in India?', a: 'Per Section 3(k) of the Indian Patents Act, algorithms "per se" are not patentable. However, software in combination with hardware that provides a "technical effect" may be patentable.' },
      { q: 'How long does patent registration take?', a: 'Standard examination takes 2 to 4 years. However, expedited examination is available for startups and female applicants, reducing the timeline to under 1 year in some cases.' },
      { q: 'Is my Indian patent valid worldwide?', a: 'No. Patents are territorial. To get international protection, you must file under the Patent Cooperation Treaty (PCT) or apply directly to individual countries within 12 months.' },
    ],
  },
  {
    category: 'Copyright FAQs',
    questions: [
      { q: 'What is the difference between a trademark and a copyright?', a: 'Trademarks protect brand identifiers (logos, names). Copyrights protect the expression of an idea, such as literary works, software source code, music, and art.' },
      { q: 'Do I have to register my copyright?', a: 'Copyright is inherent upon creation. However, statutory registration provides prima facie evidence of ownership in court and is required to claim statutory damages in litigation.' },
      { q: 'Can I copyright a business idea?', a: 'No. Copyright protects the "expression" of the idea (e.g., the written business plan or source code), not the idea or concept itself.' },
      { q: 'How long does copyright protection last?', a: 'In India, copyright for literary, dramatic, musical, and artistic works generally lasts for the lifetime of the author plus 60 years.' },
    ],
  },
  {
    category: 'General IP FAQs',
    questions: [
      { q: 'Why do startups need IP protection?', a: 'IP protection creates an asset out of an idea, prevents competitors from stealing your market share, and is a critical factor for investors during funding due diligence.' },
      { q: 'What is an IP Audit?', a: "An IP audit is a systematic review of a company's IP assets, related risks, and opportunities. It ensures all IP is legally protected and identifies gaps in ownership." },
      { q: 'Can a founder own IP instead of the company?', a: 'Yes, but investors usually require the IP to be assigned to the company. Without formal assignment agreements, the company may face legal hurdles later.' },
      { q: 'How do engagement fees work?', a: 'Engagement terms and fee scopes are shared after an initial consultation based on the type of IP, complexity of filing, and applicable government fees (which are lower for recognized MSMEs and startups).' },
      { q: 'What is an NDA and is it enough?', a: 'A Non-Disclosure Agreement (NDA) protects trade secrets temporarily. However, it does not prevent reverse engineering. Formal IP registration is required for absolute protection.' },
    ],
  },
];

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openId, setOpenId] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredCategories = faqCategories
    .map((cat) => ({
      ...cat,
      questions: cat.questions.filter(
        (q) =>
          q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.a.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((cat) => cat.questions.length > 0);

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-navy min-h-screen"
    >
      <SEOHead
        title="FAQ — MRINJOY Partners"
        description="Frequently Asked Questions about Trademark, Patent, Copyright, and General IP laws in India."
        path="/faq"
        jsonLd={[generateFaqSchema(faqCategories.flatMap((c) => c.questions))]}
      />

      <Section className="min-h-[55vh] flex flex-col justify-center relative !pt-36 !pb-20 border-b border-blue/25">
        <div className="max-w-4xl mx-auto text-center">
          <span className="type-eyebrow uppercase block mb-6 text-blue">Knowledge Base</span>
          <MaskReveal
            as="h1"
            mode="mount"
            className="type-display tracking-tight mb-10 text-navy"
            lines={[
              <span key="faq">
                Frequently <span className="type-display-accent">Asked.</span>
              </span>,
            ]}
          />

          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search for answers..."
              aria-label="Search frequently asked questions"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-blue/[0.06] border-b border-blue/25 p-5 pl-14 text-navy placeholder:text-navy/70 type-body rounded-[2px] focus:outline-none focus:border-navy transition-colors duration-200"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-navy" size={20} />
          </div>
        </div>
      </Section>

      <Section className="!py-24 bg-cream">
        <div className="max-w-4xl mx-auto space-y-16">
          {filteredCategories.length === 0 ? (
            <div className="text-center text-blue type-body">No questions found matching your search.</div>
          ) : (
            filteredCategories.map((category, catIndex) => (
              <div key={catIndex} className="bg-blue/[0.06] border-t border-navy rounded-[2px] p-8 md:p-12">
                <div className="flex items-center gap-4 mb-8">
                  <span className="w-8 h-px bg-navy" />
                  <h2 className="type-h2 text-[28px] md:text-[34px] text-navy">
                    {category.category}
                  </h2>
                </div>
                <div>
                  {category.questions.map((faq, qIndex) => {
                    const uniqueId = `${catIndex}-${qIndex}`;
                    return (
                      <FAQItem
                        key={qIndex}
                        faq={faq}
                        index={qIndex}
                        onNavy={false}
                        isOpen={openId === uniqueId}
                        onToggle={() => setOpenId(openId === uniqueId ? null : uniqueId)}
                      />
                    );
                  })}
                  <div className="border-t border-navy/30 w-full" />
                </div>
              </div>
            ))
          )}
        </div>
      </Section>
    </Motion.main>
  );
};

export default FAQ;
