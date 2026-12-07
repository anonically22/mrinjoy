import { Link } from 'react-router-dom';
import { ArrowUp, Linkedin, Mail, Phone, MapPin, Code } from 'lucide-react';
import { Logo } from './Logo';
import ProtectedMailto from './ProtectedMailto';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#555879] text-[#F4EBD3] relative pt-20 overflow-hidden font-body flex flex-col">


      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full relative z-10 flex flex-col justify-between flex-1">
        
        {/* Top: Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8 pb-16">
          {/* Logo Column */}
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block select-none hover:opacity-80 transition-opacity mb-4">
              <Logo variant="horizontal" size={28} inverted={true} />
            </Link>
            <p className="text-[#F4EBD3] text-[13px] leading-relaxed max-w-[240px]">
              Securing and enforcing intangible assets across India.
            </p>
          </div>

          {/* Product/Services */}
          <div className="space-y-6">
            <h4 className="font-mono text-[11px] text-slate uppercase tracking-[0.15em] font-semibold">Services</h4>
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
                  <Link to={link.href} className="text-[13px] text-[#F4EBD3] hover:text-slate transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h4 className="font-mono text-[11px] text-slate uppercase tracking-[0.15em] font-semibold">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Process', href: '/process' },
                { label: 'Work', href: 'https://work.mrinjoypartners.in/', external: true },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-[#F4EBD3] hover:text-slate transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.href} className="text-[13px] text-[#F4EBD3] hover:text-slate transition-colors duration-300">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-6">
            <h4 className="font-mono text-[11px] text-slate uppercase tracking-[0.15em] font-semibold">Legal</h4>
            <ul className="space-y-3">
              {[
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms of Use', href: '/terms-of-service' },
                { label: 'Disclaimer', href: '/disclaimer' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-[13px] text-[#F4EBD3] hover:text-slate transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-6">
            <h4 className="font-mono text-[11px] text-slate uppercase tracking-[0.15em] font-semibold">Connect</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-slate mt-0.5 shrink-0" />
                <div>
                  <ProtectedMailto email="mrinjoypartners@gmail.com" className="text-[13px] text-[#F4EBD3] hover:text-slate transition-colors block mb-1" />
                  <ProtectedMailto email="anirbaandsarkar@gmail.com" className="text-[13px] text-[#F4EBD3] hover:text-slate transition-colors block" />
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-slate shrink-0" />
                <a href="tel:+918910640567" className="text-[13px] text-[#F4EBD3] hover:text-slate transition-colors">+91 89106 40567</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-slate mt-0.5 shrink-0" />
                <span className="text-[13px] text-[#F4EBD3]">Vadodara, Gujarat, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Code size={16} className="text-slate shrink-0" />
                <Link to="/web-development" className="text-[13px] text-[#F4EBD3] hover:text-slate transition-colors">Development Assistance</Link>
              </li>
              <li className="pt-2">
                <a href="https://linkedin.com/in/anonically22" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-[#F4EBD3] hover:text-slate hover:border-slate hover:bg-white/5 transition-all duration-300">
                  <Linkedin size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Scroll to Top Button (Shifted above copyright) */}
        <div className="flex justify-end mb-6 relative z-20 pr-2">
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#F4EBD3] hover:text-slate hover:border-slate hover:bg-white/5 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Copyright info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-[11px] text-slate font-mono tracking-wider pt-8 pb-4 border-t border-white/5">
          <p>© {new Date().getFullYear()} MRINJOY Partners. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-4 sm:mt-0 text-right sm:items-center">
            <span>
              Designed by <a href="https://anonical.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-slate transition-colors">anonically22</a>
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>
              Developed by <a href="https://anirbaansarkar.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-slate transition-colors">Anirbaan Sarkar</a>
            </span>
          </div>
        </div>
      </div>

      {/* Massive Bottom Text with Hover Effect */}
      <div className="relative w-full flex justify-center overflow-hidden mt-2 leading-[0.75] select-none pb-0">
        <h1 className="footer-massive-text text-[18vw] md:text-[20vw] font-display font-bold tracking-tighter transition-all duration-1000 ease-out whitespace-nowrap pointer-events-auto">
          MRINJOY
        </h1>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .footer-massive-text {
          color: rgba(255,255,255,0.03);
          position: relative;
          transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .footer-massive-text:hover {
          background: linear-gradient(90deg, rgba(244,235,211,0.15) 0%, rgba(244,235,211,0.7) 50%, rgba(244,235,211,0.15) 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          color: transparent;
          animation: shine 3s linear infinite;
          transform: scale(1.02);
          text-shadow: 0 10px 40px rgba(152, 161, 188, 0.2);
        }
        @keyframes shine {
          to {
            background-position: 200% center;
          }
        }
      `}} />
    </footer>
  );
};

export default Footer;
