import React, { useEffect, useRef, useState } from 'react';
import { Github, ArrowUpRight, Cpu, ExternalLink } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface Project {
  num: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string; colorClass: string }[];
  githubUrl: string;
  liveUrl?: string;
  huggingFaceUrl?: string;
  videoUrl?: string;
  posterUrl?: string;
  badge: string;
}

const projectsData: Project[] = [
  {
    num: '01',
    category: 'Enterprise Ticket Intelligence',
    name: 'SmartSupport AI',
    tagline: 'TF-IDF & Linear SVM Ticket Triage Engine',
    description:
      'Deployed AI ticket-triage system that predicts support queue and priority, flags low-confidence tickets for human review, redacts PII, estimates rule-based SLA risk and explains predictions.',
    highlights: [
      '16,338 English support tickets, 10 queues and 3 priority levels',
      'Leakage-aware near-duplicate group-aware split: 11,669 / 2,335 / 2,334',
      'Queue test macro-F1 0.6596, priority test macro-F1 0.6181, high-priority recall 0.723',
      'Human-review flags, PII redaction, SLA risk scoring and explainability',
      'SHA-256-verified champion models published on Hugging Face Hub',
    ],
    stack: [
      'Python',
      'scikit-learn',
      'TF-IDF',
      'Linear SVM',
      'MLflow',
      'Hugging Face',
      'Streamlit',
      'FastAPI',
      'Docker',
      'Pytest',
    ],
    metrics: [
      { label: 'Support Tickets', value: '16,338', colorClass: 'text-fg' },
      { label: 'Queue Test Macro-F1', value: '0.6596', colorClass: 'text-ember' },
      { label: 'High-Priority Recall', value: '0.723', colorClass: 'text-teal' },
    ],
    videoUrl: '/videos/smartsupport-demo.mp4',
    posterUrl: '/videos/posters/smartsupport-poster.jpg',
    liveUrl: 'https://smartsupportai.streamlit.app/',
    githubUrl: 'https://github.com/shaikhadnan0123/SmartSupport-AI',
    huggingFaceUrl: 'https://huggingface.co/Adnan014/smartsupport-ai-ticket-classifier',
    badge: 'LIVE DEMO',
  },
  {
    num: '02',
    category: 'FULL-STACK RAG // AI PLATFORM',
    name: 'IntelliDoc-AI',
    tagline: 'Enterprise Retrieval-Augmented Generation Document Engine',
    description:
      'Engineered a production-ready full-stack RAG platform enabling grounded contextual question-answering over uploaded technical PDFs. Implemented end-to-end extraction, semantic vector chunking, and ChromaDB similarity search.',
    highlights: [
      'Engineered chunking, embedding generation, and high-precision semantic retrieval with ChromaDB',
      'Secured FastAPI backend with JWT, Argon2 password hashing, and role-based access control',
      'Deployed on Vercel with Neon serverless PostgreSQL and SQLAlchemy persistence',
    ],
    stack: ['Python', 'FastAPI', 'ChromaDB', 'React', 'Neon PostgreSQL', 'SQLAlchemy', 'JWT / Argon2', 'Vercel'],
    metrics: [
      { label: 'Retrieval Latency', value: '< 180ms', colorClass: 'text-teal' },
      { label: 'Context Grounding', value: '100%', colorClass: 'text-ember' },
      { label: 'Security Standard', value: 'Argon2id', colorClass: 'text-purple' },
    ],
    videoUrl: '/videos/intellidoc-demo.mp4',
    posterUrl: '/videos/posters/intellidoc-poster.jpg',
    liveUrl: 'https://intelli-doc-ai-murex.vercel.app/',
    githubUrl: 'https://github.com/shaikhadnan0123/IntelliDoc-AI',
    badge: 'FEATURED CASE STUDY',
  },
  {
    num: '03',
    category: 'GPU ACCELERATION // GENAI PLATFORM',
    name: 'internAI',
    tagline: 'Automated Resume Parsing & ATS Intelligence Engine',
    description:
      'Developed an end-to-end resume-intelligence platform for the Gen AI APAC Hackathon using Google Gemini. Integrated NVIDIA cuDF GPU analytics to replace standard Pandas operations, accelerating data processing by 18.5x.',
    highlights: [
      'Benchmarked NVIDIA cuDF against Pandas on 100,000 candidate records, slashing runtime from 4.35s to 0.24s (18.5x speedup)',
      'Constructed 5 RESTful Flask endpoints integrated with Google BigQuery data warehouse',
      'Fully containerized with Docker and deployed with CI/CD on Render Cloud',
    ],
    stack: ['Python', 'Flask', 'Google Gemini', 'NVIDIA cuDF', 'Google BigQuery', 'Docker', 'Render'],
    metrics: [
      { label: 'Processing Speedup', value: '18.5x', colorClass: 'text-ember' },
      { label: 'Record Capacity', value: '100k+', colorClass: 'text-teal' },
      { label: 'Cloud Persistence', value: 'BigQuery', colorClass: 'text-purple' },
    ],
    videoUrl: '/videos/internai-demo.mp4',
    posterUrl: '/videos/posters/internai-poster.jpg',
    liveUrl: 'https://internship-tracker-4bt4.onrender.com/',
    githubUrl: 'https://github.com/shaikhadnan0123/internship-tracker',
    badge: 'HACKATHON FINALIST',
  },
  {
    num: '04',
    category: 'PREDICTIVE ML // PRODUCTION PIPELINE',
    name: 'NYC Airbnb Price Predictor',
    tagline: 'Supervised Nightly Rate Valuation Engine',
    description:
      'Developed, tuned, and compared 4 machine learning regression architectures over 47,840 New York City listings. Selected an Extra Trees Regressor achieving an R² of 0.51 and MAE of $38.55, deployed as a REST microservice.',
    highlights: [
      'Performed rigorous EDA, feature transformations, and targeted outlier boundaries ($10–$500)',
      'Evaluated Random Forest, Gradient Boosting, Ridge, and Extra Trees on identical validation splits',
      'Deployed Dockerized Flask REST API backend with responsive React/Vite interface on Vercel',
    ],
    stack: ['Python', 'Scikit-learn', 'NumPy', 'Flask', 'React', 'Docker', 'Render', 'Vercel'],
    metrics: [
      { label: 'Training Corpus', value: '47,840', colorClass: 'text-fg' },
      { label: 'Variance Explained (R²)', value: '0.51', colorClass: 'text-ember' },
      { label: 'Mean Absolute Error', value: '$38.55', colorClass: 'text-teal' },
    ],
    videoUrl: '/videos/airbnb-demo.mp4',
    posterUrl: '/videos/posters/airbnb-poster.jpg',
    liveUrl: 'https://airbnb-price-prediction-dun.vercel.app/',
    githubUrl: 'https://github.com/shaikhadnan0123/airbnb-price-prediction',
    badge: 'PRODUCTION ML',
  },
  {
    num: '05',
    category: 'COMPUTER VISION // DEEP LEARNING',
    name: 'BrainTumor AI',
    tagline: 'Convolutional Neural Network MRI Diagnosis System',
    description:
      'Deep learning diagnostic classifier for multi-class brain tumor detection from magnetic resonance imaging (MRI) scans. Features custom CNN layers with transfer learning, automated image preprocessing, and FastAPI inference.',
    highlights: [
      'Architected CNN feature extraction pipeline with data augmentation (rotations, zoom, contrast normalization)',
      'Trained across multi-class MRI scans to detect glioma, meningioma, pituitary, and normal scans',
      'Packaged real-time image inference endpoint returning classified diagnosis and confidence probabilities',
    ],
    stack: ['Python', 'PyTorch', 'TensorFlow', 'OpenCV', 'FastAPI', 'Matplotlib', 'Docker'],
    metrics: [
      { label: 'Diagnostic Classes', value: '4 Types', colorClass: 'text-purple' },
      { label: 'Inference Latency', value: '< 95ms', colorClass: 'text-teal' },
      { label: 'Framework', value: 'PyTorch / TF', colorClass: 'text-ember' },
    ],
    githubUrl: 'https://github.com/shaikhadnan0123/BrainTumor-AI',
    badge: 'DEEP LEARNING CASE STUDY',
  },
];

