import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { AsteriskStar } from './AsteriskStar';
import { useTheme } from '../context/themeContext';

const rotatingPhrases = [
  'multi-agent RAG',
  'deep learning pipelines',
  'LLM architectures',
  'production AI systems',
];

export const HeroSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Rotating phrase timer
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  // Node / Constellation canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const nodesCount = Math.floor((width * height) / 16000);
    const nodes = Array.from({ length: Math.min(Math.max(nodesCount, 25), 55) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.5 + 1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';

      // Draw connecting lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * (isDark ? 0.13 : 0.16);
            ctx.strokeStyle = isDark
              ? `rgba(241, 144, 58, ${alpha})`
              : `rgba(171, 72, 0, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw & update nodes
      for (const node of nodes) {
        ctx.fillStyle = isDark
          ? 'rgba(239, 236, 231, 0.45)'
          : 'rgba(27, 22, 18, 0.30)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const skillPills = ['PYTHON', 'PYTORCH', 'SCIKIT-LEARN', 'FASTAPI', 'GEMINI / RAG', 'DOCKER', 'CHROMA DB'];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-bgBase abhishek-grid flex items-center justify-center pt-28 pb-16 px-5 sm:px-8 lg:px-12 overflow-hidden select-none transition-colors duration-300"
    >
      {/* Constellation Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-75"
      />

      {/* Ambient Glow Layer */}
      {/* Top-left Ember Glow */}
      <div className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-ember/[0.10] dark:bg-ember/[0.12] blur-[140px] pointer-events-none z-0" />
      {/* Top-right Purple Glow */}
      <div className="absolute top-10 right-[-10%] w-[520px] h-[520px] rounded-full bg-purple/[0.06] dark:bg-purple/[0.09] blur-[150px] pointer-events-none z-0" />
      {/* Bottom-center Teal Glow */}
      <div className="absolute bottom-[-10%] left-1/3 w-[450px] h-[450px] rounded-full bg-teal/[0.06] dark:bg-teal/[0.07] blur-[140px] pointer-events-none z-0" />

      {/* Main Container */}
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center z-10">
        
        {/* Left Column (7 cols): Headline, Bio, Mono Pills, CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Section Mono Label */}
          <FadeIn delay={0.1} y={20}>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-fg/[0.03] border border-line/[0.10] dark:border-white/[0.08] backdrop-blur-md mb-6 w-fit">
              <span className="relative flex items-center justify-center w-[10px] h-[10px] flex-shrink-0">
                <span
                  aria-hidden="true"
                  className="availability-dot absolute inset-0 rounded-full"
                  style={{ backgroundColor: 'var(--green-lime)' }}
                />
                <span
                  className="relative inline-flex w-[10px] h-[10px] rounded-full"
                  style={{ backgroundColor: 'var(--green-lime)' }}
                />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-fg/80">
                01 // Machine Learning Engineer
              </span>
            </div>
          </FadeIn>

          {/* Two-Tone Headline with Rotating Ember Word */}
          <FadeIn delay={0.2} y={25}>
            <div className="flex items-start gap-3 sm:gap-4 mb-6">
              <AsteriskStar
                size={36}
                color="var(--green-lime)"
                speed={12}
                className="flex-shrink-0 mt-1 sm:mt-2 md:mt-4 lg:mt-6 w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10"
              />
              <h1 className="font-display font-semibold text-[clamp(2.5rem,6.8vw,5.5rem)] tracking-[-0.045em] leading-[0.98] text-fg">
                <span>I engineer</span> <br />
                <span className="text-warmGrey">predictive models &</span> <br />
                <span className="inline-block min-h-[1.1em]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingPhrases[index]}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="bg-gradient-to-r from-fg via-emberSoft to-ember bg-clip-text text-transparent inline-block"
                    >
                      {rotatingPhrases[index]}
                    </motion.span>
                  </AnimatePresence>
                </span> <br />
                <span className="text-warmGrey">
                  for{' '}
                  <em className="italic" style={{ color: 'var(--green-lime)' }}>
                    real-world
                  </em>{' '}
                  scale.
                </span>
              </h1>
            </div>
          </FadeIn>

          {/* Narrative Bio */}
          <FadeIn delay={0.3} y={20}>
            <p className="text-warmGrey font-sans font-normal text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              Adnan is an AI & Machine Learning Engineer based in Hyderabad, specializing in
              end-to-end predictive systems, FastAPI microservices, RAG architectures, and
              GPU-accelerated data pipelines.
            </p>
          </FadeIn>

          {/* Mono Skill Pills */}
          <FadeIn delay={0.35} y={15}>
            <div className="flex flex-wrap gap-2 mb-10">
              {skillPills.map((pill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-md bg-card border border-line/[0.10] dark:border-white/[0.08] font-mono text-xs text-warmGrey hover:text-fg hover:border-ember/50 transition-colors duration-200 shadow-sm dark:shadow-none"
                >
                  {pill}
                </span>
              ))}
            </div>
          </FadeIn>

          {/* Action CTAs */}
          <FadeIn delay={0.4} y={15}>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 bg-fg text-bgBase hover:bg-ember hover:text-[#faf7f2] dark:hover:text-[#121110] font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg group"
              >
                <span>Explore Selected Work</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="/Shaikh_Adnan_CV_Achievements.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-card hover:bg-fg/[0.05] border border-line/[0.12] dark:border-white/[0.1] hover:border-ember/50 text-fg font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm dark:shadow-none"
              >
                <FileText size={16} className="text-ember" />
                <span>Resume CV</span>
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right Column (5 cols): Portrait Showcase + Stats Cards */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <FadeIn delay={0.25} y={30} className="w-full max-w-md">
            
            {/* Card wrapper with warm glow behind it */}
            <div className="relative group">
              {/* Warm Ember Glow behind portrait */}
              <div className="absolute -inset-1 rounded-[36px] bg-gradient-to-b from-ember/25 via-transparent to-purple/15 blur-xl opacity-50 dark:opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Main Card Container */}
              <div className="relative rounded-[32px] overflow-hidden border border-line/[0.12] dark:border-white/[0.1] bg-card/90 backdrop-blur-md shadow-xl dark:shadow-2xl p-3 transition-colors duration-300">
                
                {/* Photo frame */}
                <div className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden bg-bgBase">
                  <img
                    src="/adnan_profile_v2.jpg"
                    alt="Shaikh Adnan"
                    className="w-full h-full object-cover object-top filter brightness-[0.98] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 dark:from-[#181614]/90 dark:via-transparent dark:to-black/20 pointer-events-none" />

                  {/* Top-Right Floating "Currently Building" Badge */}
                  <div className="absolute top-3.5 right-3.5 bg-card/90 backdrop-blur-md border border-line/[0.14] dark:border-white/[0.12] rounded-xl px-3.5 py-2 shadow-xl select-none">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-teal" />
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-warmGrey">
                        Currently Building
                      </span>
                    </div>
                    <p className="text-xs font-medium text-fg whitespace-nowrap">
                      IntelliDoc-AI & ML Pipelines
                    </p>
                  </div>

                  {/* Bottom Portrait Info */}
                  <div className="absolute bottom-3 left-3 right-3 bg-card/90 backdrop-blur-md border border-line/[0.12] dark:border-white/[0.08] rounded-2xl p-3.5 text-left shadow-lg">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="font-display font-semibold text-base text-fg tracking-tight">
                          Shaikh Adnan
                        </h3>
                        <p className="text-xs text-warmGrey font-sans">
                          B.E. AI & ML · Osmania University
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded font-mono text-[10px] uppercase text-ember bg-ember/10 border border-ember/20">
                        2022–2026
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3 Quick Stats Under Photo */}
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-line/[0.08] dark:border-white/[0.06] text-center">
                  <div className="py-1">
                    <span className="block font-display font-bold text-lg text-fg">8.08</span>
                    <span className="block font-mono text-[10px] uppercase text-warmGrey tracking-wider">CGPA</span>
                  </div>
                  <div className="py-1 border-x border-line/[0.08] dark:border-white/[0.06]">
                    <span className="block font-display font-bold text-lg text-ember">18.5x</span>
                    <span className="block font-mono text-[10px] uppercase text-warmGrey tracking-wider">cuDF Speed</span>
                  </div>
                  <div className="py-1">
                    <span className="block font-display font-bold text-lg text-teal">100+</span>
                    <span className="block font-mono text-[10px] uppercase text-warmGrey tracking-wider">DSA Solved</span>
                  </div>
                </div>

              </div>
            </div>

          </FadeIn>
        </div>

      </div>
    </section>
  );
};
