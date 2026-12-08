import { Link } from 'react-router-dom';
import { ArrowUp, Linkedin, Mail, Phone, MapPin, Code } from 'lucide-react';
import { Logo } from './Logo';
import ProtectedMailto from './ProtectedMailto';
import LinkUnderline from './LinkUnderline';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy text-cream pt-20 pb-12 font-body border-t border-sand">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full flex flex-col justify-between">
        {/* Top: Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-8 pb-16">
          {/* Logo Column */}
          <div className="sm:col-span-2 lg:col-span-1 min-w-0">
            <Link to="/" className="inline-block select-none hover:opacity-80 transition-opacity mb-4">
              <Logo variant="horizontal" size={28} inverted={true} />
            </Link>
            <p className="text-cream text-[15px] leading-relaxed max-w-[240px]">
              Securing and enforcing intangible assets across India.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-5">
            <h4 className="type-eyebrow text-sand">Services</h4>
            <ul className="space-y-3">
              {[
                { label: 'Trademark', href: '/trademark' },
                { label: 'Patent', href: '/patent' },
                { label: 'Copyright', href: '/copyright' },
                { label: 'Design', href: '/design' },
                { label: 'IP Consultation', href: '/ip-consultation' },
                { label: 'Web Design & Development', href: '/web-development' },
              ].map((link) => (
                <li key={link.label}>
                  <LinkUnderline to={link.href} className="type-ui text-cream">
                    {link.label}
                  </LinkUnderline>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-5">
            <h4 className="type-eyebrow text-sand">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Process', href: '/process' },
                { label: 'Work', href: 'https://work.mrinjoypartners.in/', external: true },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <LinkUnderline to={link.external ? undefined : link.href} href={link.external ? link.href : undefined} external={link.external} className="type-ui text-cream">
                    {link.label}
                  </LinkUnderline>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-5">
            <h4 className="type-eyebrow text-sand">Legal</h4>
            <ul className="space-y-3">
              {[
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms of Use', href: '/terms-of-service' },
                { label: 'Disclaimer', href: '/disclaimer' },
              ].map((link) => (
                <li key={link.label}>
                  <LinkUnderline to={link.href} className="type-ui text-cream">
                    {link.label}
                  </LinkUnderline>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-5">
            <h4 className="type-eyebrow text-sand">Connect</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 min-w-0">
                <Mail size={16} className="text-sand mt-1 shrink-0" />
                <div className="min-w-0">
                  <ProtectedMailto email="mrinjoypartners@gmail.com" className="text-[15px] text-cream hover:underline underline-offset-4 block mb-1 break-all" />
                  <ProtectedMailto email="anirbaandsarkar@gmail.com" className="text-[15px] text-cream hover:underline underline-offset-4 block break-all" />
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-sand shrink-0" />
                <LinkUnderline href="tel:+918910640567" className="text-[15px] text-cream">
                  +91 89106 40567
                </LinkUnderline>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-sand mt-1 shrink-0" />
                <span className="text-[15px] text-cream">Vadodara, Gujarat, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Code size={16} className="text-sand shrink-0" />
                <LinkUnderline to="/web-development" className="text-[15px] text-cream">
                  Development Assistance
                </LinkUnderline>
              </li>
              <li className="pt-2">
                <a
                  href="https://linkedin.com/in/anonically22"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[2px] border border-sand text-cream hover:bg-blue hover:border-blue transition-colors duration-300"
                >
                  <Linkedin size={15} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <div className="flex justify-end mb-6">
          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 rounded-[2px] border border-sand flex items-center justify-center text-cream hover:bg-blue hover:border-blue transition-colors duration-300 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Copyright info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-[14px] text-cream pt-8 border-t border-sand/40">
          <p className="text-[14px]">© {new Date().getFullYear()} MRINJOY Partners. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-4 sm:mt-0 sm:items-center">
            <span>
              Designed by{' '}
              <LinkUnderline href="https://anonical.vercel.app" external className="text-[14px] text-cream">
                anonically22
              </LinkUnderline>
            </span>
            <span className="hidden sm:inline text-sand" aria-hidden="true">|</span>
            <span>
              Developed by{' '}
              <LinkUnderline href="https://anirbaansarkar.vercel.app" external className="text-[14px] text-cream">
                Anirbaan Sarkar
              </LinkUnderline>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
