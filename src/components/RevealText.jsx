import { createElement } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const RevealText = ({
  lines,
  children,
  as = 'div',
  className = '',
  lineClassName = '',
  mode = 'scroll', // 'scroll' | 'mount'
  delay = 0,
  stagger = 0.08,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const contentLines = lines || (Array.isArray(children) ? children : [children]);

  return createElement(
    as,
    { className },
    contentLines.map((line, i) => (
      <span key={i} className={`block overflow-hidden ${lineClassName}`}>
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
              duration: 0.7,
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

export default RevealText;
