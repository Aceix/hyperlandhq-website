
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from './ThemeContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll(); // the page may already be scrolled
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Works', path: '/works' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        // The border is always there, only transparent: adding it on scroll makes it
        // fade in from the text colour, which flashes a dark line.
        className={`fixed top-0 left-0 right-0 z-[100] border-b transition-[height,background-color,border-color,backdrop-filter] duration-300 ${scrolled
          ? 'bg-ground/80 backdrop-blur-md border-line h-16'
          : 'bg-ground/0 backdrop-blur-none border-transparent h-20'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <Link to="/" className="flex relative z-50" aria-label="HyperlandHQ home">
            <Logo className="text-logo" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-sm font-medium text-ink-body hover:text-ink transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-1 relative z-50">
            <button
              type="button"
              className="w-11 h-11 -mr-3 max-md:mr-0 flex items-center justify-center text-ink-body hover:text-ink transition-colors cursor-pointer"
              onClick={(e) => toggleTheme(e.currentTarget)}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Nav Toggle */}
            <button
              className="md:hidden p-2 text-ink relative z-50"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Menu — sibling of <nav> (not a child) so the nav's
          backdrop-blur can't become its containing block and trap it inside
          the navbar box. z-[90] keeps it above all page content while the
          nav bar (z-[100]) with the toggle stays clickable on top. */}
      <div
        className={`md:hidden fixed inset-0 bg-ground z-[90] transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="px-6 pt-32 flex flex-col space-y-8 h-full overflow-y-auto pb-12">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`text-4xl font-bold transition-colors ${isActive(item.path) ? 'text-green-600 dark:text-green-500' : 'text-ink hover:text-green-600 dark:hover:text-green-500'
                }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-black dark:border-t dark:border-neutral-800 pt-16 pb-8 md:pt-24 md:pb-12 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 md:mb-20 space-y-8 md:space-y-0 md:space-y-0">
          <div>
            <Link to="/" className="inline-flex mb-4" aria-label="HyperlandHQ home">
              <Logo className="text-white" />
            </Link>
            <p className="text-neutral-300 text-sm max-w-xs leading-relaxed">
              HyperlandHQ is a product-focused software studio and consultancy helping companies design, build, and scale dependable digital products.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div className="flex flex-col space-y-3">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Company</span>
              <Link to="/" className="text-sm text-neutral-200 hover:text-white transition-colors">Home</Link>
              <Link to="/works" className="text-sm text-neutral-200 hover:text-white transition-colors">Works</Link>
              <Link to="/about" className="text-sm text-neutral-200 hover:text-white transition-colors">About</Link>
              <Link to="/contact" className="text-sm text-neutral-200 hover:text-white transition-colors">Contact</Link>
            </div>
            <div className="flex flex-col space-y-3">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Social</span>
              <a href="https://twitter.com/hyperlandhq" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-200 hover:text-white transition-colors">Twitter</a>
              <a href="https://github.com/hyperlandhq" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-200 hover:text-white transition-colors">GitHub</a>
              <a href="https://linkedin.com/company/hyperlandhq" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-200 hover:text-white transition-colors">LinkedIn</a>
            </div>
            <div className="flex flex-col space-y-3">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Legal</span>
              <Link to="/privacy" className="text-sm text-neutral-200 hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-sm text-neutral-200 hover:text-white transition-colors">Terms and Conditions</Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-neutral-800 text-neutral-400 text-[10px] uppercase tracking-widest font-bold">
          <p>&copy; {new Date().getFullYear()} HyperlandHQ. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isCaptionHype = location.pathname.startsWith('/works/caption-hype');

  return (
    // `overflow-x-clip`, not `hidden`: hidden creates a scroll container, which
    // breaks the pinned Works section. CaptionHype has its own light identity
    // and does not follow the theme.
    <div
      className={`min-h-screen flex flex-col overflow-x-clip ${isCaptionHype ? 'bg-white text-neutral-900 scheme-light' : 'bg-ground'}`}
    >
      {!isCaptionHype && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!isCaptionHype && <Footer />}
    </div>
  );
};
