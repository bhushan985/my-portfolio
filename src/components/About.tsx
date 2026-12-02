import React from 'react';
import { GraduationCap, Code2, Rocket, CheckCircle2, User, Sparkles, Languages } from 'lucide-react';
import { aboutCards, personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  const getCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-purple-400" />;
      case 'Code2':
        return <Code2 className="w-6 h-6 text-sky-400" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-purple-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-sky-400" />;
    }
  };

  const keyPoints = [
    "MCA (Data Science) at D. Y. Patil University, Navi Mumbai (2025–2027)",
    "B.Sc. in Computer Science, Model College, Mumbai (2022–2025)",
    "Full-stack web development with React.js, Node.js & Express.js",
    "Python OCR & computer vision workflows (Tesseract, PaddleOCR, OpenCV)",
    "Database management with MySQL, MongoDB & MongoDB Atlas",
    "Data analytics & NPTEL Big Data Computing certified (IIT Kanpur)"
  ];

  return (
    <section id="about" className="py-20 lg:py-28 relative bg-[#080B14]">
      {/* Subtle backdrop lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 radial-glow-purple rounded-full pointer-events-none blur-3xl opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono font-medium">
            <User className="w-3.5 h-3.5" />
            <span>Get to Know Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient-purple-cyan">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-sky-400 mx-auto rounded-full" />
        </div>

        {/* Top 3 Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {aboutCards.map((card, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  card.accent === 'purple'
                    ? 'bg-purple-950/70 border border-purple-500/30 shadow-glow-purple'
                    : 'bg-sky-950/70 border border-sky-500/30 shadow-glow-cyan'
                }`}>
                  {getCardIcon(card.icon)}
                </div>
                <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-white/5 text-text-muted border border-white/5">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                {card.title}
              </h3>
              <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400 mt-1 mb-2">
                {card.subtitle}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Narrative & Highlights Section */}
        <div className="glass-card rounded-3xl p-8 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Main Narrative Text */}
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-2xl font-bold text-white">
                Software Developer Focused on Data Science &amp; Practical Applications
              </h3>
              
              <div className="space-y-4 text-text-secondary text-base leading-relaxed">
                {personalInfo.aboutParagraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {/* Languages Row */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted uppercase tracking-wider">
                  <Languages className="w-3.5 h-3.5 text-sky-400" />
                  Languages:
                </span>
                {personalInfo.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-lg bg-dark-900 border border-white/10 text-xs font-mono text-gray-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Feature Matrix */}
            <div className="lg:col-span-5 bg-dark-900/80 rounded-2xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-bold text-white tracking-wide">
                  Core Highlights &amp; Background
                </span>
              </div>

              <div className="space-y-3">
                {keyPoints.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span className="text-sm text-gray-300 font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted font-mono">
                <span>Location: {personalInfo.location}</span>
                <span className="text-purple-400">{personalInfo.status}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
