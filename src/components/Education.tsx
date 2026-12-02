import React from 'react';
import { GraduationCap, Award, Calendar, School, CheckCircle2 } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 lg:py-28 relative bg-[#101625]/60">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-80 h-80 radial-glow-purple rounded-full pointer-events-none blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono font-medium">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            My <span className="text-gradient-purple-cyan">Education</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            Formal foundations in Computer Science and Advanced Computer Applications shaping algorithmic thinking and modern engineering skills.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((edu, idx) => {
            const isMCA = idx === 0;
            return (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group"
              >
                <div>
                  {/* Top Badge & Institution */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isMCA 
                        ? 'bg-purple-950/80 border border-purple-500/30 text-purple-400 shadow-glow-purple'
                        : 'bg-sky-950/80 border border-sky-500/30 text-sky-400 shadow-glow-cyan'
                    }`}>
                      {isMCA ? <School className="w-6 h-6" /> : <GraduationCap className="w-6 h-6" />}
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border ${
                      isMCA
                        ? 'bg-purple-600/20 text-purple-300 border-purple-500/30'
                        : 'bg-emerald-600/20 text-emerald-300 border-emerald-500/30'
                    }`}>
                      {edu.status}
                    </span>
                  </div>

                  {/* Degree Name */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-purple-300 transition-colors">
                    {edu.degree}
                  </h3>

                  {/* Field of Study */}
                  <div className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400 mt-1">
                    {edu.field}
                  </div>

                  {/* University & Period */}
                  <div className="flex flex-wrap items-center gap-3 my-4 text-xs font-mono text-text-secondary pb-4 border-b border-white/10">
                    <span className="flex items-center gap-1.5 text-gray-300 font-semibold">
                      <Award className="w-3.5 h-3.5 text-purple-400" />
                      {edu.institution}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-400" />
                      {edu.period}
                    </span>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2.5">
                    {edu.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isMCA ? 'text-purple-400' : 'text-sky-400'
                        }`} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Footer Micro Tag */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-text-muted">
                  <span>{isMCA ? 'Postgraduate Degree' : 'Undergraduate Degree'}</span>
                  <span className="text-gray-400 font-medium">{isMCA ? 'Data Science' : 'Computer Science'}</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
