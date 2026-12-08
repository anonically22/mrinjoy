import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';
import './sections.css';

const ease = [0.22, 1, 0.36, 1];

export default function HeroSection({ start, actions }) {
  const reduce = useReducedMotion();
  const word = (text, delay, from, italic) => (
    <Motion.span
      className="hero-travel"
      initial={reduce ? false : { x: from }}
      animate={start ? { x: 0 } : undefined}
      transition={{ delay: 2.1, duration: 0.9, ease }}
    >
      <span className="hero-mask">
        <Motion.span
          className={italic ? 'hero-word italic' : 'hero-word'}
          initial={reduce ? false : { y: '160%', opacity: 0 }}
          animate={start ? { y: '0%', opacity: 1 } : { y: '160%', opacity: 0 }}
          transition={{ delay, duration: 0.5, ease }}
        >
          {text}
        </Motion.span>
      </span>
    </Motion.span>
  );

  return (
    <section className="hero">
      <Motion.div
        className="hero-backdrop"
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0, scale: 0.92 }}
        animate={start ? { opacity: 1, scale: 1 } : undefined}
        transition={{ delay: 2.0, duration: 0.9, ease }}
      >
        <Logo variant="icon" size={520} />
      </Motion.div>

      <div className="wrap hero-grid">
        <p className="eyebrow">Intellectual Property Law Firm · India</p>
        <h1>
          <span className="hero-line">{word('Protecting', 0.4, '-18vw')} {word('What', 0.65, '18vw')}</span>
          <span className="hero-line">{word('You', 0.9, '-24vw')} {word('Create.', 1.15, '24vw', true)}</span>
        </h1>
        <div className="hero-foot">
          <p>Trademark · Patent · Copyright · Design, across India.</p>
          <div className="hero-actions">{actions}</div>
        </div>
      </div>
    </section>
  );
}
