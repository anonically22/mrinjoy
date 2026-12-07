import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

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
          transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:bottom-8 md:w-[380px] z-50 bg-sand text-ink border border-mist rounded-[2px] p-6"
        >
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-display font-normal text-[20px] text-ink">Site notice</h3>
            <button
              type="button"
              onClick={handleDecline}
              className="text-slate hover:text-ink transition-colors p-1 -mr-2 -mt-1 cursor-pointer"
              aria-label="Close notice"
            >
              <X size={16} />
            </button>
          </div>

          <p className="text-slate text-[15px] leading-[1.6] mb-5 font-body">
            We use essential cookies to make our site work. We would also like to set optional cookies to help us improve it.{' '}
            <Link to="/privacy-policy" className="underline text-ink hover:text-slate">
              Privacy Policy
            </Link>
            .
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={handleAccept} className="flex-1 btn-primary !py-2.5 !px-4">
              Accept All
            </button>
            <button type="button" onClick={handleDecline} className="flex-1 btn-outline !py-2.5 !px-4">
              Decline
            </button>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default NoticeBanner;
