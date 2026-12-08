import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import ProtectedMailto from '../components/ProtectedMailto';
import MaskReveal from '../components/MaskReveal';
import LinkUnderline from '../components/LinkUnderline';

const CookiePolicy = () => {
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
        title="Cookie Policy — MRINJOY Partners"
        description="Information on how MRINJOY Partners uses essential browser storage and cookies on our website."
        path="/cookie-policy"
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
              <span key="cookie">
                Cookie <span className="type-display-accent">Policy.</span>
              </span>,
            ]}
          />
        </div>

        <div className="bg-blue/[0.06] border-t border-navy rounded-[2px] p-8 md:p-14">
          <div className="space-y-10 text-navy type-body max-w-[75ch]">
            <p className="type-ui text-navy">Effective Date: June 23, 2026</p>

            <div>
              <h2 className="type-h3 text-navy mb-4">1. What Are Cookies &amp; Browser Storage</h2>
              <p>
                Cookies and local browser storage entries are small data files saved on your device when you visit a website. They help websites function reliably, remember user acknowledgements, and understand aggregate usage.
              </p>
            </div>

            <div>
              <h2 className="type-h3 text-navy mb-4">2. Essential Storage We Use</h2>
              <p className="mb-4">
                The MRINJOY Partners website uses strictly necessary browser storage (`sessionStorage` and `localStorage`) so core compliance and interface controls work as intended:
              </p>
              <ul className="space-y-3 pl-5 list-disc">
                <li>
                  <span className="font-medium">Disclaimer Acknowledgement (`sessionStorage`):</span> Remembers that you confirmed the Bar Council of India informational notice during your current tab session.
                </li>
                <li>
                  <span className="font-medium">Site Notice Preference (`localStorage`):</span> Remembers whether you accepted or declined optional cookies so the notice banner is not shown repeatedly.
                </li>
                <li>
                  <span className="font-medium">Rate-Limiting Controls (`localStorage`):</span> Helps prevent automated abuse of our contact and direct-email actions.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="type-h3 text-navy mb-4">3. Optional Analytics Cookies</h2>
              <p>
                We do not set advertising or cross-site tracking cookies. Any optional diagnostic or usage cookies are only enabled if you choose &ldquo;Accept&rdquo; on the site notice banner.
              </p>
            </div>

            <div>
              <h2 className="type-h3 text-navy mb-4">4. Managing Your Preferences</h2>
              <p>
                You can clear or block cookies and browser storage at any time from your browser settings. Please note that clearing session storage may prompt the Bar Council disclaimer gate again when revisiting the Home page.
              </p>
            </div>

            <div>
              <h2 className="type-h3 text-navy mb-4">5. Related Policies &amp; Contact</h2>
              <p className="mb-4">
                Please also review our{' '}
                <LinkUnderline to="/privacy-policy" className="text-navy font-medium">
                  Privacy Policy
                </LinkUnderline>{' '}
                and{' '}
                <LinkUnderline to="/terms-of-service" className="text-navy font-medium">
                  Terms of Use
                </LinkUnderline>
                . Questions regarding this Cookie Policy may be directed to{' '}
                <ProtectedMailto
                  email="mrinjoypartners@gmail.com"
                  className="text-navy underline underline-offset-4"
                />
                .
              </p>
            </div>
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default CookiePolicy;
