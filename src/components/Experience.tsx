import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Terminal, Code2 } from 'lucide-react';
import { professionalExperience } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 lg:py-28 relative bg-[#080B14]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 radial-glow-purple rounded-full pointer-events-none blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono font-medium">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Professional <span className="text-gradient-purple-cyan">Experience</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            Hands-on industry experience building practical software solutions, MERN stack web applications, and OCR automation pipelines.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-4 sm:left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-purple-500 via-sky-500 to-transparent opacity-40 hidden sm:block" />

          {professionalExperience.map((exp, idx) => (
            <div key={idx} className="relative sm:pl-20 mb-12 last:mb-0">
              
              {/* Timeline Marker Node */}
              <div className="hidden sm:flex absolute left-8 -translate-x-1/2 top-7 w-6 h-6 rounded-full bg-dark-950 border-2 border-purple-500 items-center justify-center shadow-glow-purple z-10">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              </div>

              {/* Experience Card */}
              <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden transition-all duration-300 hover:border-purple-500/40 hover:shadow-glow-card">
                
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/60 border border-purple-500/30 text-xs font-mono font-semibold text-purple-300 mb-2">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="text-lg font-semibold text-sky-400 mt-0.5 flex items-center gap-1.5">
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-xs font-mono text-text-secondary">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-900 border border-white/5 text-purple-300 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      Duration: {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-dark-900/60 border border-white/5 text-text-muted">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Role Description */}
                <div className="py-6 space-y-4">
                  <p className="text-base text-gray-300 leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                {/* Highlights Grid */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3 flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-purple-400" />
                    Key Focus Areas & Outcomes:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {exp.highlights.map((highlight, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-dark-900/80 border border-white/5 hover:border-purple-500/30 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                        <span className="text-sm font-medium text-gray-200">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Applied Technologies */}
                <div className="pt-5 border-t border-white/5 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-text-muted mr-1">Stack Applied:</span>
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
