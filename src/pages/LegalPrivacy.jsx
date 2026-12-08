import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import ProtectedMailto from '../components/ProtectedMailto';
import MaskReveal from '../components/MaskReveal';
import LinkUnderline from '../components/LinkUnderline';

const LegalPrivacy = () => {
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
        title="Privacy Policy — MRINJOY Partners"
        description="Learn how MRINJOY Partners collects, uses, and protects your personal information."
        path="/privacy-policy"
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
              <span key="priv">
                Privacy <span className="type-display-accent">Policy.</span>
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
              <h2 className="type-h3 text-navy mb-4">1. Introduction</h2>
              <p>
                MRINJOY Partners (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting the privacy of individuals who visit our website at{' '}
                <a href="https://mrinjoypartners.in" className="text-navy underline underline-offset-4">
                  mrinjoypartners.in
                </a>{' '}
                (&quot;Website&quot;). This Privacy Policy explains what information we collect, why we collect it, how we use and protect it, and your rights concerning your personal data.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">2. Information We Collect</h2>
              <p className="mb-4">
                We collect personal information that you voluntarily provide through our contact form, including:
              </p>
              <ul className="space-y-2 pl-4">
                {[
                  'Full Name',
                  'Email Address',
                  'Phone Number (optional)',
                  'Subject of Inquiry',
                  'Message Content',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-navy rounded-[2px] mt-2.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                We do not collect sensitive personal data such as financial information, government identification numbers, or health-related data through this Website.
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">3. Purpose of Collection</h2>
              <p className="mb-4">We collect your personal information for the following purposes:</p>
              <ul className="space-y-2 pl-4">
                {[
                  'To respond to your inquiry or consultation request',
                  'To provide information about our intellectual property services',
                  'To communicate with you regarding your legal needs',
                  'To improve our Website and services',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-navy rounded-[2px] mt-2.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">4. Data Retention</h2>
              <p>
                We retain personal information only for as long as necessary to fulfill the purposes for which it was collected, typically for a period of 12 months from the date of last interaction. After this period, your data will be securely deleted or anonymized unless retention is required by applicable law.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">5. Your Rights</h2>
              <p className="mb-4">You have the right to:</p>
              <ul className="space-y-2 pl-4">
                {[
                  'Request access to the personal data we hold about you',
                  'Request correction of any inaccurate or incomplete data',
                  'Request deletion of your personal data',
                  'Withdraw your consent for data processing at any time',
                  'Lodge a complaint with the relevant data protection authority',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-navy rounded-[2px] mt-2.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                To exercise any of these rights, please contact us at the details provided below.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">6. Third-Party Services</h2>
              <p>
                Our Website may use third-party services such as Google Fonts for typography rendering. These services may collect certain technical information (such as IP addresses) as part of their standard operation. We do not share your personal form data with any third party unless required by law or with your explicit consent.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">7. Security Measures</h2>
              <p>
                We implement reasonable technical and organizational security measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction. These measures include secure data transmission, access controls, and regular security reviews. However, no method of electronic transmission or storage is completely secure, and we cannot guarantee absolute security.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">8. Cookies</h2>
              <p>
                This Website does not use cookies for tracking or advertising purposes. We may use essential cookies for basic Website functionality. No third-party advertising or analytics cookies are deployed.
              </p>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">9. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. We encourage you to review this page periodically.
              </p>
            </div>

            {/* Section 10 */}
            <div>
              <h2 className="type-h3 text-navy mb-4">10. Contact Information</h2>
              <p className="mb-4">
                If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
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

export default LegalPrivacy;
