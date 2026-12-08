import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DisclaimerGate from './components/DisclaimerGate';
import NoticeBanner from './components/NoticeBanner';
import LoadingScreen from './components/LoadingScreen';
import { Logo } from './components/Logo';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const LegalPrivacy = lazy(() => import('./pages/LegalPrivacy'));
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'));
const TermsOfUse = lazy(() => import('./pages/TermsOfUse'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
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
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(
    () => sessionStorage.getItem('mrinjoy_disclaimer_accepted') === 'true'
  );
  const [entered, setEntered] = useState(false);
  const location = useLocation();

  const handleDisclaimerAccept = useCallback(() => {
    setDisclaimerAccepted(true);
  }, []);

  const handleLoaderExit = useCallback(() => {
    setEntered(true);
  }, []);

  const isHomePage = location.pathname === '/';
  const showContent = !isHomePage || disclaimerAccepted;

  return (
    <>
      <ScrollToTop />
      {isHomePage && <DisclaimerGate onAccept={handleDisclaimerAccept} />}

      {(isHomePage || entered) && disclaimerAccepted && (
        <LoadingScreen
          logo={<Logo variant="icon" size={96} inverted={true} />}
          onExit={handleLoaderExit}
        />
      )}

      {showContent && (
        <div className="flex flex-col min-h-screen relative overflow-x-clip">
          <div className="flex-1 flex flex-col">
            <Navbar />
            <AnimatePresence mode="wait">
              <Suspense
                fallback={
                  <div className="min-h-screen bg-cream flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-blue/25 border-t-navy rounded-none animate-spin" />
                  </div>
                }
              >
                <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<Home start={entered} />} />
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
                  <Route path="/cookie-policy" element={<CookiePolicy />} />
                  <Route path="/terms-of-service" element={<TermsOfUse />} />
                  <Route path="/disclaimer" element={<Disclaimer />} />
                  <Route path="/sitemap" element={<Sitemap />} />
                </Routes>
              </Suspense>
            </AnimatePresence>
          </div>
          <Footer />
          <NoticeBanner ready={!isHomePage || entered} />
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
