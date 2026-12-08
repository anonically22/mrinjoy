import { useEffect } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';
import CornerMarkers from './CornerMarkers';

const STORAGE_KEY = 'mrinjoy_loaded';
const EASE = [0.22, 1, 0.36, 1];

const LoadingScreen = ({ onComplete, skip = false }) => {
  const shouldReduceMotion = useReducedMotion();
  const saveData = typeof navigator !== 'undefined' && navigator.connection?.saveData;
  const instant = shouldReduceMotion || saveData || skip;

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === 'true' || skip) {
      sessionStorage.setItem(STORAGE_KEY, 'true');
      onComplete?.();
      return;
    }

    const totalMs = instant ? 200 : 1300;
    const timer = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, 'true');
      onComplete?.();
    }, totalMs);

    return () => clearTimeout(timer);
  }, [onComplete, instant, skip]);

  if (instant) {
    return (
      <Motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[150] flex items-center justify-center bg-navy-deep text-cream pointer-events-none"
      >
        <Logo variant="icon" size={64} inverted={true} />
      </Motion.div>
    );
  }

  return (
    <Motion.div
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{ delay: 0.8, duration: 0.5, ease: EASE }}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-navy-deep text-cream px-6 cursor-pointer"
      aria-label="Loading screen, click or press any key to skip"
    >
      {/* Centered monogram framed by four small sand corner squares (0.0–0.8s) */}
      <Motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative w-44 h-44 flex items-center justify-center border border-sand/20"
      >
        <CornerMarkers tone="sand" className="!inset-2" />
        <Logo variant="icon" size={64} inverted={true} />
      </Motion.div>
    </Motion.div>
  );
};

export default LoadingScreen;
