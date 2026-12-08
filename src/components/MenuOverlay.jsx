import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import RollText from './RollText';
import LinkUnderline from './LinkUnderline';

const EASE = [0.22, 1, 0.36, 1];

const primaryLinks = [
  { label: 'Home', href: '/' },
  { label: 'Practice Areas', href: '/practice-areas' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/process' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

const practiceLinks = [
  { label: 'Trademark Registration', href: '/trademark' },
  { label: 'Patent Filing', href: '/patent' },
  { label: 'Copyright Registration', href: '/copyright' },
  { label: 'Design Protection', href: '/design' },
  { label: 'Web Design & Development', href: '/web-development' },
  { label: 'IP Consultation', href: '/ip-consultation' },
];

const MenuOverlay = ({ isOpen, onClose, returnFocusRef }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        returnFocusRef?.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={shouldReduceMotion ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            transition: { duration: shouldReduceMotion ? 0 : 0.2, ease: EASE },
          }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  clipPath: 'inset(0% 0% 100% 0%)',
                  transition: { duration: 0.3, ease: EASE },
                }
          }
          className="fixed inset-0 z-[85] bg-navy text-cream pt-24 pb-12 overflow-y-auto flex flex-col justify-between"
        >
          <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 my-auto py-8">
            {/* Primary Navigation Links */}
            <nav aria-label="Main pages" className="lg:col-span-7 flex flex-col gap-3">
              <span className="type-eyebrow text-cream/80 mb-4 block">Navigation</span>
              {primaryLinks.map((link, idx) => {
                const isActive = location.pathname === link.href;
                const dimmed = hoveredIdx !== null && hoveredIdx !== idx;

                return (
                  <div key={link.label} className="overflow-hidden">
                    <Motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.3,
                        delay: shouldReduceMotion ? 0 : 0.04 + idx * 0.04,
                        ease: EASE,
                      }}
                    >
                      <Link
                        to={link.href}
                        onClick={onClose}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        onFocus={() => setHoveredIdx(idx)}
                        onBlur={() => setHoveredIdx(null)}
                        className={`roll-text-trigger inline-flex items-baseline gap-4 font-display font-bold text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-tight transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream ${
                          dimmed ? 'opacity-25' : 'opacity-100'
                        } ${isActive ? 'text-cream underline underline-offset-8 decoration-1' : 'text-cream'}`}
                      >
                        <span className="type-index text-cream/75">0{idx + 1}</span>
                        <RollText text={link.label} />
                      </Link>
                    </Motion.div>
                  </div>
                );
              })}
            </nav>

            {/* One-tap Practice Areas & Direct Contact */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-cream/25 pt-8 lg:pt-0 lg:pl-12">
              <div>
                <span className="type-eyebrow text-cream/80 mb-6 block">Practice Areas (One-Tap)</span>
                <ul className="space-y-4">
                  {practiceLinks.map((sub, i) => (
                    <li key={sub.href} className="overflow-hidden">
                      <Motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.3,
                          delay: shouldReduceMotion ? 0 : 0.14 + i * 0.04,
                          ease: EASE,
                        }}
                      >
                        <LinkUnderline
                          to={sub.href}
                          active={location.pathname === sub.href}
                          onClick={onClose}
                          className="type-lead text-[19px] text-cream"
                        >
                          {sub.label}
                        </LinkUnderline>
                      </Motion.div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-8 border-t border-cream/25 flex flex-col gap-3">
                <span className="type-eyebrow text-cream/80">Direct</span>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 type-ui text-cream hover:underline underline-offset-4 transition-colors"
                >
                  Schedule consultation <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          {/* Thin gradient bottom edge (blue to cream) */}
          <div
            aria-hidden="true"
            className="fixed bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue to-cream pointer-events-none"
          />
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuOverlay;
