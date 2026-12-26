import React from 'react';
import { FadeIn } from './FadeIn';
import { MapPin, GraduationCap, Briefcase, Sparkles, ArrowRight, FileText } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-bgBase abhishek-grid py-24 sm:py-32 px-5 sm:px-8 lg:px-12 select-none overflow-hidden border-t border-line/[0.10] dark:border-white/[0.06] transition-colors duration-300"
    >
      {/* Background Soft Glows */}
      <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] rounded-full bg-ember/[0.07] dark:bg-ember/[0.08] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-purple/[0.05] dark:bg-purple/[0.06] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Mono Label */}
        <FadeIn delay={0.1} y={20}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-ember">
              02 // About The Engineer
            </span>
            <div className="h-px w-12 bg-ember/30" />
          </div>
        </FadeIn>

        {/* Two-Tone Section Heading */}
        <FadeIn delay={0.15} y={20}>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] text-fg mb-12 sm:mb-16">
            <span>The Mind</span> <span className="text-warmGrey">// Behind The Models</span>
          </h2>
        </FadeIn>

        {/* 2-Column Layout: Portrait on Left, Bio on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Portrait Card (~350px-400px) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <FadeIn delay={0.2} y={30} className="w-full max-w-sm">
              <div className="relative group">
                {/* Ambient Ember Glow */}
                <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-tr from-ember/25 via-transparent to-teal/20 blur-xl opacity-50 dark:opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative rounded-[28px] overflow-hidden border border-line/[0.12] dark:border-white/[0.1] bg-card shadow-xl dark:shadow-2xl p-2.5 transition-colors duration-300">
                  <div className="relative w-full aspect-[4/5] rounded-[20px] overflow-hidden bg-bgBase">
                    <img
                      src="/adnan_profile_v2.jpg"
                      alt="Shaikh Adnan portrait"
                      className="w-full h-full object-cover filter brightness-[0.97] transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent dark:from-[#181614] dark:via-transparent dark:to-transparent opacity-80 pointer-events-none" />

                    {/* Badge Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-card/90 backdrop-blur-md border border-line/[0.12] dark:border-white/[0.08] shadow-md">
                      <div className="flex items-center gap-2 text-xs text-fg font-medium">
                        <MapPin size={14} className="text-ember" />
                        <span>Hyderabad, Telangana, India</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Bio Narrative & Stats */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <FadeIn delay={0.25} y={25}>
              <p className="font-sans text-base sm:text-lg text-fg leading-relaxed mb-6">
                I am a machine learning engineer with a rigorous foundation in Artificial Intelligence and Machine Learning from <strong className="text-fg font-semibold">Osmania University</strong>. Rather than keeping models confined to research notebooks, I specialize in bridging the gap between theoretical algorithms and low-latency, scalable production software.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} y={20}>
              <p className="font-sans text-sm sm:text-base text-warmGrey leading-relaxed mb-8">
                Through remote machine learning internships at <span className="text-fg font-medium">Valentius Kryptix</span> and <span className="text-fg font-medium">SaiKet Systems</span>, I have engineered custom NumPy algorithms from mathematical first principles, constructed end-to-end customer churn classification pipelines, and optimized GPU-accelerated pipelines using <span className="text-ember font-medium">NVIDIA cuDF</span> for up to <span className="text-ember font-semibold">18.5x latency reduction</span>.
              </p>
            </FadeIn>

            {/* Quick Facts Grid */}
            <FadeIn delay={0.35} y={20}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                <div className="p-4 rounded-xl bg-card/90 border border-line/[0.10] dark:border-white/[0.06] flex flex-col gap-1 shadow-sm dark:shadow-none">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-ember">
                    <GraduationCap size={14} />
                    <span>Degree</span>
                  </div>
                  <span className="text-sm font-semibold text-fg">B.E. in AI & ML</span>
                  <span className="text-xs text-warmGrey">CGPA: 8.08 / 10</span>
                </div>

                <div className="p-4 rounded-xl bg-card/90 border border-line/[0.10] dark:border-white/[0.06] flex flex-col gap-1 shadow-sm dark:shadow-none">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-teal">
                    <Briefcase size={14} />
                    <span>Experience</span>
                  </div>
                  <span className="text-sm font-semibold text-fg">ML Intern</span>
                  <span className="text-xs text-warmGrey">Valentius Kryptix & SaiKet</span>
                </div>

                <div className="p-4 rounded-xl bg-card/90 border border-line/[0.10] dark:border-white/[0.06] flex flex-col gap-1 shadow-sm dark:shadow-none">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-purple">
                    <Sparkles size={14} />
                    <span>Specialty</span>
                  </div>
                  <span className="text-sm font-semibold text-fg">GenAI & RAG</span>
                  <span className="text-xs text-warmGrey">FastAPI + ChromaDB</span>
                </div>
              </div>
            </FadeIn>

            {/* Actions */}
            <FadeIn delay={0.4} y={15}>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/Shaikh_Adnan_CV_Achievements.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-fg text-bgBase hover:bg-ember hover:text-[#faf7f2] dark:hover:text-[#121110] font-medium text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-md"
                >
                  <FileText size={16} />
                  <span>View Verified Resume</span>
                </a>

                <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 bg-card hover:bg-fg/[0.05] border border-line/[0.12] dark:border-white/[0.1] hover:border-ember/50 text-fg font-medium text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm dark:shadow-none"
                >
                  <span>Connect With Me</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </FadeIn>
          </div>

        </div>

      </div>
    </section>
  );
};