interface DemoVideoProps {
  projectName: string;
  videoUrl: string;
  posterUrl?: string;
  liveUrl?: string;
}

const DemoVideo: React.FC<DemoVideoProps> = ({
  projectName,
  videoUrl,
  posterUrl,
  liveUrl,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else if (!video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const videoFrame = (
    <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden border border-line/[0.10] dark:border-white/[0.06] bg-inset/80 dark:bg-bgBase/90 shadow-sm dark:shadow-none">
      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        controls={prefersReducedMotion}
        preload="metadata"
        aria-label={`${projectName} live demo video`}
        className="w-full h-full object-cover"
      />
      <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#121110]/80 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-widest text-[#efece7] shadow-md">
        ▶ LIVE DEMO
      </span>
    </div>
  );

  return (
    <div className="mb-8">
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block max-w-4xl mx-auto rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          {videoFrame}
        </a>
      ) : (
        videoFrame
      )}
      <p className="mt-2.5 text-center font-mono text-xs text-warmGrey tracking-wide">
        Click the video to open the live demo
      </p>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative w-full bg-bgBase abhishek-grid py-24 sm:py-32 px-5 sm:px-8 lg:px-12 select-none overflow-hidden border-t border-line/[0.10] dark:border-white/[0.06] transition-colors duration-300"
    >
      {/* Background Radial Glows */}
      <div className="absolute top-[15%] left-[-5%] w-[450px] h-[450px] rounded-full bg-ember/[0.07] dark:bg-ember/[0.08] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[450px] h-[450px] rounded-full bg-teal/[0.05] dark:bg-teal/[0.06] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <FadeIn delay={0.1} y={20}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-ember">
                  03 // Selected Work
                </span>
                <div className="h-px w-12 bg-ember/30" />
              </div>
            </FadeIn>

            <FadeIn delay={0.15} y={20}>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] text-fg">
                <span>Featured</span> <span className="text-warmGrey">// Case Studies</span>
              </h2>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} y={15}>
            <p className="font-mono text-xs text-warmGrey uppercase tracking-wider">
              [ 05 Production-grade ML & Full-Stack Projects ]
            </p>
          </FadeIn>
        </div>

        {/* 12-Column Project Cards Grid */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {projectsData.map((project, index) => (
            <FadeIn key={project.num} delay={index * 0.1} y={30} className="w-full">
              <div className="group relative rounded-[28px] overflow-hidden border border-line/[0.11] dark:border-white/[0.08] hover:border-ember/40 bg-card/90 backdrop-blur-md transition-all duration-500 shadow-[0_6px_30px_rgba(27,22,18,0.04)] dark:shadow-none hover:shadow-[0_20px_50px_rgb(var(--color-ember)/0.09)]">
                
                {/* Subtle Inner Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-ember/[0.03] via-transparent to-fg/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="p-6 sm:p-8 lg:p-10">
                  {/* Card Header: Index, Category, Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-ember font-semibold tracking-wider">
                        {project.num}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-warmGrey">
                        {project.category}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-teal px-2.5 py-1 rounded bg-teal/10 border border-teal/20">
                      {project.badge}
                    </span>
                  </div>

                  {/* Muted Autoplay Demo Video (when available) */}
                  {project.videoUrl && (
                    <DemoVideo
                      projectName={project.name}
                      videoUrl={project.videoUrl}
                      posterUrl={project.posterUrl}
                      liveUrl={project.liveUrl}
                    />
                  )}

                  {/* Existing Two-Column Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                    
                    {/* Left Column (7 cols): Narrative & Architecture */}
                    <div className="lg:col-span-7 flex flex-col justify-between text-left">
                      <div>
                        {/* Project Title & Tagline */}
                        <h3 className="font-display font-semibold text-2xl sm:text-3xl text-fg group-hover:text-ember transition-colors duration-200 mb-2 tracking-tight">
                          {project.name}
                        </h3>
                        <p className="font-sans text-xs sm:text-sm text-ember font-medium tracking-wide mb-4">
                          {project.tagline}
                        </p>

                        {/* Description */}
                        <p className="font-sans text-sm sm:text-base text-warmGrey leading-relaxed mb-6">
                          {project.description}
                        </p>

                        {/* Technical Highlights / Metrics */}
                        <div className="flex flex-col gap-2.5 mb-8">
                          {project.highlights.map((highlight, hIdx) => (
                            <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-fg/85">
                              <span className="w-1.5 h-1.5 rounded-full bg-ember mt-2 flex-shrink-0" />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom: Stack Badges & CTA Links */}
                      <div className="flex flex-col gap-5 pt-4 border-t border-line/[0.08] dark:border-white/[0.06]">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2.5 py-1 rounded bg-inset dark:bg-bgBase border border-line/[0.10] dark:border-white/[0.06] font-mono text-[11px] text-warmGrey tracking-wider uppercase group-hover:border-line/[0.18] dark:group-hover:border-white/[0.12] transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-1">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 bg-fg text-bgBase hover:bg-ember hover:text-[#faf7f2] dark:hover:text-[#121110] font-medium text-xs uppercase font-mono tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight size={14} />
                            </a>
                          )}

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-warmGrey hover:text-fg transition-colors px-3 py-2"
                          >
                            <Github size={15} />
                            <span>Repository</span>
                          </a>

                          {project.huggingFaceUrl && (
                            <a
                              href={project.huggingFaceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-warmGrey hover:text-fg transition-colors px-3 py-2"
                            >
                              <ExternalLink size={15} />
                              <span>Models</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right Column (5 cols): Visual Metrics & Architecture Panel */}
                    <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-inset/80 dark:bg-bgBase/90 border border-line/[0.10] dark:border-white/[0.06] p-5 sm:p-6 text-left">
                      <div>
                        {/* Terminal-like Header */}
                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-line/[0.08] dark:border-white/[0.06]">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-ember" />
                            <span className="w-2.5 h-2.5 rounded-full bg-teal" />
                            <span className="w-2.5 h-2.5 rounded-full bg-purple" />
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-warmGrey">
                            SYSTEM SPECIFICATION
                          </span>
                        </div>

                        {/* 3 Metrics Cards */}
                        <div className="grid grid-cols-1 gap-3 mb-6">
                          {project.metrics.map((metric, mIdx) => (
                            <div
                              key={mIdx}
                              className="p-3.5 rounded-xl bg-card/85 dark:bg-white/[0.02] border border-line/[0.08] dark:border-white/[0.04] flex items-center justify-between"
                            >
                              <span className="font-mono text-xs text-warmGrey uppercase tracking-wider">
                                {metric.label}
                              </span>
                              <span
                                className={`font-display font-bold text-base sm:text-lg tracking-tight ${metric.colorClass}`}
                              >
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Architecture Feature Highlight */}
                      <div className="p-4 rounded-xl bg-card border border-line/[0.10] dark:border-white/[0.06] flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-ember/10 text-ember flex items-center justify-center flex-shrink-0">
                          <Cpu size={20} />
                        </div>
                        <div>
                          <span className="block font-mono text-[10px] uppercase text-warmGrey tracking-wider">
                            DEPLOYMENT PIPELINE
                          </span>
                          <span className="block font-sans text-xs text-fg font-medium">
                            Containerized Microservice Architecture
                          </span>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};
