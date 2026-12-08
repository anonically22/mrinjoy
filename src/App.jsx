import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DisclaimerGate from './components/DisclaimerGate';
import NoticeBanner from './components/NoticeBanner';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const LegalPrivacy = lazy(() => import('./pages/LegalPrivacy'));
const TermsOfUse = lazy(() => import('./pages/TermsOfUse'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const PracticeAreas = lazy(() => import('./pages/PracticeAreas'));
const Trademark = lazy(() => import('./pages/Trademark'));
const Patent = lazy(() => import('./pages/Patent'));
const Copyright = lazy(() => import('./pages/Copyright'));
const Design = lazy(() => import('./pages/Design'));
const IPConsultation = lazy(() => import('./pages/IPConsultation'));
const Process = lazy(() => import('./pages/Process'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const Developer = lazy(() => import('./pages/Developer'));
const WebDevelopment = lazy(() => import('./pages/WebDevelopment'));
const TrademarkKolkata = lazy(() => import('./pages/TrademarkKolkata'));
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent = () => {
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [alreadyLoaded] = useState(
    () => sessionStorage.getItem('mrinjoy_loaded') === 'true'
  );
  const [loaderDone, setLoaderDone] = useState(() => alreadyLoaded);
  const [skipped, setSkipped] = useState(false);
  const location = useLocation();

  const handleDisclaimerAccept = useCallback(() => {
    setDisclaimerAccepted(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const isHomePage = location.pathname === '/';

  // Click or key press skips the home loader & entrance sequence
  useEffect(() => {
    if (!isHomePage || !disclaimerAccepted || alreadyLoaded || skipped) return;

    const handleSkip = () => {
      sessionStorage.setItem('mrinjoy_loaded', 'true');
      setSkipped(true);
      setLoaderDone(true);
    };

    const timer = setTimeout(() => {
      window.addEventListener('click', handleSkip, { once: true });
      window.addEventListener('keydown', handleSkip, { once: true });
    }, 50);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('click', handleSkip);
      window.removeEventListener('keydown', handleSkip);
    };
  }, [isHomePage, disclaimerAccepted, alreadyLoaded, skipped]);

  const showContent = !isHomePage || disclaimerAccepted;
  const runHomeEntrance = isHomePage && disclaimerAccepted && !alreadyLoaded && !skipped;

  return (
    <>
      <ScrollToTop />
      {isHomePage && <DisclaimerGate onAccept={handleDisclaimerAccept} />}

      {isHomePage && disclaimerAccepted && !loaderDone && (
        <LoadingScreen onComplete={handleLoaderComplete} skip={skipped} />
      )}

      {showContent && (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
          <Navbar delayReveal={runHomeEntrance ? 1.3 : 0} />
          <AnimatePresence mode="wait">
            <Suspense
              fallback={
                <div className="min-h-screen bg-cream flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-sand border-t-navy rounded-none animate-spin" />
                </div>
              }
            >
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home runEntrance={runHomeEntrance} />} />
                <Route path="/practice-areas" element={<PracticeAreas />} />
                <Route path="/trademark" element={<Trademark />} />
                <Route path="/patent" element={<Patent />} />
                <Route path="/copyright" element={<Copyright />} />
                <Route path="/design" element={<Design />} />
                <Route path="/ip-consultation" element={<IPConsultation />} />
                <Route path="/about" element={<About />} />
                <Route path="/process" element={<Process />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/developer" element={<Developer />} />
                <Route path="/web-development" element={<WebDevelopment />} />
                <Route path="/trademark-registration-kolkata" element={<TrademarkKolkata />} />
                <Route path="/blog" element={<BlogIndex />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/privacy-policy" element={<LegalPrivacy />} />
                <Route path="/terms-of-service" element={<TermsOfUse />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
              </Routes>
            </Suspense>
          </AnimatePresence>
          <Footer />
          <NoticeBanner />
        </div>
      )}
    </>
  );
};

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppContent />
    </Router>
  );
}

export default App;
