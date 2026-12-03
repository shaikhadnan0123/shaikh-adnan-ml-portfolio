import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/themeContext';

const navLinks = [
  { label: 'Work', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'timeline' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const lastScrollY = useRef(0);
  const { theme, toggleTheme } = useTheme();

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    
    setScrolled(currentY > 20);

    if (currentY > 300) {
      setHidden(currentY > lastScrollY.current && currentY - lastScrollY.current > 5);
    } else {
      setHidden(false);
    }
    
    lastScrollY.current = currentY;

    // Detect active section
    const sections = ['hero', 'projects', 'skills', 'timeline', 'about', 'contact'];
    const scrollPosition = currentY + 120;
    for (const sectionId of sections) {
      const el = document.getElementById(sectionId);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(sectionId);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (id === 'top' || id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: hidden && !mobileOpen ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] w-full transition-all duration-300 ${
          scrolled
            ? 'h-20 bg-bgBase/85 backdrop-blur-xl border-b border-line/[0.10] dark:border-white/[0.08] shadow-[0_4px_30px_rgba(27,22,18,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'h-20 bg-bgBase/45 backdrop-blur-md border-b border-line/[0.06] dark:border-white/[0.04]'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full flex justify-between items-center px-5 sm:px-8 lg:px-12">
          
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection('top')}
            className="flex items-center gap-1.5 font-display font-semibold text-lg sm:text-xl tracking-tight text-fg transition-opacity duration-200 hover:opacity-80 z-10"
          >
            <span>Shaikh Adnan</span>
            <span className="w-1.5 h-1.5 rounded-full bg-ember" />
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 bg-card/85 border border-line/[0.10] dark:border-white/[0.08] rounded-full p-1.5 backdrop-blur-md shadow-sm dark:shadow-none">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-fg/[0.08] text-fg shadow-sm'
                      : 'text-warmGrey hover:text-fg'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right Action Bar */}
          <div className="hidden md:flex items-center gap-3">
            {/* Status Indicator */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-fg/[0.03] border border-line/[0.09] dark:border-white/[0.06] font-mono text-[11px] text-teal">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal" />
              </span>
              <span className="tracking-wider uppercase">Open to roles</span>
            </div>

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-full border border-line/[0.12] dark:border-white/[0.08] bg-card/80 hover:border-ember/50 text-warmGrey hover:text-ember flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm dark:shadow-none"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Sun size={16} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Moon size={16} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href="/Shaikh_Adnan_CV_Achievements.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-warmGrey hover:text-fg transition-colors duration-200 px-2.5 py-1.5"
            >
              <FileText size={14} />
              <span>Resume</span>
            </a>

            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-1.5 bg-fg text-bgBase hover:bg-ember hover:text-[#faf7f2] dark:hover:text-[#121110] font-medium text-xs uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-md"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          {/* Mobile Actions: Theme Toggle + Hamburger */}
          <div className="flex md:hidden items-center gap-2 relative z-[110]">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-full border border-line/[0.12] dark:border-white/[0.08] bg-card/80 text-warmGrey hover:text-ember flex items-center justify-center transition-colors duration-200"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-10 h-10 flex items-center justify-center text-fg"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] bg-bgBase/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden p-6"
          >
            <div className="flex flex-col items-center gap-6 w-full max-w-xs">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.06, duration: 0.3 }}
                  onClick={() => scrollToSection(link.id)}
                  className="font-display text-2xl font-semibold tracking-tight text-fg hover:text-ember transition-colors duration-200"
                >
                  {link.label}
                </motion.button>
              ))}

              <div className="w-full h-px bg-line/10 my-2" />

              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.35, duration: 0.3 }}
                href="/Shaikh_Adnan_CV_Achievements.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full border border-line/[0.15] dark:border-white/10 text-sm font-mono uppercase tracking-wider text-fg"
              >
                <FileText size={16} />
                <span>Download Resume</span>
              </motion.a>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                onClick={() => scrollToSection('contact')}
                className="w-full py-3.5 rounded-full bg-ember text-[#faf7f2] dark:text-[#121110] font-medium text-sm uppercase tracking-wider shadow-lg"
              >
                Let&apos;s talk
              </motion.button>
            </div>

            {/* Ambient Ember Glow in Mobile Menu */}
            <div className="absolute bottom-[10%] w-[250px] h-[250px] rounded-full bg-ember/10 blur-[100px] pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
