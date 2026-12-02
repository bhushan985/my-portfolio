import React from 'react';
import { 
  Layers, 
  Monitor, 
  Server, 
  Database, 
  FileSearch, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export const Services: React.FC = () => {
  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Layers':
        return <Layers className="w-6 h-6 text-purple-400" />;
      case 'Monitor':
        return <Monitor className="w-6 h-6 text-sky-400" />;
      case 'Server':
        return <Server className="w-6 h-6 text-purple-400" />;
      case 'Database':
        return <Database className="w-6 h-6 text-emerald-400" />;
      case 'FileSearch':
        return <FileSearch className="w-6 h-6 text-amber-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-sky-400" />;
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 relative bg-[#080B14]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 radial-glow-cyan rounded-full pointer-events-none blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-950/60 border border-sky-500/30 text-sky-300 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What I <span className="text-gradient-purple-cyan">Can Do</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            High-impact engineering capabilities tailored to developing scalable web platforms, efficient backend APIs, and intelligent data extraction systems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* 5 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, idx) => {
            const isWide = idx === 0; // Highlight full-stack
            return (
              <div
                key={idx}
                className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group ${
                  isWide ? 'md:col-span-2 lg:col-span-1 border-purple-500/30' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-dark-900 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="text-xs font-mono font-bold text-text-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors mb-2">
                    {service.title}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {service.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-sky-400 group-hover:text-purple-300 transition-colors cursor-pointer"
                  >
                    <span>Discuss Requirements</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-purple-400 transition-colors" />
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

