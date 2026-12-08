import { createElement } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const MaskReveal = ({
  lines,
  children,
  as = 'div',
  className = '',
  lineClassName = '',
  mode = 'scroll', // 'scroll' | 'mount'
  delay = 0,
  stagger = 0.06,
  duration = 0.3,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const contentLines = lines || (Array.isArray(children) ? children : [children]);

  return createElement(
    as,
    { className },
    contentLines.map((line, i) => (
      <span key={i} className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${lineClassName}`}>
        {shouldReduceMotion ? (
          <span className="block">{line}</span>
        ) : (
          <Motion.span
            className="block"
            initial={{ y: '105%', opacity: 0 }}
            {...(mode === 'mount'
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, margin: '-40px' },
                })}
            transition={{
              duration,
              delay: delay + i * stagger,
              ease: EASE,
            }}
          >
            {line}
          </Motion.span>
        )}
      </span>
    ))
  );
};

export default MaskReveal;
