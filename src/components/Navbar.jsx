import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import LinkUnderline from './LinkUnderline';
import RollButton from './RollButton';

const EASE = [0.22, 1, 0.36, 1];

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
          scrolled ? 'border-b border-sand' : 'border-b border-transparent'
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
                  <LinkUnderline
                    to={link.href}
                    active={isActive}
                    className={`type-ui transition-colors duration-300 ${
                      isActive ? 'text-navy' : 'text-blue hover:text-navy focus-visible:text-navy'
                    }`}
                  >
                    {link.label}
                    {isServices && (
                      <ChevronDown
                        size={14}
                        className={`inline ml-1 transition-transform duration-300 ${
                          desktopServicesOpen ? 'rotate-180 text-navy' : 'text-blue'
                        }`}
                      />
                    )}
                  </LinkUnderline>

                  {/* Solid navy dropdown: panel wipes down 500ms; links rise 40ms apart */}
                  {isServices && (
                    <AnimatePresence>
                      {desktopServicesOpen && (
                        <Motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.95 }
                          }
                          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }
                          }
                          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: EASE }}
                          className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 bg-navy text-cream border border-sand p-2 rounded-[2px]"
                        >
                          <div className="flex flex-col">
                            {link.dropdown.map((subLink, idx) => {
                              const isSubActive = location.pathname === subLink.href;
                              return (
                                <div key={subLink.label} className="overflow-hidden">
                                  <Motion.div
                                    initial={shouldReduceMotion ? { opacity: 1 } : { y: 12, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{
                                      duration: shouldReduceMotion ? 0 : 0.3,
                                      delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.04,
                                      ease: EASE,
                                    }}
                                  >
                                    <LinkUnderline
                                      to={subLink.href}
                                      active={isSubActive}
                                      onClick={closeMenu}
                                      className="block w-full px-4 py-2.5 type-ui text-cream"
                                    >
                                      {subLink.label}
                                    </LinkUnderline>
                                  </Motion.div>
                                </div>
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
            <RollButton to="/contact" variant="primary" className="hidden md:inline-flex !py-3 !px-5">
              Contact us
            </RollButton>

            <button
              type="button"
              className="md:hidden p-2 text-navy hover:text-blue transition-colors cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer: wipes down/slides cleanly; links rise 40ms apart */}
      <AnimatePresence>
        {mobileOpen && (
          <Motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: EASE }}
            className="fixed inset-0 md:left-auto md:w-[400px] h-full z-[100] bg-cream border-l border-sand flex flex-col"
          >
            <div className="px-6 h-20 flex items-center justify-between border-b border-sand">
              <Logo variant="horizontal" size={24} />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="p-2 text-navy hover:text-blue transition-colors cursor-pointer"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-8 flex flex-col gap-5">
              {navLinks.map((link, idx) => {
                const isServices = !!link.dropdown;
                const isActive = location.pathname === link.href;

                return (
                  <Motion.div
                    key={link.label}
                    initial={shouldReduceMotion ? { opacity: 1 } : { y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.35,
                      delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.04,
                      ease: EASE,
                    }}
                    className="flex flex-col"
                  >
                    <div className="flex items-center justify-between py-2 border-b border-sand">
                      <Link
                        to={link.href}
                        onClick={closeMenu}
                        className={`text-[22px] font-display font-normal transition-colors ${
                          isActive ? 'text-navy underline underline-offset-4' : 'text-navy hover:text-blue'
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
                          className="p-1 text-navy cursor-pointer"
                        >
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      )}
                    </div>

                    {isServices && mobileServicesOpen && (
                      <div className="pl-4 mt-3 flex flex-col gap-3 border-l border-sand">
                        {link.dropdown.map((subLink) => {
                          const isSubActive = location.pathname === subLink.href;
                          return (
                            <Link
                              key={subLink.label}
                              to={subLink.href}
                              onClick={closeMenu}
                              className={`type-ui py-1 text-blue hover:text-navy hover:underline underline-offset-4 ${
                                isSubActive ? 'text-navy underline' : ''
                              }`}
                            >
                              {subLink.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </Motion.div>
                );
              })}
            </div>

            <div className="p-8 border-t border-sand">
              <RollButton to="/contact" variant="primary" className="w-full py-4 justify-center" onClick={closeMenu}>
                Contact us <ArrowRight size={15} />
              </RollButton>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
