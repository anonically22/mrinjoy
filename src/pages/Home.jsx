import { useState, useCallback, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, ChevronDown
} from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { generateFaqSchema, organizationSchema, localBusinessSchema } from '../seo/seoConfig';
import { SITE_URL, legalServiceSchema, breadcrumbSchema } from '../seo/seoConfig';
import EditorialIndexRow from '../components/EditorialIndexRow';

/* ─── Data ─── */
const services = [
  { title: 'Trademark Registration', slug: 'trademark', desc: 'Register and defend your brand name, logo, and identity to build legal brand equity in India.' },
  { title: 'Patent Filing', slug: 'patent', desc: 'Secure exclusive legal rights for your technology inventions and industrial processes.' },
  { title: 'Copyright Registration', slug: 'copyright', desc: 'Protect creative expressions — including software code, writing, and digital artwork.' },
  { title: 'Design Protection', slug: 'design', desc: 'Safeguard the unique visual appearance and industrial shape designs of your products.' },
  { title: 'Web Design & Development', slug: 'web-development', desc: 'Custom tech solutions, high-performance websites, and digital product development.' },
  { title: 'IP Consultation', slug: 'ip-consultation', desc: 'Receive expert advisory on IP audits, portfolio growth, and strategic licensing.' },
];

const steps = [
  { num: '01', title: 'Consultation', desc: 'Understanding your IP landscape, goals, and objectives.' },
  { num: '02', title: 'Evaluation', desc: 'Comprehensive review and formulating a strategy.' },
  { num: '03', title: 'Filing', desc: 'Documentation, submissions, and legal proceedings.' },
  { num: '04', title: 'Protection', desc: 'Ongoing monitoring, enforcement, and threat detection.' },
];

const faqs = [
  { q: 'How long does trademark registration take in India?', a: 'Typically 18–24 months from filing to registration, depending on objections and opposition.' },
  { q: 'What is the difference between a trademark and a copyright?', a: 'Trademarks protect brand identity (names, logos, slogans). Copyrights protect original creative works (art, writing, music, code). Both are forms of IP but cover different assets.' },
  { q: 'Do I need a lawyer to file a patent in India?', a: 'While self-filing is possible, a patent attorney significantly improves the quality and scope of claims, reducing chances of rejection.' },
  { q: 'Can I trademark a logo that\'s similar to an existing one?', a: 'No — a trademark search is conducted before filing to identify conflicts. We handle this as part of our trademark service.' },
  { q: 'What happens if someone infringes on my registered trademark?', a: 'You have legal grounds to send a cease & desist, file for injunction, and claim damages. MRINJOY handles enforcement cases.' },
];

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };

/* ─── Ticker Marquee Component ─── */
const TickerMarquee = () => (
  <div className="w-full py-5 border-y border-gold/20 overflow-hidden bg-background relative z-10">
    <div className="marquee-track flex gap-8 whitespace-nowrap text-[13px] font-label uppercase tracking-widest text-gold">
      {[...Array(4)].map((_, i) => (
        <span key={i}>
          TRADEMARK REGISTRATION · PATENT FILING · COPYRIGHT PROTECTION · DESIGN IP · WEB DEVELOPMENT · IP CONSULTATION ·{' '}
        </span>
      ))}
    </div>
  </div>
);

