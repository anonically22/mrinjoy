import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';
import MenuOverlay from './MenuOverlay';

const EASE = [0.22, 1, 0.36, 1];

const Navbar = ({ delayReveal = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Motion.header
        initial={shouldReduceMotion || delayReveal === 0 ? { opacity: 1 } : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion || delayReveal === 0 ? 0 : 0.35,
          delay: shouldReduceMotion ? 0 : delayReveal,
          ease: EASE,
        }}
        className="fixed top-0 left-0 w-full z-[90] bg-cream border-b border-navy"
      >
        <nav className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-4 flex items-center justify-between">
          {/* Left: wordmark */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 select-none hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            <Logo variant="horizontal" size={32} />
          </Link>

          {/* Right: Menu button (label rolls, lines become a cross) */}
          <button
            ref={menuBtnRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="group relative inline-flex items-center gap-3 border border-navy px-4 py-2.5 bg-cream text-navy hover:bg-navy hover:text-cream focus-visible:bg-navy focus-visible:text-cream transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            {/* Rolling label */}
            <span className="relative overflow-hidden h-[18px] type-ui leading-[18px]">
              <span
                className={`block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? '-translate-y-full' : 'translate-y-0'
                }`}
              >
                Menu
              </span>
              <span
                aria-hidden="true"
                className={`block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? '-translate-y-full' : 'translate-y-0'
                }`}
              >
                Close
              </span>
            </span>

            {/* Two lines turning into a cross */}
            <span aria-hidden="true" className="relative w-4 h-3 flex flex-col justify-center">
              <span
                className={`absolute left-0 right-0 h-[1.5px] bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-[3.5px]'
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-[1.5px] bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-[3.5px]'
                }`}
              />
            </span>
          </button>
        </nav>
      </Motion.header>

      <MenuOverlay isOpen={menuOpen} onClose={closeMenu} returnFocusRef={menuBtnRef} />
    </>
  );
};

export default Navbar;
