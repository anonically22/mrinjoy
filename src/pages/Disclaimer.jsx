import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import ProtectedMailto from '../components/ProtectedMailto';
import MaskReveal from '../components/MaskReveal';
import LinkUnderline from '../components/LinkUnderline';

const Disclaimer = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-navy min-h-screen"
    >
      <SEOHead
        title="Disclaimer — MRINJOY Partners"
        description="Important legal disclaimer regarding the content and use of the MRINJOY Partners website."
        path="/disclaimer"
        noindex={false}
      />

      <Section className="!pt-36 !pb-24">
        <LinkUnderline to="/" className="mb-10 type-eyebrow uppercase text-blue hover:text-navy">
          <ArrowLeft size={14} className="inline mr-1" /> Back to Home
        </LinkUnderline>

        <div>
          <span className="type-eyebrow uppercase block mb-4 text-blue">Legal</span>
          <MaskReveal
            as="h1"
            mode="mount"
            className="type-display tracking-tight mb-12 text-navy"
            lines={[
              <span key="disc">
                Legal <span className="type-display-accent">Disclaimer.</span>
              </span>,
            ]}
          />
        </div>

        <div className="bg-blue/[0.06] border-t border-navy rounded-[2px] p-8 md:p-14">
          <div className="space-y-10 text-navy type-body max-w-[75ch]">
            <p className="type-ui text-navy">
              Effective Date: June 23, 2026
            </p>

            {/* Section 1 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">1. Informational Purposes Only</h2>
              <p>
                The content on the MRINJOY Partners website at{' '}
                <a href="https://mrinjoypartners.in" className="text-navy underline underline-offset-4">
                  mrinjoypartners.in
                </a>{' '}
                (&quot;Website&quot;) is provided for general informational and educational purposes only. The information presented on this Website is not intended to be, and should not be construed as, legal advice on any specific matter.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">2. No Legal Advice</h2>
              <p>
                Nothing on this Website constitutes legal advice. The information provided is general in nature and may not reflect the most current legal developments. Legal advice can only be provided after a thorough analysis of all relevant facts and circumstances specific to your situation. You should consult with a qualified legal professional before making any decisions based on the information presented on this Website.
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">3. No Attorney-Client Relationship</h2>
              <p>
                Visiting this Website, reading its content, or submitting an inquiry through the contact form does not create an attorney-client relationship between you and MRINJOY Partners. An attorney-client relationship is established only through a formal, signed engagement agreement between the client and MRINJOY Partners. Until such an agreement is executed, no confidential or privileged relationship exists.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">4. No Guarantee of Outcomes</h2>
              <p>
                Any case studies, examples, results, or statistics discussed or referenced on this Website are provided for illustrative purposes only and do not guarantee similar or future outcomes. Every legal matter depends on its unique facts and circumstances, and past results are not indicative of future performance. MRINJOY Partners makes no representations or warranties regarding the outcome of any legal proceeding or filing.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">5. Applicability Limitations</h2>
              <p>
                The information on this Website may not apply to your specific legal situation. Intellectual property laws vary by jurisdiction and are subject to frequent changes. The content presented here is based on Indian law and may not be applicable or accurate for legal matters in other jurisdictions. You should always seek advice tailored to your particular circumstances.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">6. External Links</h2>
              <p>
                This Website may contain links to external websites or resources for your convenience. MRINJOY Partners does not endorse, control, or assume responsibility for the content, privacy policies, or practices of any third-party websites. Accessing external links is at your own risk.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">7. Changes to This Disclaimer</h2>
              <p>
                MRINJOY Partners reserves the right to update or modify this Disclaimer at any time without prior notice. Changes will be reflected on this page with an updated effective date. Your continued use of the Website after any changes constitutes acceptance of the updated Disclaimer.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">8. Contact Information</h2>
              <p className="mb-4">
                If you have any questions about this Disclaimer, please contact us:
              </p>
              <div className="bg-cream border-t border-navy rounded-[2px] p-6 space-y-2 text-navy">
                <p className="font-display font-medium text-navy">MRINJOY Partners</p>
                <p>
                  Email:{' '}
                  <ProtectedMailto email="anirbaan703@gmail.com" className="text-blue hover:text-navy underline underline-offset-4" />
                </p>
                <p>Phone: +91 89106 40567</p>
                <p>Location: Vadodara, Gujarat, India</p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Disclaimer;
