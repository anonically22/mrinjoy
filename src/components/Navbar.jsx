import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import MenuOverlay from './MenuOverlay';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 left-0 w-full h-[74px] z-[90] bg-cream border-b border-navy flex items-center">
        <nav className="wrap flex items-center justify-between">
          {/* Left: wordmark */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 select-none hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            <Logo variant="horizontal" size={36} />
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
      </header>

      <MenuOverlay isOpen={menuOpen} onClose={closeMenu} returnFocusRef={menuBtnRef} />
    </>
  );
};

export default Navbar;
