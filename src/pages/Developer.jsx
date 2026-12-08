import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Mail, ArrowUpRight, Github } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import ProtectedMailto from '../components/ProtectedMailto';
import MaskReveal from '../components/MaskReveal';
import RollButton from '../components/RollButton';

const Developer = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-navy min-h-screen relative font-body"
    >
      <SEOHead
        title="Designed & Developed by Anirbaan Sarkar (anonically22)"
        description="Site credits and developer profile for Anirbaan Sarkar. Computer Science graduate, AI researcher, and Full-Stack Developer."
        path="/developer"
      />

      <Section className="!pt-36 !pb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="type-eyebrow uppercase block mb-6 text-blue">Site Credits &amp; Developer</span>

          <div className="mb-10">
            <h2 className="type-h3 text-blue mb-3">
              Designed &amp; Developed by
            </h2>
            <MaskReveal
              as="h1"
              mode="mount"
              className="type-display mb-6 text-navy"
              lines={['Anirbaan Sarkar.']}
            />

            <p className="type-eyebrow text-blue mb-8">
              Computer Science · AI Research · Product Engineering
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <RollButton href="https://anirbaansarkar.vercel.app" external variant="primary">
              Formal Portfolio <ArrowUpRight className="w-4 h-4" />
            </RollButton>
            <RollButton href="https://anonical.vercel.app" external variant="outline">
              Web Design Studio (anonically22) <ArrowUpRight className="w-4 h-4" />
            </RollButton>
          </div>
        </div>
      </Section>

      <Section className="!py-24 bg-blue/[0.06] border-y border-navy/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7 space-y-12">
            <div>
              <span className="type-eyebrow uppercase block mb-6 text-navy">About</span>
              <div className="space-y-5 type-body text-navy">
                <p>
                  I am a Computer Science graduate (B.Tech, Techno India University) with a strong foundation in Machine Learning, Algorithms, and Cloud Computing. I specialize in building &ldquo;product-first minimalist&rdquo; digital experiences, balancing deep engineering with thoughtful UI/UX design.
                </p>
                <p>
                  My professional background spans full-stack engineering, AI/ML research (including published work in cryptographic security), and direct experience as an IP Intern at the Office of the Controller General of Patents, Designs &amp; Trade Marks (O/o CGPDTM). This unique intersection of technology and law allows me to build secure, scalable systems with intellectual property frameworks in mind.
                </p>
                <p>
                  I operate a creative digital identity, <span className="text-navy font-medium mx-1">anonically22</span>, for experimental web design, while pursuing formal software engineering and applied AI research under my own name.
                </p>
              </div>
            </div>

            <div>
              <span className="type-eyebrow uppercase block mb-6 text-navy">Technical Skills</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-6">
                <div>
                  <h4 className="type-h3 text-navy mb-2">Languages</h4>
                  <p className="type-body text-navy">Python, Java, C++, JavaScript, SQL</p>
                </div>
                <div>
                  <h4 className="type-h3 text-navy mb-2">Frameworks</h4>
                  <p className="type-body text-navy">React, Node.js, TensorFlow, Pandas, Framer Motion, Vite</p>
                </div>
                <div>
                  <h4 className="type-h3 text-navy mb-2">Infrastructure</h4>
                  <p className="type-body text-navy">Git, AWS, PostgreSQL, Supabase, Vercel</p>
                </div>
                <div>
                  <h4 className="type-h3 text-navy mb-2">Domains</h4>
                  <p className="type-body text-navy">Machine Learning, Full-Stack Dev, Cryptography</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-12">
            <div>
              <span className="type-eyebrow uppercase block mb-6 text-navy">Experience</span>
              <div className="space-y-8">
                <div className="relative pl-6 border-l border-navy/40">
                  <h4 className="type-h3 text-navy">IP Intern</h4>
                  <p className="type-ui text-navy mb-2">O/o CGPDTM, Kolkata</p>
                  <p className="type-body text-navy">
                    Hands-on exposure to IPR law, patent classification, and trademark analysis. Produced academic research on IP filings.
                  </p>
                </div>
                <div className="relative pl-6 border-l border-navy/40">
                  <h4 className="type-h3 text-navy">AI/ML Research Intern</h4>
                  <p className="type-ui text-navy mb-2">Leonard Corporate Solutions</p>
                  <p className="type-body text-navy">
                    Developed and evaluated ML models end-to-end. Collaborated on applied AI research and data engineering.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-cream border-t border-navy rounded-[2px] p-8">
              <span className="type-eyebrow uppercase block mb-6 text-blue">Connect</span>
              <div className="flex flex-col gap-4">
                <ProtectedMailto email="anirbaandsarkar@gmail.com" className="flex items-center gap-3 group">
                  <Mail className="w-5 h-5 text-blue group-hover:text-navy transition-colors" />
                  <span className="type-body text-blue group-hover:text-navy transition-colors">
                    anirbaandsarkar@gmail.com
                  </span>
                </ProtectedMailto>
                <a href="https://github.com/anonically22" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <Github className="w-5 h-5 text-blue group-hover:text-navy transition-colors" />
                  <span className="type-body text-blue group-hover:text-navy transition-colors">
                    github.com/anonically22
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="!py-14 bg-cream">
        <div className="pt-8 border-t border-blue/25 text-center">
          <p className="type-body text-[15px] text-blue max-w-3xl mx-auto">
            Website designed and developed by Anirbaan Sarkar (anonically22) for MRINJOY Partners. All branding, content, and intellectual property belong to MRINJOY Partners.
          </p>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Developer;
