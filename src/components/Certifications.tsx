import React from 'react';
import { Award, Calendar, Clock, CheckCircle2, ExternalLink, BadgeCheck, BookOpen } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 lg:py-28 relative bg-[#080B14]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-80 h-80 radial-glow-cyan rounded-full pointer-events-none blur-3xl opacity-25" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-950/60 border border-sky-500/30 text-sky-300 text-xs font-mono font-medium">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Courses &amp; <span className="text-gradient-purple-cyan">Certifications</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            Academic and technical certifications strengthening foundations in distributed computing, data analytics, and software development.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* Certification Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/10">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-sky-950/60 border border-sky-500/30 text-xs font-mono font-semibold text-sky-300">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>{cert.provider}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-sky-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400">
                    {cert.institution}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-xs font-mono text-text-secondary shrink-0">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-900 border border-white/5 text-purple-300 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" />
                    {cert.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-dark-900/60 border border-white/5 text-sky-300">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    Course Duration: {cert.courseDuration}
                  </span>
                </div>
              </div>

              {/* Key Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6">
                <div className="p-4 rounded-2xl bg-dark-900/80 border border-white/5">
                  <div className="text-[11px] font-mono text-text-muted uppercase">Course Duration</div>
                  <div className="text-lg font-bold text-white mt-1">{cert.courseDuration}</div>
                </div>
                <div className="p-4 rounded-2xl bg-dark-900/80 border border-white/5">
                  <div className="text-[11px] font-mono text-text-muted uppercase">Consolidated Score</div>
                  <div className="text-lg font-bold text-sky-400 mt-1">{cert.consolidatedScore}</div>
                </div>
                <div className="p-4 rounded-2xl bg-dark-900/80 border border-white/5">
                  <div className="text-[11px] font-mono text-text-muted uppercase">Credits Recommended</div>
                  <div className="text-lg font-bold text-purple-400 mt-1">{cert.creditsRecommended} Credits</div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2.5">
                {cert.highlights.map((item, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Footer & Conditional Certificate Preview Link */}
              <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-mono text-text-muted">
                  <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                  <span>NPTEL • IIT Kanpur</span>
                </div>

                {cert.certificateUrl && (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

