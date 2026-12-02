import React, { useEffect, useRef } from 'react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Layers,
  Sparkles,
  Code2,
  Info
} from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [isOpen]);

  const handleCancel = (e: React.SyntheticEvent) => {
    e.preventDefault();
    onClose();
  };

  const isPointerOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    pressedOutsideRef.current = isPointerOutsideDialog(e);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if (pressedOutsideRef.current && isPointerOutsideDialog(e)) {
      onClose();
    }
    pressedOutsideRef.current = false;
  };

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={`modal-title-${project.id}`}
      className="fixed inset-0 m-auto w-[92vw] max-w-4xl max-h-[90dvh] bg-transparent p-0 z-50 backdrop:bg-dark-950/80 backdrop:backdrop-blur-md outline-none"
    >
      <div className="bg-[#101625] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        
        {/* Modal Top Header Bar */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10 bg-[#151B2B]/90 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-3 py-1 rounded-lg bg-purple-600/20 text-purple-300 font-mono text-xs font-bold border border-purple-500/30 shrink-0">
              PROJECT {project.number}
            </span>
            <span className="text-xs text-text-secondary font-mono hidden sm:inline-block truncate">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 shrink-0"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 [scrollbar-gutter:stable]">
          
          {/* Main Title & Category */}
          <div className="space-y-2">
            <h1
              id={`modal-title-${project.id}`}
              className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight"
            >
              {project.title}
            </h1>
            <p className="text-base sm:text-lg font-medium text-gradient-purple-cyan">
              {project.subtitle}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          {project.stats && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.stats.map((stat, sIdx) => (
                <div key={sIdx} className="p-4 rounded-xl bg-dark-850/80 border border-white/5">
                  <div className="text-xs text-text-muted font-mono">{stat.label}</div>
                  <div className="text-sm font-bold text-white mt-1">{stat.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Description */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted flex items-center gap-2">
              <Info className="w-4 h-4 text-purple-400" />
              Project Overview
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" />
              Key Features &amp; Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feat, fIdx) => (
                <div
                  key={fIdx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-dark-850/70 border border-white/5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-200 leading-snug">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Details if present */}
          {project.architectureDetails && (
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                Technical Architecture &amp; Implementation
              </h2>
              <div className="p-4 rounded-2xl bg-dark-950/60 border border-white/5 space-y-2.5">
                {project.architectureDetails.map((detail, aIdx) => (
                  <div key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technology Badges */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted flex items-center gap-2">
              <Code2 className="w-4 h-4 text-sky-400" />
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-xl bg-dark-850 border border-purple-500/20 text-xs font-mono font-medium text-purple-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 sm:px-8 py-4 bg-[#151B2B] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono text-text-muted">
            Bhushan Patil Portfolio
          </div>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-800 hover:bg-dark-700 text-white text-xs font-medium border border-white/10 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-text-secondary" />
                <span>GitHub Repository</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-sky-500 hover:from-purple-500 hover:to-sky-400 text-white text-xs font-semibold shadow-md transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white text-xs font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </dialog>
  );
};
