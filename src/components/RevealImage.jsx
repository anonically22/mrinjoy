import { useRef } from 'react';
import { motion as Motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const RevealImage = ({ src, alt, className = '', imgClassName = '', parallax = true }) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <div ref={ref} className={`reveal-image-wrap ${className}`}>
      <Motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { clipPath: 'inset(0% 49.5% 0% 49.5%)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: EASE }}
        style={parallax && !shouldReduceMotion ? { y } : undefined}
      >
        <img src={src} alt={alt} className={imgClassName} />
      </Motion.div>
    </div>
  );
};

export default RevealImage;