const AnimatedCounter = ({ value, label }) => {
  const nodeRef = useRef(null);
  const inViewRef = useRef(null);
  const isInView = useInView(inViewRef, { once: true, margin: "-50px" });
  const numMatch = value.match(/\d+/);
  const targetNum = numMatch ? parseInt(numMatch[0]) : 0;
  const suffix = value.replace(/\d+/g, '');

  useEffect(() => {
    if (isInView && nodeRef.current) {
      const controls = animate(0, targetNum, {
        duration: 2,
        ease: "easeOut",
        onUpdate(v) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(v) + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [isInView, targetNum, suffix]);

  return (
    <div ref={inViewRef} className="relative text-left p-8 bg-[#F5F5F0] rounded-3xl group transition-transform duration-500 hover:-translate-y-1">
      <span ref={nodeRef} className="block font-mono font-bold text-[48px] lg:text-[56px] leading-none text-[#111111] mb-4">
        0{suffix}
      </span>
      <span className="label text-[#111111]/70 text-[13px] font-body uppercase tracking-wider block font-medium">{label}</span>
    </div>
  );
};

/* ─── FAQ Item ─── */
const FAQItem = ({ faq, index, isOpen, onToggle }) => (
  <div className="faq-item border-t border-gold/20 group hover:border-gold/60 transition-colors duration-500 w-full text-left">
    <button className="w-full flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-12 py-8 cursor-pointer" onClick={() => onToggle(index)} aria-expanded={isOpen}>
      <div className="flex-shrink-0 w-8">
        <span className="font-mono text-[13px] text-muted group-hover:text-gold transition-colors duration-500">
          {(index + 1).toString().padStart(2, '0')}
        </span>
      </div>
      <div className="flex-1 w-full text-left flex flex-col">
        <div className="flex items-center justify-between w-full">
          <h3 className={`font-display text-[19px] md:text-[20px] mb-2 transition-colors duration-300 ${isOpen ? 'text-gold' : 'text-parchment group-hover:text-gold'}`}>
            {faq.q}
          </h3>
          <div className={`flex-shrink-0 ml-4 transition-transform duration-500 ${isOpen ? 'rotate-90' : 'group-hover:translate-x-1'}`}>
            <ArrowRight size={18} className={isOpen ? 'text-gold' : 'text-muted group-hover:text-gold'} />
          </div>
        </div>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
              <p className="pt-2 pb-2 text-[15px] leading-relaxed text-muted font-body max-w-[65ch]">{faq.a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </button>
  </div>
);

const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = useCallback((i) => setOpenFaq(p => p === i ? null : i), []);

  const breadcrumbs = breadcrumbSchema([{ name: 'Home', url: SITE_URL }]);

  // Process timeline scroll setup
  const processRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start 80%", "end 20%"]
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-background text-parchment min-h-screen"
    >
      <SEOHead
        title="MRINJOY Partners | Intellectual Property Law Firm"
        description="MRINJOY Partners provides aggressive, business-first IP protection for startups and enterprises across India."
        path="/"
        jsonLd={[
          organizationSchema,
          localBusinessSchema,
          generateFaqSchema(faqs),
          legalServiceSchema,
          breadcrumbs
        ]}
      />

      {/* ── HERO ── */}
      <Section className="min-h-[100vh] flex flex-col justify-center relative !pt-32 !pb-24 overflow-hidden">
        {/* Abstract Architectural Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-[0.15] mix-blend-multiply">
          <motion.svg 
            className="w-[800px] h-[800px] text-gold absolute top-[-100px] lg:top-[-200px]" 
            viewBox="0 0 400 400" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            <motion.circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="0.5" initial={{ pathLength: 0, rotate: -90 }} animate={{ pathLength: 1, rotate: 270 }} transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }} />
            <motion.circle cx="200" cy="200" r="80" stroke="currentColor" strokeWidth="1" initial={{ scale: 0.9, opacity: 0.5 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }} />
            <motion.path d="M 120 400 L 120 280 C 120 230 160 190 200 190 C 240 190 280 230 280 280 L 280 400" stroke="currentColor" strokeWidth="1.5" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 5, ease: "easeInOut", delay: 0.5 }} />
            <motion.line x1="160" y1="200" x2="160" y2="400" stroke="currentColor" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 1, ease: "easeOut" }} />
            <motion.line x1="240" y1="200" x2="240" y2="400" stroke="currentColor" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 1, ease: "easeOut" }} />
            <motion.line x1="200" y1="190" x2="60" y2="350" stroke="currentColor" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 1.5, ease: "easeOut" }} />
            <motion.line x1="200" y1="190" x2="340" y2="350" stroke="currentColor" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 1.5, ease: "easeOut" }} />
            <motion.line x1="200" y1="190" x2="20" y2="400" stroke="currentColor" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 2, ease: "easeOut" }} />
            <motion.line x1="200" y1="190" x2="380" y2="400" stroke="currentColor" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 2, ease: "easeOut" }} />
          </motion.svg>

          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
          <div className="absolute top-0 right-[15%] w-[1px] h-full bg-gradient-to-b from-transparent via-gold/20 to-transparent"></div>
          <div className="absolute top-0 left-[15%] w-[1px] h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent"></div>
        </div>

        <div className="mb-10 relative z-10 flex flex-col items-center text-center">
          <span className="font-label text-gold tracking-[0.2em] text-[10px] uppercase font-semibold mb-6">INTELLECTUAL PROPERTY LAW FIRM · INDIA</span>
          
          <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-4xl flex flex-col items-center">
            <h1 className="leading-[1.1] tracking-tighter font-display text-clamp-5xl mb-6 text-parchment">
              Protecting What <br/>
              <span className="font-script font-normal text-gold text-[1.2em] leading-tight block mt-2 px-4 italic-none">
                You Create.
              </span>
            </h1>
            
            <motion.p 
              className="text-muted text-[16px] md:text-[18px] font-body leading-relaxed mb-10 max-w-[60ch]"
              initial={{ opacity: 0, y: 24 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            >
              Trademark · Patent · Copyright · Design — across India.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center w-full"
              initial={{ opacity: 0, y: 24 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            >
              <Link to="/contact" className="btn-primary group !px-8 !py-4 text-[12px]">
                FREE CONSULTATION <ArrowRight className="ml-2 btn-arrow" size={16} />
              </Link>
              <a href="#services" className="btn-outline !px-8 !py-4 text-[12px]">
                EXPLORE SERVICES
              </a>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      <TickerMarquee />
      <div className="h-10 w-full bg-background relative z-10"></div>

      {/* ── STATS ── */}
      <Section className="!py-0 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-transparent">
          {[{ val: '100+', lbl: 'Clients Served' }, { val: '4+', lbl: 'Years of Excellence' }, { val: '500+', lbl: 'Cases Handled' }, { val: '6+', lbl: 'States Covered' }].map((s, i) => (
            <AnimatedCounter key={i} value={s.val} label={s.lbl} />
          ))}
        </div>
      </Section>

      {/* ── FEATURED SERVICES (Editorial Index) ── */}
      <Section id="services" className="bg-background relative !py-32">
        <div className="mb-16 flex flex-col items-start gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <span className="font-label text-gold block mb-4 text-[11px] uppercase tracking-[0.15em]">SERVICES</span>
            <h2 className="font-bold tracking-tight leading-none font-display text-clamp-3xl whitespace-pre-line">
              What We Protect
            </h2>
          </motion.div>
        </div>

        <motion.div 
          className="flex flex-col"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {services.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <EditorialIndexRow
                number={(i + 1).toString().padStart(2, '0')}
                title={svc.title}
                description={svc.desc}
                to={`/${svc.slug}`}
              />
            </motion.div>
          ))}
          {/* Bottom border for the last item since EditorialIndexRow only adds top border */}
          <div className="border-t border-gold/20 w-full" />
        </motion.div>
      </Section>

      {/* ── WHY CHOOSE US (New Section replacing About Strip) ── */}
      <Section id="why-choose-us" className="bg-surface border-y border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <div className="lg:col-span-7">
            <span className="font-label text-gold block mb-6 text-[11px] uppercase tracking-[0.15em]">WHY CHOOSE US</span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} 
              className="font-bold tracking-tight leading-[1.1] mb-8 font-display text-[42px] lg:text-[56px] text-parchment relative"
            >
              Built for Innovators.{"\n"}Trusted by Businesses.
            </motion.h2>
            <div className="text-muted text-[16px] leading-[1.8] font-body max-w-[60ch]">
              <p className="mb-4">
                We combine technical expertise with deep legal knowledge to provide comprehensive protection for your most valuable assets. 
                Our approach is aggressive, business-first, and tailored to the unique needs of creators and enterprises.
              </p>
              <ul className="space-y-3">
                {['Direct Attorney Access', 'Transparent Flat-Fee Pricing', 'Proactive Threat Monitoring', 'Cross-Disciplinary Technical Team'].map((point, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                    <span className="font-body text-parchment">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link to="/about" className="btn-outline group">
                LEARN MORE ABOUT US
              </Link>
            </div>
          </div>

          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: 30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="glass p-10 md:p-14 border border-gold/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl"></div>
              <div className="flex flex-col gap-6 relative z-10">
                {['Patent Strategy', 'Trademark Protection', 'Copyright Enforcement', 'IP Litigation'].map((w, i) => (
                  <div key={i} className="flex items-center gap-4 group cursor-default">
                    <span className="w-8 h-[1px] bg-gold/50 group-hover:w-12 transition-all duration-500"></span>
                    <span className="font-display italic text-[22px] text-parchment group-hover:text-gold transition-colors duration-300">{w}</span>
                  </div>
                ))}
                <div className="mt-10 pt-10 border-t border-gold/20">
                  <span className="font-label text-[11px] text-muted tracking-[0.2em] uppercase">
                    EST. 2022 — SERVING CLIENTS ACROSS INDIA.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ── PROCESS SECTION ── */}
      <Section id="process" className="bg-background overflow-hidden">
        <div className="mb-24 flex flex-col items-start gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <span className="font-label text-gold block mb-4 text-[11px] uppercase tracking-[0.15em]">OUR PROCESS</span>
            <h2 className="font-bold tracking-tight leading-none font-display text-clamp-3xl">
              How We Work
            </h2>
          </motion.div>
        </div>
        
        <div ref={processRef} className="relative max-w-5xl mx-auto">
          {/* Desktop horizontal line */}
          <div className="hidden md:block absolute top-[24px] left-[10%] right-[10%] h-[1px] bg-border-ui">
            <motion.div className="h-full bg-gold origin-left" style={{ scaleX: lineWidth }} />
          </div>
          
          {/* Mobile vertical line */}
          <div className="md:hidden absolute top-[24px] bottom-[10%] left-[24px] w-[1px] bg-border-ui">
            <motion.div className="w-full bg-gold origin-top" style={{ scaleY: lineHeight }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {steps.map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex flex-row md:flex-col items-start gap-6 md:gap-0"
              >
                <div className="flex-shrink-0 w-12 h-12 md:mb-8 rounded-full bg-surface border-2 border-gold flex items-center justify-center font-mono text-[16px] text-gold font-bold z-10 shadow-[0_0_15px_rgba(200,169,110,0.15)]">
                  {s.num}
                </div>
                <div>
                  <h3 className="font-display text-[20px] text-parchment mb-3">{s.title}</h3>
                  <p className="text-muted text-[14px] font-body leading-relaxed md:pr-4">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FAQ SECTION ── */}
      <Section id="faq" className="bg-surface border-t border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          <motion.div className="lg:col-span-4 lg:sticky lg:top-32 self-start" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <span className="font-label text-gold block mb-6 text-[11px] uppercase tracking-[0.15em]">FAQ</span>
            <h2 className="font-bold tracking-tight leading-[1.1] mb-6 font-display text-[42px] lg:text-[48px] whitespace-pre-line text-parchment">
              Frequently{"\n"}<span className="text-gold italic">Asked</span>{"\n"}Questions
            </h2>
            <p className="text-muted text-[15px] font-body leading-relaxed max-w-[40ch]">
              Find answers to the most common questions about intellectual property protection in India.
            </p>
          </motion.div>
          <div className="lg:col-span-8 pt-2">
            <div className="flex flex-col">
              {faqs.map((f, i) => <FAQItem key={i} faq={f} index={i} isOpen={openFaq === i} onToggle={toggleFaq} />)}
              <div className="border-t border-gold/20 w-full" />
            </div>
          </div>
        </div>
      </Section>

      {/* ── CONTACT CTA SECTION ── */}
      <Section className="bg-background !py-32">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-label text-gold block mb-6 text-[11px] uppercase tracking-[0.15em]">READY TO START?</span>
          <h2 className="font-display font-bold text-[36px] md:text-[48px] mb-8 text-parchment">Protect Your Intellectual Property Today</h2>
          <Link to="/contact" className="btn-primary !px-10 !py-5 text-[13px]">
            SCHEDULE A FREE CONSULTATION <ArrowRight className="ml-2 btn-arrow" size={18} />
          </Link>
        </div>
      </Section>

    </motion.main>
  );
};

export default Home;
