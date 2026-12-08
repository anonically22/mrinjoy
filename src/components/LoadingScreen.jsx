import { useEffect } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';

const STORAGE_KEY = 'mrinjoy_loaded';
const EASE = [0.22, 1, 0.36, 1];

const LoadingScreen = ({ onRevealStart, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === 'true') {
      onRevealStart?.();
      onComplete?.();
      return;
    }

    if (shouldReduceMotion) {
      const revealTimer = setTimeout(() => {
        onRevealStart?.();
      }, 50);
      const doneTimer = setTimeout(() => {
        sessionStorage.setItem(STORAGE_KEY, 'true');
        onComplete?.();
      }, 200);
      return () => {
        clearTimeout(revealTimer);
        clearTimeout(doneTimer);
      };
    }

    // 1.8s: begin sliding navy curtain up & reveal hero underneath
    const revealTimer = setTimeout(() => {
      onRevealStart?.();
    }, 1800);

    // 2.4s: curtain slide finishes; mark session loaded and unmount
    const doneTimer = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, 'true');
      onComplete?.();
    }, 2400);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
    };
  }, [onRevealStart, onComplete, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <Motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[150] flex items-center justify-center bg-navy text-cream"
      >
        <Logo variant="horizontal" size={44} inverted={true} />
      </Motion.div>
    );
  }

  return (
    <Motion.div
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{ delay: 1.8, duration: 0.6, ease: EASE }}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-navy text-cream px-6"
    >
      <div className="flex items-center gap-5">
        {/* 0.0–0.4s: monogram fades in */}
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <Logo variant="icon" size={48} inverted={true} />
        </Motion.div>

        <div className="w-px h-10 bg-sand" />

        {/* 0.3–1.3s: "MRINJOY" and "Partners" rise line by line from behind a mask */}
        <div className="flex flex-col">
          <div className="overflow-hidden">
            <Motion.span
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ delay: 0.3, duration: 0.75, ease: EASE }}
              className="block font-display font-light text-[28px] md:text-[34px] leading-none tracking-wide text-cream"
            >
              MRINJOY
            </Motion.span>
          </div>
          <div className="overflow-hidden mt-1.5">
            <Motion.span
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ delay: 0.55, duration: 0.75, ease: EASE }}
              className="block type-eyebrow uppercase tracking-[0.22em] text-sand"
            >
              Partners
            </Motion.span>
          </div>
        </div>
      </div>

      {/* 1.3–1.8s: thin sand progress line completes */}
      <div className="mt-10 w-40 h-px bg-sand/30 overflow-hidden">
        <Motion.div
          className="h-full w-full bg-sand origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.3, duration: 0.5, ease: EASE }}
        />
      </div>
    </Motion.div>
  );
};

export default LoadingScreen;
