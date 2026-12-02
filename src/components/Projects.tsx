import React, { useState } from 'react';
import {
  ExternalLink,
  Layers,
  CheckCircle2,
  Eye,
  Activity,
  FileText,
  Heart,
  ScanFace,
  ShieldCheck,
  Calculator
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import type { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpenDetails = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const getBadgeClasses = (id: string) => {
    switch (id) {
      case 'nutriregion':
        return {
          badge: 'bg-purple-600/20 border-purple-400/30 text-purple-300',
          titleHover: 'group-hover:text-purple-300',
          subtitle: 'from-purple-400 to-sky-400',
          check: 'text-purple-400',
          button: 'bg-purple-600 hover:bg-purple-500 shadow-glow-purple',
        };
      case 'leaderskey-ocr':
        return {
          badge: 'bg-sky-600/20 border-sky-400/30 text-sky-300',
          titleHover: 'group-hover:text-sky-300',
          subtitle: 'from-sky-400 to-purple-400',
          check: 'text-sky-400',
          button: 'bg-sky-600 hover:bg-sky-500 shadow-glow-cyan',
        };
      case 'smart-attendance':
        return {
          badge: 'bg-emerald-600/20 border-emerald-400/30 text-emerald-300',
          titleHover: 'group-hover:text-emerald-300',
          subtitle: 'from-emerald-400 to-sky-400',
          check: 'text-emerald-400',
          button: 'bg-emerald-600 hover:bg-emerald-500',
        };
      default:
        return {
          badge: 'bg-pink-600/20 border-pink-400/30 text-pink-300',
          titleHover: 'group-hover:text-pink-300',
          subtitle: 'from-pink-400 to-purple-400',
          check: 'text-pink-400',
          button: 'bg-pink-600 hover:bg-pink-500',
        };
    }
  };

  const renderProjectPreview = (project: Project) => {
    switch (project.id) {
      case 'nutriregion':
        return (
          <div className="rounded-xl bg-[#0A0E18] border border-white/10 p-4 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-text-muted pb-2 border-b border-white/5">
              <span className="flex items-center gap-1.5 text-purple-400 font-semibold">
                <Calculator className="w-3.5 h-3.5" /> nutriregion.mern
              </span>
              <span className="text-emerald-400">Regional Indian Diet</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-dark-900 border border-white/5">
                <div className="text-[10px] text-text-muted uppercase">Metrics</div>
                <div className="text-xs font-bold text-sky-400 mt-0.5">BMI • BMR</div>
              </div>
              <div className="p-2 rounded-lg bg-dark-900 border border-white/5">
                <div className="text-[10px] text-text-muted uppercase">Energy</div>
                <div className="text-xs font-bold text-purple-400 mt-0.5">TDEE Engine</div>
              </div>
              <div className="p-2 rounded-lg bg-dark-900 border border-white/5">
                <div className="text-[10px] text-text-muted uppercase">Macros</div>
                <div className="text-xs font-bold text-emerald-400 mt-0.5">P / C / F</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span className="flex items-center gap-1 text-gray-300">
                <Activity className="w-3 h-3 text-purple-400" /> Workout &amp; Notifications
              </span>
              <span>DB: MongoDB Atlas</span>
            </div>
          </div>
        );

      case 'leaderskey-ocr':
        return (
          <div className="rounded-xl bg-[#0A0E18] border border-white/10 p-4 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-text-muted pb-2 border-b border-white/5">
              <span className="flex items-center gap-1.5 text-sky-400 font-semibold">
                <FileText className="w-3.5 h-3.5" /> electoral_roll_ocr.py
              </span>
              <span className="text-emerald-400">Marathi PDF Pipeline</span>
            </div>
            <div className="p-3 rounded-lg bg-dark-900 border border-sky-500/20 space-y-1 text-[11px] text-gray-300">
              <div className="text-sky-300 font-semibold">[VOTER-CARD EXTRACTION]</div>
              <div>Engines: Tesseract OCR + PaddleOCR</div>
              <div>Parser: PyMuPDF + OpenCV Page Range</div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span>Preview &amp; Progress UI</span>
              <span>Export: Excel / CSV / JSON</span>
            </div>
          </div>
        );

      case 'smart-attendance':
        return (
          <div className="rounded-xl bg-[#0A0E18] border border-white/10 p-4 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-text-muted pb-2 border-b border-white/5">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <ScanFace className="w-3.5 h-3.5" /> smart_attendance.app
              </span>
              <span className="flex items-center gap-1 text-sky-400 text-[10px]">
                <ShieldCheck className="w-3.5 h-3.5" /> JWT + bcrypt
              </span>
            </div>
            <div className="p-3 rounded-lg bg-dark-900 border border-emerald-500/20 space-y-1.5 text-[11px] text-gray-300">
              <div className="flex items-center justify-between">
                <span className="text-emerald-300 font-semibold">Face Recognition Tracking</span>
                <span className="text-sky-300">Chart.js</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 rounded bg-white/5">Admin</span>
                <span className="px-2 py-0.5 rounded bg-white/5">Teacher</span>
                <span className="px-2 py-0.5 rounded bg-white/5">Student</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span>Analytics &amp; Reports</span>
              <span>DB: MySQL</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="rounded-xl bg-[#0A0E18] border border-white/10 p-4 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-text-muted pb-2 border-b border-white/5">
              <span className="flex items-center gap-1.5 text-pink-400 font-semibold">
                <Heart className="w-3.5 h-3.5" /> shubhmangal.web
              </span>
              <span className="text-purple-300 text-[10px]">Cross-Community Search</span>
            </div>
            <div className="p-3 rounded-lg bg-dark-900 border border-pink-500/20 space-y-1.5 text-[11px] text-gray-300">
              <div className="text-pink-300 font-semibold">Profile &amp; Matchmaking Flow</div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 rounded bg-white/5">Registration</span>
                <span className="px-2 py-0.5 rounded bg-white/5">Partner Search</span>
                <span className="px-2 py-0.5 rounded bg-white/5">Profiles</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span>Simple Web Navigation</span>
              <span>DB: MongoDB</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-20 lg:py-28 relative bg-[#080B14]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 radial-glow-purple rounded-full pointer-events-none blur-3xl opacity-30" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 radial-glow-cyan rounded-full pointer-events-none blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono font-medium">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Selected <span className="text-gradient-purple-cyan">Works</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            Practical applications built across full-stack MERN development, Python OCR document extraction, AI-based attendance tracking, and database-driven web platforms.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* 4 Consistent Project Cards in Responsive 2x2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project) => {
            const theme = getBadgeClasses(project.id);
            return (
              <article
                key={project.id}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="space-y-5">
                  
                  {/* Category & Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-3 py-1 rounded-lg border font-mono text-xs font-bold ${theme.badge}`}>
                      PROJECT {project.number}
                    </span>
                    <span className="text-xs text-text-muted font-mono">
                      {project.category}
                    </span>
                  </div>

                  <div>
                    <h3 className={`text-2xl sm:text-3xl font-bold text-white transition-colors ${theme.titleHover}`}>
                      {project.title}
                    </h3>
                    <p className={`text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r mt-1 ${theme.subtitle}`}>
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Project Specific Preview Mockup */}
                  {renderProjectPreview(project)}

                  {/* Key Features */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted">
                      Key Features:
                    </h4>
                    <ul className="space-y-1.5">
                      {project.keyFeatures.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-300">
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${theme.check}`} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-dark-900 border border-white/10 text-xs font-mono text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Footer Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleOpenDetails(project)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-xs font-semibold shadow-md transition-colors cursor-pointer ${theme.button}`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-850 hover:bg-dark-800 border border-white/10 text-white text-xs font-medium transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5 text-text-secondary" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-850 hover:bg-dark-800 border border-sky-500/30 text-sky-300 text-xs font-medium hover:border-sky-400 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

              </article>
            );
          })}
        </div>

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={handleCloseModal}
      />
    </section>
  );
};
