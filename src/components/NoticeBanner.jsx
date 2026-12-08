import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import RollButton from './RollButton';
import LinkUnderline from './LinkUnderline';

const NoticeBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const consent = localStorage.getItem('siteBannerConsent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('siteBannerConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('siteBannerConsent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <Motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:bottom-8 md:w-[380px] z-50 bg-cream text-navy border border-navy rounded-none p-6"
        >
          <div className="flex items-start justify-between mb-3">
            <h3 className="type-h3 text-navy">Site notice</h3>
            <button
              type="button"
              onClick={handleDecline}
              className="text-navy hover:text-blue transition-colors p-1 -mr-2 -mt-1 cursor-pointer"
              aria-label="Close notice"
            >
              <X size={16} />
            </button>
          </div>

          <p className="text-navy text-[15px] leading-[1.6] mb-5 font-body">
            We use essential cookies to make our site work. We would also like to set optional cookies to help us improve it.{' '}
            <span className="whitespace-nowrap">
              <LinkUnderline to="/privacy-policy" className="text-navy font-medium">
                Privacy Policy
              </LinkUnderline>
              .
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <RollButton variant="primary" onClick={handleAccept} className="flex-1 !py-2.5 !px-4">
              Accept
            </RollButton>
            <RollButton variant="outline" onClick={handleDecline} className="flex-1 !py-2.5 !px-4">
              Decline
            </RollButton>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default NoticeBanner;
