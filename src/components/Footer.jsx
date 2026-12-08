import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import ProtectedMailto from './ProtectedMailto';
import LinkUnderline from './LinkUnderline';

const EASE = [0.22, 1, 0.36, 1];
const wordmarkLetters = Array.from('MRINJOY');

const linkColumns = [
  [
    { label: 'Trademark', href: '/trademark' },
    { label: 'Patent', href: '/patent' },
    { label: 'Copyright', href: '/copyright' },
    { label: 'Design', href: '/design' },
    { label: 'IP Consultation', href: '/ip-consultation' },
    { label: 'Web Development', href: '/web-development' },
  ],
  [
    { label: 'About Us', href: '/about' },
    { label: 'Process', href: '/process' },
    { label: 'Practice Areas', href: '/practice-areas' },
    { label: 'Insights', href: '/blog' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],
  [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'Terms of Use', href: '/terms-of-service' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Sitemap', href: '/sitemap' },
    { label: 'Manage', href: 'https://work.mrinjoypartners.in/', external: true },
  ],
];

const FooterLinkRow = ({ link }) => {
  const rowClass =
    'group flex items-center justify-between gap-3 py-2.5 border-b border-cream/25 hover:border-cream text-[14px] text-cream/90 hover:text-cream transition-colors duration-200';
  const arrow = (
    <ArrowUpRight
      size={14}
      className="shrink-0 text-cream/70 group-hover:text-cream group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
    />
  );

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
        <span>{link.label}</span>
        {arrow}
      </a>
    );
  }

  return (
    <Link to={link.href} className={rowClass}>
      <span>{link.label}</span>
      {arrow}
    </Link>
  );
};

const Footer = () => {
  const shouldReduceMotion = useReducedMotion();
  const wordmarkRef = useRef(null);
  const wordmarkInView = useInView(wordmarkRef, { once: true, amount: 0.05 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy text-cream py-8 md:py-12 font-body border-t border-cream/20">
      <div className="wrap">
        <div className="border border-cream/30">
          {/* ── TOP BAND: Tagline & Directory Columns ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-cream/30">
            {/* Left Cell */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-cream/30 flex flex-col justify-between gap-12 min-h-[240px]">
              <div className="flex items-center justify-between gap-4">
                <Link
                  to="/"
                  className="inline-flex items-center gap-3 hover:opacity-80 transition-opacity select-none"
                >
                  <Logo variant="icon" size={32} inverted={true} />
                  <span className="type-eyebrow text-cream/80">Est. 2022 · India</span>
                </Link>
              </div>

              <p className="font-display font-medium text-[clamp(24px,2.4vw,32px)] leading-[1.25] tracking-[-0.02em] text-cream max-w-[18ch]">
                Protecting what <br />
                <span className="font-serif font-normal text-[0.94em] text-cream underline decoration-cream/50 underline-offset-4">
                  you create.
                </span>
              </p>
            </div>

            {/* Right Cell */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-10">
              {/* Contact & Top utility strip with icons */}
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-2 text-[13px] text-cream/90 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                    <span className="inline-flex items-center gap-2 text-cream/90">
                      <MapPin size={14} className="shrink-0 text-cream/75" />
                      <span>Vadodara, Gujarat, India</span>
                    </span>
                    <span className="inline-flex items-center gap-2 text-cream">
                      <Phone size={14} className="shrink-0 text-cream/75" />
                      <LinkUnderline href="tel:+918910640567" className="text-[13px] text-cream">
                        +91 89106 40567
                      </LinkUnderline>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Mail size={14} className="shrink-0 text-cream/75" />
                      <ProtectedMailto
                        email="mrinjoypartners@gmail.com"
                        className="text-[13px] text-cream hover:underline underline-offset-4 break-all"
                      />
                    </span>
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Mail size={14} className="shrink-0 text-cream/75" />
                      <ProtectedMailto
                        email="anirbaandsarkar@gmail.com"
                        className="text-[13px] text-cream hover:underline underline-offset-4 break-all"
                      />
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={scrollToTop}
                  className="w-9 h-9 rounded-full border border-cream/30 flex items-center justify-center text-cream hover:bg-cream hover:text-navy transition-colors duration-300 cursor-pointer shrink-0"
                  aria-label="Scroll to top"
                >
                  <ArrowUp size={15} strokeWidth={1.75} />
                </button>
              </div>

              {/* 3-Column Hairline Link Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-1 mt-auto">
                {linkColumns.map((col, colIdx) => (
                  <div key={colIdx} className="flex flex-col">
                    {col.map((link) => (
                      <FooterLinkRow key={link.label} link={link} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── BOTTOM BAND: Social Circles (Mail-to + LinkedIn), Giant Wordmark & Legal Caption ── */}
          <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
            <div className="flex justify-end gap-2.5">
              <ProtectedMailto
                email="mrinjoypartners@gmail.com"
                aria-label="Email MRINJOY Partners"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream/30 text-cream hover:bg-cream hover:text-navy transition-colors duration-300"
              >
                <Mail size={16} />
              </ProtectedMailto>
              <a
                href="https://www.linkedin.com/in/anirbaan-sarkar/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream/30 text-cream hover:bg-cream hover:text-navy transition-colors duration-300"
              >
                <Linkedin size={16} />
              </a>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div ref={wordmarkRef} className="overflow-hidden">
                <div
                  aria-label="MRINJOY PARTNERS"
                  className="flex flex-wrap items-baseline gap-x-4 gap-y-2 select-none"
                >
                  <div className="font-display font-extrabold tracking-[-0.04em] text-[clamp(38px,10.5vw,138px)] leading-[0.86] text-cream flex">
                    {wordmarkLetters.map((ch, idx) => (
                      <span key={idx} className="inline-block overflow-hidden">
                        {shouldReduceMotion ? (
                          <span className="inline-block">{ch}</span>
                        ) : (
                          <Motion.span
                            className="inline-block"
                            initial={{ y: '105%' }}
                            animate={wordmarkInView ? { y: '0%' } : { y: '105%' }}
                            transition={{
                              duration: 0.45,
                              delay: idx * 0.04,
                              ease: EASE,
                            }}
                          >
                            {ch}
                          </Motion.span>
                        )}
                      </span>
                    ))}
                  </div>
                  <span className="type-eyebrow text-cream/80 tracking-[0.22em]">Partners</span>
                </div>
              </div>

              <div className="text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-cream/85 lg:text-right leading-relaxed shrink-0">
                <p className="text-[11px] sm:text-[12px] tracking-[0.14em] text-cream/85">
                  © {new Date().getFullYear()} MRINJOY Partners. All rights reserved.
                </p>
                <p className="text-[11px] sm:text-[12px] tracking-[0.14em] text-cream/85 mt-1">
                  Designed by{' '}
                  <LinkUnderline
                    href="https://anonical.vercel.app"
                    external
                    className="text-[11px] sm:text-[12px] text-cream"
                  >
                    anonically22
                  </LinkUnderline>
                  {' · '}
                  Developed by{' '}
                  <LinkUnderline
                    href="https://anirbaansarkar.vercel.app"
                    external
                    className="text-[11px] sm:text-[12px] text-cream"
                  >
                    Anirbaan Sarkar
                  </LinkUnderline>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
