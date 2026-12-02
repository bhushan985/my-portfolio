import React from 'react';
import {
  Layout,
  Server,
  Database,
  Wrench,
  Code2,
  Check,
  Terminal,
  FileSearch,
  Globe,
  Cpu,
  BarChart3,
  ShieldCheck,
  KeyRound,
  FileText,
  Smartphone
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-purple-400" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-sky-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-indigo-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Code2 className="w-5 h-5 text-purple-400" />;
    }
  };

  const getSkillIcon = (name: string) => {
    switch (name) {
      case 'Python':
      case 'Java':
      case 'JavaScript':
        return <Terminal className="w-4 h-4 text-purple-400" />;
      case 'HTML':
      case 'CSS':
      case 'React.js':
      case 'Tailwind CSS':
      case 'Frontend Development':
        return <Globe className="w-4 h-4 text-sky-400" />;
      case 'Responsive Web Design':
        return <Smartphone className="w-4 h-4 text-sky-400" />;
      case 'Node.js':
      case 'Express.js':
        return <Server className="w-4 h-4 text-indigo-400" />;
      case 'MySQL':
      case 'MongoDB':
      case 'MongoDB Atlas':
        return <Database className="w-4 h-4 text-emerald-400" />;
      case 'Tesseract OCR':
      case 'PaddleOCR':
        return <FileSearch className="w-4 h-4 text-cyan-400" />;
      case 'PyMuPDF':
        return <FileText className="w-4 h-4 text-amber-400" />;
      case 'OpenCV':
        return <Cpu className="w-4 h-4 text-sky-400" />;
      case 'Chart.js':
        return <BarChart3 className="w-4 h-4 text-purple-400" />;
      case 'JWT':
        return <KeyRound className="w-4 h-4 text-amber-400" />;
      case 'bcrypt':
        return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
      default:
        return <Code2 className="w-4 h-4 text-gray-400" />;
    }
  };

  const getCardSpanClasses = (index: number) => {
    // 5 categories: 3 balanced cards on row 1 + 2 balanced wider cards on row 2 (desktop)
    if (index < 3) {
      return 'lg:col-span-2';
    }
    if (index === 4) {
      return 'md:col-span-2 lg:col-span-3';
    }
    return 'lg:col-span-3';
  };

  return (
    <section id="skills" className="py-20 lg:py-28 relative bg-[#101625]/60">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-80 h-80 radial-glow-cyan rounded-full pointer-events-none blur-3xl opacity-30" />
      <div className="absolute bottom-10 left-10 w-80 h-80 radial-glow-purple rounded-full pointer-events-none blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-950/60 border border-sky-500/30 text-sky-300 text-xs font-mono font-medium">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technologies &amp; Tools</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            My Technical <span className="text-gradient-purple-cyan">Skills</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            Programming languages, frontend and backend technologies, databases, and specialized tools used across web, data, and OCR applications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* 5 Categorized Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {skillCategories.map((category, catIdx) => {
            const isToolsCard = category.skills.length > 5;
            return (
              <div
                key={category.title}
                className={`glass-card rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:border-purple-500/40 hover:shadow-glow-card flex flex-col justify-between group ${getCardSpanClasses(catIdx)}`}
              >
                {/* Category Top Banner */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-dark-900 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      {getCategoryIcon(category.iconName)}
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/5 text-text-muted border border-white/5">
                      {category.skills.length} {category.skills.length === 1 ? 'Skill' : 'Skills'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-xs text-text-secondary mb-5 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Skill Items List */}
                  <div className={isToolsCard ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-2.5'}>
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-dark-900/90 border border-white/5 hover:border-purple-500/30 hover:bg-dark-800 transition-all duration-200 group/item min-w-0"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="p-1 rounded-md bg-white/5 shrink-0">
                            {getSkillIcon(skill.name)}
                          </div>
                          <span className="text-sm font-medium text-gray-200 group-hover/item:text-white truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500/40 group-hover/item:bg-purple-400 group-hover/item:shadow-glow-purple transition-all shrink-0 ml-2" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Micro Bar */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-text-muted">
                  <span>Applied in Projects</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <Check className="w-3 h-3" /> Active Stack
                  </span>
                </div>

              </div>
            );
          })}
        </div>

        {/* Skill Philosophy Note */}
        <div className="mt-10 max-w-2xl mx-auto text-center px-4 py-3 rounded-xl bg-dark-850/60 border border-white/5 text-xs text-text-secondary font-mono">
          <span>Focused on practical implementation across software development, database management, data analytics, and OCR automation.</span>
        </div>

      </div>
    </section>
  );
};
