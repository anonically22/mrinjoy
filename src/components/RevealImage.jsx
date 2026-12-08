import { motion as Motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const RevealImage = ({ src, alt, className = '', imgClassName = '' }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={`reveal-image-wrap ${className}`}>
      <Motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: EASE }}
      >
        <img src={src} alt={alt} className={imgClassName} />
      </Motion.div>
    </div>
  );
};

export default RevealImage;
