import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import ProtectedMailto from '../components/ProtectedMailto';

const TermsOfUse = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-ink min-h-screen"
    >
      <SEOHead
        title="Terms of Use — MRINJOY Partners"
        description="Read the terms and conditions governing the use of the MRINJOY Partners website."
        path="/terms-of-service"
        noindex={false}
      />

      <Section className="!pt-36 !pb-24">
        <Link to="/" className="inline-flex items-center gap-2 mb-10 label hover:text-ink transition-colors">
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div>
          <span className="label block mb-4">Legal</span>
          <h1 className="font-display font-normal text-[clamp(44px,6vw,72px)] leading-[1.05] tracking-tight mb-12 text-ink">
            Terms of <span className="italic">Use.</span>
          </h1>
        </div>

        <div className="bg-sand border-t border-mist rounded-[2px] p-8 md:p-14">
          <div className="space-y-10 text-slate text-[17px] leading-[1.65] font-body max-w-[75ch]">
            <p className="text-ink text-[15px] font-medium">
              Effective Date: June 23, 2026
            </p>

            {/* Section 1 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the MRINJOY Partners website at{' '}
                <a href="https://mrinjoypartners.in" className="text-ink underline underline-offset-4">
                  mrinjoypartners.in
                </a>{' '}
                (&quot;Website&quot;), you agree to be bound by these Terms of Use (&quot;Terms&quot;). If you do not agree to these Terms, you must discontinue use of this Website immediately.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">2. Website Usage Conditions</h2>
              <p className="mb-4">By using this Website, you agree to the following:</p>
              <ul className="space-y-2 pl-4">
                {[
                  'You will use the Website only for lawful purposes and in compliance with all applicable laws and regulations.',
                  'You will not engage in any activity that disrupts, damages, or impairs the Website or its functionality.',
                  'You will not attempt to gain unauthorized access to any part of the Website, its servers, or connected systems.',
                  'You will not use any automated systems (bots, scrapers, etc.) to access or collect information from the Website without prior written consent.',
                  'You must be at least 18 years of age to use this Website or submit information through our contact forms.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-slate rounded-[2px] mt-2.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">3. Intellectual Property Ownership</h2>
              <p>
                All content on this Website — including but not limited to text, graphics, logos, images, design elements, code, and branding — is the property of MRINJOY Partners or its licensors and is protected under Indian and international intellectual property laws. You may not reproduce, distribute, modify, display, or create derivative works from any content on this Website without prior written permission from MRINJOY Partners.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">4. No Attorney-Client Relationship</h2>
              <p>
                Use of this Website, including submission of inquiries through the contact form, does not create an attorney-client relationship between you and MRINJOY Partners. An attorney-client relationship is only established through a formal engagement agreement signed by both parties.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">5. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by applicable law, MRINJOY Partners, its partners, associates, employees, and agents shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of or inability to use this Website. This includes, without limitation, damages for loss of profits, goodwill, data, or other intangible losses, even if we have been advised of the possibility of such damages.
              </p>
              <p className="mt-4">
                The information on this Website is provided &quot;as is&quot; without warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">6. Third-Party Links</h2>
              <p>
                This Website may contain links to third-party websites or resources. MRINJOY Partners does not endorse and is not responsible for the content, accuracy, or practices of any third-party sites. Your interactions with such sites are solely between you and the respective third party.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">7. Modifications to Terms</h2>
              <p>
                MRINJOY Partners reserves the right to modify these Terms at any time. Changes will be posted on this page with an updated effective date. Your continued use of the Website after any changes constitutes acceptance of the revised Terms.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">8. Governing Law</h2>
              <p>
                These Terms are governed by and construed in accordance with the laws of India. Any disputes arising from or related to the use of this Website shall be subject to the exclusive jurisdiction of the courts in Vadodara, Gujarat, India.
              </p>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">9. Severability</h2>
              <p>
                If any provision of these Terms is found to be invalid or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect.
              </p>
            </div>

            {/* Section 10 */}
            <div>
              <h2 className="font-display font-normal text-[24px] text-ink mb-4">10. Contact Information</h2>
              <p className="mb-4">
                If you have any questions about these Terms of Use, please contact us:
              </p>
              <div className="bg-cream border-t border-mist rounded-[2px] p-6 space-y-2">
                <p className="text-ink font-display">MRINJOY Partners</p>
                <p>
                  Email:{' '}
                  <ProtectedMailto email="anirbaan703@gmail.com" className="text-ink underline underline-offset-4" />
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

export default TermsOfUse;
