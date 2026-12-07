import { useState, useEffect } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';

const LoadingScreen = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = shouldReduceMotion ? 50 : 650;
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, duration);
    return () => clearTimeout(timer);
  }, [onComplete, shouldReduceMotion]);

  if (!visible) return null;

  return (
    <Motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-cream"
    >
      <Motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
      >
        <Logo variant="horizontal" size={44} />
      </Motion.div>

      <div className="mt-10 w-32 h-px bg-sand">
        <Motion.div
          className="h-full bg-slate"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </Motion.div>
  );
};

export default LoadingScreen;
