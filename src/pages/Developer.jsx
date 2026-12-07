import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Mail, ExternalLink, Github } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import ProtectedMailto from '../components/ProtectedMailto';

const Developer = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-ink min-h-screen relative font-body"
    >
      <SEOHead
        title="Designed & Developed by Anirbaan Sarkar (anonically22)"
        description="Site credits and developer profile for Anirbaan Sarkar. Computer Science graduate, AI researcher, and Full-Stack Developer."
        path="/developer"
      />

      <Section className="!pt-36 !pb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="label block mb-6">Site Credits &amp; Developer</span>

          <div className="mb-10">
            <h2 className="font-display font-normal text-[24px] md:text-[32px] text-slate mb-3">
              Designed &amp; Developed by
            </h2>
            <h1 className="font-display font-normal text-[clamp(48px,7vw,84px)] leading-[1.05] mb-6 text-ink">
              Anirbaan Sarkar.
            </h1>

            <p className="font-body text-[15px] font-medium text-slate mb-8">
              Computer Science · AI Research · Product Engineering
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://anirbaansarkar.vercel.app" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Formal Portfolio <ExternalLink className="ml-2 w-4 h-4" />
            </a>
            <a href="https://anonical.vercel.app" target="_blank" rel="noopener noreferrer" className="btn-outline">
              Web Design Studio (anonically22) <ExternalLink className="ml-2 w-4 h-4" />
            </a>
          </div>
        </div>
      </Section>

      <Section className="!py-24 bg-sand border-y border-mist">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7 space-y-12">
            <div>
              <span className="label block mb-6">About</span>
              <div className="space-y-5 text-[17px] leading-[1.65] text-slate">
                <p>
                  I am a Computer Science graduate (B.Tech, Techno India University) with a strong foundation in Machine Learning, Algorithms, and Cloud Computing. I specialize in building &ldquo;product-first minimalist&rdquo; digital experiences, balancing deep engineering with thoughtful UI/UX design.
                </p>
                <p>
                  My professional background spans full-stack engineering, AI/ML research (including published work in cryptographic security), and direct experience as an IP Intern at the Office of the Controller General of Patents, Designs &amp; Trade Marks (O/o CGPDTM). This unique intersection of technology and law allows me to build secure, scalable systems with intellectual property frameworks in mind.
                </p>
                <p>
                  I operate a creative digital identity, <span className="text-ink font-medium mx-1">anonically22</span>, for experimental web design, while pursuing formal software engineering and applied AI research under my own name.
                </p>
              </div>
            </div>

            <div>
              <span className="label block mb-6">Technical Skills</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-6">
                <div>
                  <h4 className="font-display font-normal text-[20px] text-ink mb-2">Languages</h4>
                  <p className="text-[16px] text-slate leading-[1.6]">Python, Java, C++, JavaScript, SQL</p>
                </div>
                <div>
                  <h4 className="font-display font-normal text-[20px] text-ink mb-2">Frameworks</h4>
                  <p className="text-[16px] text-slate leading-[1.6]">React, Node.js, TensorFlow, Pandas, Framer Motion, Vite</p>
                </div>
                <div>
                  <h4 className="font-display font-normal text-[20px] text-ink mb-2">Infrastructure</h4>
                  <p className="text-[16px] text-slate leading-[1.6]">Git, AWS, PostgreSQL, Supabase, Vercel</p>
                </div>
                <div>
                  <h4 className="font-display font-normal text-[20px] text-ink mb-2">Domains</h4>
                  <p className="text-[16px] text-slate leading-[1.6]">Machine Learning, Full-Stack Dev, Cryptography</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-12">
            <div>
              <span className="label block mb-6">Experience</span>
              <div className="space-y-8">
                <div className="relative pl-6 border-l border-mist">
                  <h4 className="font-display font-normal text-[20px] text-ink">IP Intern</h4>
                  <p className="text-[15px] text-slate font-medium mb-2">O/o CGPDTM, Kolkata</p>
                  <p className="text-[16px] text-slate leading-[1.6]">
                    Hands-on exposure to IPR law, patent classification, and trademark analysis. Produced academic research on IP filings.
                  </p>
                </div>
                <div className="relative pl-6 border-l border-mist">
                  <h4 className="font-display font-normal text-[20px] text-ink">AI/ML Research Intern</h4>
                  <p className="text-[15px] text-slate font-medium mb-2">Leonard Corporate Solutions</p>
                  <p className="text-[16px] text-slate leading-[1.6]">
                    Developed and evaluated ML models end-to-end. Collaborated on applied AI research and data engineering.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-cream border-t border-mist rounded-[2px] p-8">
              <span className="label block mb-6">Connect</span>
              <div className="flex flex-col gap-4">
                <ProtectedMailto email="anirbaandsarkar@gmail.com" className="flex items-center gap-3 group">
                  <Mail className="w-5 h-5 text-slate group-hover:text-ink transition-colors" />
                  <span className="text-[16px] text-slate group-hover:text-ink transition-colors">
                    anirbaandsarkar@gmail.com
                  </span>
                </ProtectedMailto>
                <a href="https://github.com/anonically22" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <Github className="w-5 h-5 text-slate group-hover:text-ink transition-colors" />
                  <span className="text-[16px] text-slate group-hover:text-ink transition-colors">
                    github.com/anonically22
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="!py-14 bg-cream">
        <div className="pt-8 border-t border-mist text-center">
          <p className="font-body text-[14px] text-slate max-w-3xl mx-auto leading-relaxed">
            Website designed and developed by Anirbaan Sarkar (anonically22) for MRINJOY Partners. All branding, content, and intellectual property belong to MRINJOY Partners.
          </p>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Developer;
