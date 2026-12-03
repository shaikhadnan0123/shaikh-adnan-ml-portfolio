import React from 'react';
import { FadeIn } from './FadeIn';
import { Brain, Sparkles, Server, Database } from 'lucide-react';

type AccentToken = 'ember' | 'teal' | 'purple';

const accentVarMap: Record<AccentToken, string> = {
  ember: '--color-ember',
  teal: '--color-teal',
  purple: '--color-purple',
};

interface SkillItem {
  name: string;
  rating: number; // 1 to 5
}

interface SkillCategory {
  title: string;
  monoLabel: string;
  description: string;
  icon: React.ReactNode;
  accent: AccentToken;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Machine Learning & Deep Learning',
    monoLabel: 'MODEL ARCHITECTURES // EVALUATION',
    description: 'Mathematical algorithmic foundations, gradient descent, feature tuning, and neural network training.',
    icon: <Brain size={22} />,
    accent: 'ember',
    skills: [
      { name: 'PyTorch & Neural Networks', rating: 5 },
      { name: 'Scikit-learn & Tabular Pipelines', rating: 5 },
      { name: 'Feature Engineering & Outliers', rating: 5 },
      { name: 'TensorFlow & Keras', rating: 4 },
      { name: 'Model Evaluation (R², ROC-AUC, F1)', rating: 5 },
      { name: 'MLOps & Inference Optimization', rating: 4 },
    ],
  },
  {
    title: 'GenAI, LLMs & Vector Search',
    monoLabel: 'RAG // SEMANTIC EMBEDDINGS',
    description: 'Contextual groundings, vector databases, prompt engineering, and multimodal LLM APIs.',
    icon: <Sparkles size={22} />,
    accent: 'teal',
    skills: [
      { name: 'Gemini API & LLM Reasoning', rating: 5 },
      { name: 'RAG Architecture & Chunking', rating: 5 },
      { name: 'ChromaDB Vector Retrieval', rating: 5 },
      { name: 'Prompt Engineering & Few-Shot', rating: 5 },
      { name: 'Computer Vision & OpenCV', rating: 4 },
      { name: 'NLP & Text Classification', rating: 4 },
    ],
  },
  {
    title: 'Backend Infrastructure & APIs',
    monoLabel: 'MICROSERVICES // AUTHENTICATION',
    description: 'High-concurrency microservices, JWT authentication, containerization, and REST interfaces.',
    icon: <Server size={22} />,
    accent: 'purple',
    skills: [
      { name: 'FastAPI REST Microservices', rating: 5 },
      { name: 'Flask API Development', rating: 5 },
      { name: 'JWT & Argon2id Security', rating: 5 },
      { name: 'Docker Containerization', rating: 4 },
      { name: 'Express.js & Node APIs', rating: 4 },
      { name: 'SQLAlchemy & ORM Architecture', rating: 4 },
    ],
  },
  {
    title: 'Data Acceleration & Cloud Systems',
    monoLabel: 'GPU PIPELINES // CLUSTER INFRA',
    description: 'Hardware-accelerated analytics, serverless relational databases, and enterprise data warehouses.',
    icon: <Database size={22} />,
    accent: 'ember',
    skills: [
      { name: 'NVIDIA cuDF (GPU Acceleration)', rating: 5 },
      { name: 'Pandas & NumPy Vectorization', rating: 5 },
      { name: 'Google Cloud (BigQuery, Cloud Run)', rating: 4 },
      { name: 'Oracle Cloud Infrastructure (OCI)', rating: 4 },
      { name: 'Neon Serverless PostgreSQL', rating: 5 },
      { name: 'Git, GitHub Actions & Linux CLI', rating: 5 },
    ],
  },
];

// Helper component for the 5-bar ratings
const RatingBars: React.FC<{ rating: number; accent: AccentToken }> = ({ rating, accent }) => {
  const cssVar = accentVarMap[accent];
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((bar) => {
        const isFilled = bar <= rating;
        return (
          <span
            key={bar}
            className="w-3.5 h-1.5 rounded-sm transition-all duration-300"
            style={{
              backgroundColor: isFilled
                ? `rgb(var(${cssVar}))`
                : 'rgb(var(--color-border) / 0.11)',
              boxShadow: isFilled ? `0 0 8px rgb(var(${cssVar}) / 0.25)` : 'none',
            }}
          />
        );
      })}
    </div>
  );
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative w-full bg-bgBase abhishek-grid py-24 sm:py-32 px-5 sm:px-8 lg:px-12 select-none overflow-hidden border-t border-line/[0.10] dark:border-white/[0.06] transition-colors duration-300"
    >
      {/* Background Glows */}
      <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] rounded-full bg-purple/[0.05] dark:bg-purple/[0.07] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-5%] w-[450px] h-[450px] rounded-full bg-ember/[0.07] dark:bg-ember/[0.08] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <FadeIn delay={0.1} y={20}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-ember">
                  04 // Technical Arsenal
                </span>
                <div className="h-px w-12 bg-ember/30" />
              </div>
            </FadeIn>

            <FadeIn delay={0.15} y={20}>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] text-fg">
                <span>Core Capabilities</span> <span className="text-warmGrey">// & 5-Bar Tooling</span>
              </h2>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} y={15}>
            <div className="flex items-center gap-4 font-mono text-xs text-warmGrey">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-ember" /> ML/Data
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal" /> GenAI
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple" /> Backend
              </span>
            </div>
          </FadeIn>
        </div>

        {/* 2-Column Skills Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const cssVar = accentVarMap[category.accent];
            return (
              <FadeIn key={category.title} delay={index * 0.1} y={30} className="w-full">
                <div className="h-full rounded-[28px] overflow-hidden border border-line/[0.11] dark:border-white/[0.08] hover:border-ember/40 bg-card/90 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 shadow-[0_6px_30px_rgba(27,22,18,0.04)] dark:shadow-none hover:shadow-[0_20px_50px_rgb(var(--color-ember)/0.07)] group">
                  
                  <div>
                    {/* Card Header: Icon & Mono Label */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center border border-line/[0.10] dark:border-white/10"
                        style={{
                          backgroundColor: `rgb(var(${cssVar}) / 0.12)`,
                          color: `rgb(var(${cssVar}))`,
                        }}
                      >
                        {category.icon}
                      </div>

                      <span className="font-mono text-[10px] uppercase tracking-wider text-warmGrey px-2.5 py-1 rounded bg-inset dark:bg-bgBase border border-line/[0.10] dark:border-white/[0.06]">
                        {category.monoLabel}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display font-semibold text-xl text-fg mb-2 tracking-tight group-hover:text-ember transition-colors">
                      {category.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-warmGrey leading-relaxed mb-6">
                      {category.description}
                    </p>

                    {/* Skill Items List with 5-Bar Ratings */}
                    <div className="flex flex-col gap-3.5">
                      {category.skills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-inset/70 dark:bg-white/[0.02] border border-line/[0.08] dark:border-white/[0.03] hover:border-line/[0.16] dark:hover:border-white/[0.08] transition-colors"
                        >
                          <span className="font-sans text-xs sm:text-sm text-fg/90 font-medium">
                            {skill.name}
                          </span>
                          <RatingBars rating={skill.rating} accent={category.accent} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Status Line */}
                  <div className="mt-8 pt-4 border-t border-line/[0.08] dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-warmGrey">
                    <span>VERIFIED PROFICIENCY</span>
                    <span style={{ color: `rgb(var(${cssVar}))` }}>TIER 1 PRODUCTION</span>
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
