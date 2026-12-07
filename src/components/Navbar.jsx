import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Practice Areas',
    href: '/practice-areas',
    dropdown: [
      { label: 'Trademark Registration', href: '/trademark' },
      { label: 'Patent Filing', href: '/patent' },
      { label: 'Copyright Registration', href: '/copyright' },
      { label: 'Design Protection', href: '/design' },
      { label: 'Web Design & Development', href: '/web-development' },
      { label: 'IP Consultation', href: '/ip-consultation' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/process' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setDesktopServicesOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[90] bg-cream transition-colors duration-200 ${
          scrolled ? 'border-b border-mist' : 'border-b border-transparent'
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-4 flex items-center justify-between">
          {/* Left: wordmark */}
          <div className="flex-none flex items-center">
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-3 select-none hover:opacity-80 transition-opacity"
            >
              <Logo variant="horizontal" size={32} />
            </Link>
          </div>

          {/* Center: desktop links */}
          <div className="hidden md:flex flex-1 justify-center items-center gap-7 lg:gap-10 px-4">
            {navLinks.map((link) => {
              const isServices = !!link.dropdown;
              const isActive =
                location.pathname === link.href ||
                (isServices &&
                  ['/practice-areas', '/trademark', '/patent', '/copyright', '/design', '/web-development', '/ip-consultation'].includes(
                    location.pathname
                  ));

              return (
                <div
                  key={link.label}
                  className="relative py-2"
                  onMouseEnter={() => isServices && setDesktopServicesOpen(true)}
                  onMouseLeave={() => isServices && setDesktopServicesOpen(false)}
                >
                  <Link
                    to={link.href}
                    className={`flex items-center gap-1.5 font-body text-[14px] font-medium transition-colors duration-200 relative ${
                      isActive ? 'text-ink underline underline-offset-8 decoration-1' : 'text-slate hover:text-ink'
                    }`}
                  >
                    {link.label}
                    {isServices && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          desktopServicesOpen ? 'rotate-180 text-ink' : 'text-slate'
                        }`}
                      />
                    )}
                  </Link>

                  {/* Solid slate dropdown */}
                  {isServices && (
                    <AnimatePresence>
                      {desktopServicesOpen && (
                        <Motion.div
                          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                          className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 bg-slate text-cream border border-mist p-2 rounded-[2px]"
                        >
                          <div className="flex flex-col">
                            {link.dropdown.map((subLink) => {
                              const isSubActive = location.pathname === subLink.href;
                              return (
                                <Link
                                  key={subLink.label}
                                  to={subLink.href}
                                  onClick={closeMenu}
                                  className={`px-4 py-2.5 text-[14px] font-body text-cream rounded-[2px] hover:underline underline-offset-4 ${
                                    isSubActive ? 'underline' : ''
                                  }`}
                                >
                                  {subLink.label}
                                </Link>
                              );
                            })}
                          </div>
                        </Motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Desktop CTA */}
          <div className="flex-none flex items-center justify-end gap-4">
            <Link to="/contact" className="hidden md:inline-flex btn-primary !py-3 !px-5 !text-[14px]">
              Inquire Now
            </Link>

            <button
              type="button"
              className="md:hidden p-2 text-ink hover:text-slate transition-colors cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <Motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="fixed top-0 right-0 w-full md:w-[400px] h-full z-[100] bg-cream border-l border-mist flex flex-col"
          >
            <div className="px-6 h-20 flex items-center justify-between border-b border-mist">
              <Logo variant="horizontal" size={24} />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="p-2 text-ink hover:text-slate transition-colors cursor-pointer"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-8 flex flex-col gap-5">
              {navLinks.map((link) => {
                const isServices = !!link.dropdown;
                const isActive = location.pathname === link.href;

                return (
                  <div key={link.label} className="flex flex-col">
                    <div className="flex items-center justify-between py-2 border-b border-mist">
                      <Link
                        to={link.href}
                        onClick={closeMenu}
                        className={`text-[22px] font-display font-normal transition-colors ${
                          isActive ? 'text-ink underline underline-offset-4' : 'text-ink hover:text-slate'
                        }`}
                      >
                        {link.label}
                      </Link>
                      {isServices && (
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          aria-label="Toggle practice areas"
                          aria-expanded={mobileServicesOpen}
                          className="p-1 text-slate cursor-pointer"
                        >
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      )}
                    </div>

                    {isServices && mobileServicesOpen && (
                      <div className="pl-4 mt-3 flex flex-col gap-3 border-l border-mist">
                        {link.dropdown.map((subLink) => {
                          const isSubActive = location.pathname === subLink.href;
                          return (
                            <Link
                              key={subLink.label}
                              to={subLink.href}
                              onClick={closeMenu}
                              className={`text-[15px] py-1 font-body text-slate hover:text-ink hover:underline underline-offset-4 ${
                                isSubActive ? 'text-ink underline' : ''
                              }`}
                            >
                              {subLink.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-8 border-t border-mist">
              <Link to="/contact" className="btn-primary w-full py-4 justify-center" onClick={closeMenu}>
                Inquire Now <ArrowRight size={14} className="ml-2 inline" />
              </Link>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
