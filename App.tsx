
import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ThemeProvider } from './components/ThemeContext';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import CaptionHype from './pages/CaptionHype';
import CaptionHypePrivacy from './pages/CaptionHypePrivacy';
import CaptionHypeTerms from './pages/CaptionHypeTerms';
import NotFound from './pages/NotFound';

// Scroll to top and trigger page animation
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname, hash } = useLocation();
  
  // Before paint and instant: the site-wide smooth scrolling would otherwise glide
  // through the new page and leave the navbar in its scrolled state.
  React.useLayoutEffect(() => {
    const anchor = hash && document.getElementById(hash.slice(1));
    if (anchor) {
      anchor.scrollIntoView({ behavior: 'instant' });
    } else if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Layout>
        <PageWrapper>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/works" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/works/caption-hype" element={<CaptionHype />} />
            <Route path="/works/caption-hype/privacy" element={<CaptionHypePrivacy />} />
            <Route path="/works/caption-hype/terms" element={<CaptionHypeTerms />} />
            {/* Legacy redirects — CaptionHype now lives under /works */}
            <Route path="/captionhype" element={<Navigate to="/works/caption-hype" replace />} />
            <Route path="/captionhype/privacy" element={<Navigate to="/works/caption-hype/privacy" replace />} />
            <Route path="/captionhype/terms" element={<Navigate to="/works/caption-hype/terms" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageWrapper>
      </Layout>
    </ThemeProvider>
  );
};

export default App;
