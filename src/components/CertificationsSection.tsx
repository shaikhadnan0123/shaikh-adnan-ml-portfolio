import React from 'react';
import { FadeIn } from './FadeIn';
import { Medal } from 'lucide-react';

type AccentToken = 'ember' | 'teal' | 'purple' | 'fg';

const accentVarMap: Record<AccentToken, string> = {
  ember: '--color-ember',
  teal: '--color-teal',
  purple: '--color-purple',
  fg: '--color-fg',
};

interface Certification {
  name: string;
  issuer: string;
  accent: AccentToken;
  badge: string;
  description: string;
}

const certificationsData: Certification[] = [
  {
    name: 'Oracle Cloud Infrastructure (OCI) Foundations Associate',
    issuer: 'Oracle',
    accent: 'ember',
    badge: 'CLOUD ARCHITECTURE',
    description: 'Core cloud tenancy concepts, OCI compute architectures, virtual cloud networks (VCN), IAM security, and database solutions.',
  },
  {
    name: 'Data Analyst Associate',
    issuer: 'DataCamp',
    accent: 'teal',
    badge: 'DATA WRANGLING',
    description: 'Certified analytical capability in data manipulation, exploratory data analysis (EDA), statistical modeling, and dashboarding with Python & SQL.',
  },
  {
    name: 'IBM Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    accent: 'purple',
    badge: 'AI FOUNDATIONS',
    description: 'Core concepts of machine learning algorithms, deep neural network layers, NLP, computer vision, and AI ethics validated by IBM.',
  },
  {
    name: 'Databricks Accredited Generative AI Fundamentals',
    issuer: 'Databricks',
    accent: 'ember',
    badge: 'GENERATIVE AI',
    description: 'Foundations of large language models (LLMs), prompt engineering, retrieval-augmented generation (RAG), and enterprise vector index patterns.',
  },
  {
    name: 'Machine Learning Internship (Certified)',
    issuer: 'The SmartBridge',
    accent: 'teal',
    badge: 'PRODUCTION ML',
    description: 'Professional training on high-dimensional datasets, building reproducible ML pipelines, stratified cross-validation, and production inference.',
  },
  {
    name: 'Google Cloud Gen AI Academy APAC (Cohort 2)',
    issuer: 'Google Cloud & Hack2skill (2026)',
    accent: 'fg',
    badge: 'HACKATHON FINALIST',
    description: 'Completed cohort building production GenAI solutions. Built internAI platform with Google Gemini & cuDF. Participant in React Buildathon & Hack The League.',
  },
];

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative w-full bg-bgBase abhishek-grid py-24 sm:py-32 px-5 sm:px-8 lg:px-12 select-none overflow-hidden border-t border-line/[0.10] dark:border-white/[0.06] transition-colors duration-300"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-[30%] right-[-5%] w-[400px] h-[400px] rounded-full bg-ember/[0.07] dark:bg-ember/[0.08] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <FadeIn delay={0.1} y={20}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-ember">
                  06 // Credentials & Honors
                </span>
                <div className="h-px w-12 bg-ember/30" />
              </div>
            </FadeIn>

            <FadeIn delay={0.15} y={20}>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] text-fg">
                <span>Verified</span> <span className="text-warmGrey">// Certifications</span>
              </h2>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} y={15}>
            <p className="font-mono text-xs text-warmGrey uppercase tracking-wider">
              [ Industry-Standard Technical Endorsements ]
            </p>
          </FadeIn>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, index) => {
            const cssVar = accentVarMap[cert.accent];
            return (
              <FadeIn key={cert.name} delay={index * 0.08} y={25} className="w-full">
                <div className="h-full rounded-[24px] overflow-hidden border border-line/[0.11] dark:border-white/[0.08] hover:border-ember/40 bg-card/90 backdrop-blur-md p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_6px_30px_rgba(27,22,18,0.04)] dark:shadow-none hover:shadow-[0_15px_40px_rgb(var(--color-ember)/0.08)] group text-left">
                  
                  <div>
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <span
                        className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border"
                        style={{
                          color: `rgb(var(${cssVar}))`,
                          backgroundColor: `rgb(var(${cssVar}) / 0.10)`,
                          borderColor: `rgb(var(${cssVar}) / 0.25)`,
                        }}
                      >
                        {cert.badge}
                      </span>
                      <span className="font-sans text-xs text-warmGrey font-medium text-right">
                        {cert.issuer}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-base sm:text-lg text-fg mb-3 group-hover:text-ember transition-colors">
                      {cert.name}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-warmGrey leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-line/[0.08] dark:border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-warmGrey">
                    <span>AUTHENTICATED</span>
                    <Medal size={14} style={{ color: `rgb(var(${cssVar}))` }} />
                  </div>

                </div>
              </FadeIn>
            );
          })}
        </div>

      </div>
    </section>
  );
};
