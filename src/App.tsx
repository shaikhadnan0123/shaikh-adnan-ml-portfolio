import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SmoothScroll } from './components/SmoothScroll';
import { PageLoader } from './components/PageLoader';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CodingProfilesSection } from './components/CodingProfilesSection';
import { FadeIn } from './components/FadeIn';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ImpactBand } from './components/ImpactBand';
import { AsteriskStar } from './components/AsteriskStar';
import { Mail, Github, Linkedin, Phone, MapPin, ArrowUp, FileText } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      {/* Custom Cursor (desktop only) */}
      <CustomCursor />

      {/* Page Loader */}
      <AnimatePresence>
        {loading && <PageLoader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {/* Main App */}
      <ScrollProgressBar />
      <SmoothScroll>
        <div className="bg-bgBase min-h-screen text-fg font-sans selection:bg-ember/30 selection:text-fg overflow-x-clip relative transition-colors duration-300">
          
          {/* Sticky 80px Navbar */}
          <Navbar />

          {/* 1. Hero Section with Constellation & Rotating Word */}
          <HeroSection />

          {/* Dark Full-Width Band with Large Olive Asterisk */}
          <ImpactBand />

          {/* 2. Selected Work / 12-Column Projects Cards */}
          <ProjectsSection />

          {/* 3. Skills Section with 5-Bar Ratings */}
          <SkillsSection />

          {/* 4. Experience & Career Journey (Timeline) */}
          <TimelineSection />

          {/* 5. About Section (2-Column Portrait & Narrative) */}
          <AboutSection />

          {/* 6. Certifications & Credentials */}
          <CertificationsSection />

          {/* 7. Coding Profiles */}
          <CodingProfilesSection />

          {/* 8. Contact Footer */}
          <footer
            id="contact"
            className="w-full bg-bgBase abhishek-grid border-t border-line/[0.10] dark:border-white/[0.08] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 text-center flex flex-col items-center justify-center relative overflow-hidden select-none transition-colors duration-300"
          >
            {/* Soft Ambient Ember Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-ember/[0.08] blur-[150px] pointer-events-none" />

            {/* Large Olive Asterisk Decor (right-side, vertically centred, partly cropped) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-85px] sm:right-[-95px] lg:right-[-90px] top-1/2 -translate-y-1/2 z-0 opacity-20 sm:opacity-35 lg:opacity-70"
            >
              <AsteriskStar
                size={300}
                color="var(--green-olive)"
                speed={24}
                className="w-[180px] h-[180px] md:w-[300px] md:h-[300px]"
              />
            </div>

            <div className="max-w-4xl mx-auto z-10 relative flex flex-col items-center">
              
              <FadeIn delay={0.1} y={20}>
                <div className="flex items-center gap-3 mb-4 justify-center">
                  <span className="font-mono text-xs uppercase tracking-widest text-ember">
                    08 // Get In Touch
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={0.15} y={25}>
                <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-fg mb-6">
                  <span>Let&apos;s Build</span> <span className="text-warmGrey">// Something Powerful</span>
                </h2>
              </FadeIn>

              <FadeIn delay={0.2} y={20}>
                <p className="font-sans text-warmGrey text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                  Open for Machine Learning Engineer, AI Developer, and Data Science opportunities. Available for hybrid and remote roles.
                </p>
              </FadeIn>

              {/* Direct Info */}
              <FadeIn delay={0.25} y={15} className="flex flex-wrap items-center justify-center gap-6 mb-12 font-mono text-xs uppercase tracking-wider text-warmGrey">
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-ember" />
                  <span>+91 9307908194</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-teal" />
                  <span>Hyderabad, Telangana, India</span>
                </div>
              </FadeIn>

              {/* Contact Buttons */}
              <FadeIn delay={0.3} y={20} className="flex flex-wrap items-center justify-center gap-4 mb-16 w-full">
                <a
                  href="mailto:adnanmujtabba5682@gmail.com"
                  className="inline-flex items-center gap-2.5 bg-fg text-bgBase hover:bg-ember hover:text-[#faf7f2] dark:hover:text-[#121110] font-medium text-xs sm:text-sm font-mono uppercase tracking-wider px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-md"
                >
                  <Mail size={16} />
                  <span>adnanmujtabba5682@gmail.com</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/shaikhadnan-ml/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-card hover:bg-fg/[0.05] border border-line/[0.12] dark:border-white/[0.1] hover:border-ember/50 text-fg font-medium text-xs sm:text-sm font-mono uppercase tracking-wider px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm dark:shadow-none"
                >
                  <Linkedin size={16} className="text-ember" />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href="/Shaikh_Adnan_CV_Achievements.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-card hover:bg-fg/[0.05] border border-line/[0.12] dark:border-white/[0.1] hover:border-ember/50 text-fg font-medium text-xs sm:text-sm font-mono uppercase tracking-wider px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm dark:shadow-none"
                >
                  <FileText size={16} className="text-teal" />
                  <span>Download Resume</span>
                </a>
              </FadeIn>

              {/* Social icons row */}
              <FadeIn delay={0.35} y={15} className="flex items-center gap-4 mb-16">
                <a
                  href="https://github.com/shaikhadnan0123"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-line/[0.12] dark:border-white/[0.08] bg-card flex items-center justify-center text-warmGrey hover:text-ember hover:border-ember/40 transition-all duration-300 hover:-translate-y-0.5 shadow-sm dark:shadow-none"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/in/shaikhadnan-ml/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-line/[0.12] dark:border-white/[0.08] bg-card flex items-center justify-center text-warmGrey hover:text-ember hover:border-ember/40 transition-all duration-300 hover:-translate-y-0.5 shadow-sm dark:shadow-none"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </FadeIn>

              {/* Footer Base Info */}
              <div className="w-full flex flex-col sm:flex-row justify-between items-center border-t border-line/[0.10] dark:border-white/[0.06] pt-8 gap-4 font-mono text-xs text-warmGrey uppercase tracking-wider">
                <span>&copy; {new Date().getFullYear()} SHAIKH ADNAN // ALL RIGHTS RESERVED</span>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="flex items-center gap-1.5 hover:text-fg transition-colors"
                >
                  <span>BACK TO TOP</span>
                  <ArrowUp size={14} className="text-ember" />
                </button>
              </div>

            </div>
          </footer>

        </div>
      </SmoothScroll>
    </>
  );
}

export default App;
