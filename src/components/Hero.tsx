import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  FileDown,
  Mail,
  Sparkles,
  Code2,
  Terminal,
  Database,
  MapPin
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for roles
  useEffect(() => {
    const currentRole = personalInfo.animatedRoles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        pauseTimer = setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.animatedRoles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => {
      clearTimeout(timer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [displayText, isDeleting, roleIndex]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-dvh pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden">
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 radial-glow-purple rounded-full pointer-events-none blur-3xl opacity-60" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/3 w-[30rem] h-[30rem] radial-glow-cyan rounded-full pointer-events-none blur-3xl opacity-50" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Introduction & Call to Action */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-dark-850/90 border border-purple-500/20 shadow-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-medium text-purple-300 tracking-wide uppercase">
                HELLO, I'M
              </span>
              <span className="text-text-muted text-xs">•</span>
              <span className="text-xs text-text-secondary font-mono">
                {personalInfo.roleTitle} • MCA (Data Science)
              </span>
            </div>

            {/* Name Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
                <span className="block">{personalInfo.fullName}</span>
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gradient-purple-cyan">
                {personalInfo.roleTitle} — {personalInfo.tagline}
              </p>
            </div>

            {/* Dynamic Animated Role Badge */}
            <div className="flex flex-wrap items-center gap-2.5 min-h-10 font-mono text-base sm:text-lg">
              <span className="text-text-secondary">Focusing on</span>
              <div className="inline-flex items-center px-3 py-1 rounded-lg bg-dark-850 border border-sky-500/30 text-sky-400 shadow-glow-cyan font-semibold">
                <span>{displayText}</span>
                <span className="ml-1 w-2 h-5 bg-sky-400 animate-pulse inline-block" />
              </div>
            </div>

            {/* Bio Description */}
            <p className="text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
              {personalInfo.heroDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-purple-900/40 hover:shadow-glow-purple transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-dark-850 hover:bg-dark-800 text-white font-medium text-sm border border-purple-500/30 hover:border-purple-400 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-sm"
              >
                <FileDown className="w-4 h-4 text-purple-400" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent hover:bg-white/5 text-text-secondary hover:text-white font-medium text-sm border border-white/10 hover:border-white/20 transition-all duration-200 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Links & Location Indicator */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/5">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                  Connect With Me:
                </span>
                <div className="flex items-center gap-3">
                  {personalInfo.socialLinks.github && (
                    <a
                      href={personalInfo.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="w-10 h-10 rounded-xl bg-dark-850 border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-purple-500/50 hover:shadow-glow-purple transition-all duration-200"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={personalInfo.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="w-10 h-10 rounded-xl bg-dark-850 border border-white/10 flex items-center justify-center text-text-secondary hover:text-sky-400 hover:border-sky-500/50 hover:shadow-glow-cyan transition-all duration-200"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    aria-label="Send Email"
                    className="w-10 h-10 rounded-xl bg-dark-850 border border-white/10 flex items-center justify-center text-text-secondary hover:text-purple-400 hover:border-purple-500/50 hover:shadow-glow-purple transition-all duration-200"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-text-secondary">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Developer Profile Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-[21rem] sm:max-w-[24rem] md:max-w-[26rem]">
              
              {/* Outer Glowing Gradient Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-sky-400 p-[2px] shadow-glow-purple animate-pulse-slow">
                <div className="w-full h-full bg-[#101625] rounded-3xl" />
              </div>

              {/* Main Card Container */}
              <div className="relative w-full rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-hidden bg-gradient-to-b from-[#151B2B] to-[#0A0E1A] border border-white/10 backdrop-blur-2xl">
                
                {/* Circuit / Ambient Grid Effect */}
                <div className="absolute inset-0 bg-grid-pattern opacity-20" />
                <div className="absolute top-0 right-0 w-36 h-36 bg-purple-500/10 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-36 h-36 bg-sky-500/10 rounded-full blur-2xl" />

                {/* Top Badge: System Status */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-950/80 border border-white/10 text-xs font-mono text-purple-300">
                    <Terminal className="w-3.5 h-3.5 text-purple-400" />
                    <span>dev: bhushan.patil</span>
                  </div>
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                </div>

                {/* Center Profile Visual: Photo & Developer Crest */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto py-1">
                  <div className="relative group mx-auto">
                    {/* Glowing Avatar Shield */}
                    <div className="w-52 h-52 sm:w-60 sm:h-60 md:w-64 md:h-64 lg:w-60 lg:h-60 xl:w-64 xl:h-64 rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-sky-500 p-[2px] shadow-glow-purple">
                      <div className="w-full h-full bg-[#0E1424] rounded-2xl relative overflow-hidden">
                        <img
                          src={personalInfo.profileImage}
                          alt={personalInfo.fullName}
                          width={1024}
                          height={1024}
                          fetchPriority="high"
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    {/* Corner Tag */}
                    <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-md bg-purple-600 text-[10px] font-bold text-white shadow-md uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Data Science</span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white tracking-tight">
                    {personalInfo.fullName}
                  </h3>
                  <p className="text-xs text-text-secondary font-mono mt-0.5">
                    MCA (Data Science) • D. Y. Patil University
                  </p>
                </div>

                {/* Bottom Micro Metrics */}
                <div className="relative z-10 grid grid-cols-2 gap-2 pt-3 border-t border-white/10 text-center">
                  <div className="p-2 rounded-xl bg-dark-950/60 border border-white/5">
                    <div className="text-xs text-text-muted">Primary Stack</div>
                    <div className="text-xs font-bold text-purple-300 font-mono">MERN &amp; Python</div>
                  </div>
                  <div className="p-2 rounded-xl bg-dark-950/60 border border-white/5">
                    <div className="text-xs text-text-muted">Specialization</div>
                    <div className="text-xs font-bold text-sky-300 font-mono">Data Science</div>
                  </div>
                </div>

              </div>

              {/* 5 Floating Tech Badges (React, Node.js, Python, MongoDB, JavaScript) */}
              <div className="absolute -top-4 -left-2 sm:-left-6 z-20 animate-float-slow">
                <div className="px-3 py-1.5 rounded-xl bg-dark-900/95 border border-sky-500/40 shadow-glow-cyan backdrop-blur-md flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-sky-300">React.js</span>
                </div>
              </div>

              <div className="absolute -top-3 -right-2 sm:-right-5 z-20 animate-float-medium">
                <div className="px-3 py-1.5 rounded-xl bg-dark-900/95 border border-emerald-500/40 shadow-lg shadow-emerald-950/40 backdrop-blur-md flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs font-mono font-semibold text-emerald-300">Node.js</span>
                </div>
              </div>

              <div className="absolute top-1/2 -right-2 sm:-right-8 z-20 animate-float-slow">
                <div className="px-3 py-1.5 rounded-xl bg-dark-900/95 border border-amber-500/40 shadow-lg shadow-amber-950/30 backdrop-blur-md flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="text-xs font-mono font-semibold text-amber-300">Python</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-2 sm:-left-4 z-20 animate-float-medium">
                <div className="px-3 py-1.5 rounded-xl bg-dark-900/95 border border-green-500/40 shadow-lg shadow-green-950/30 backdrop-blur-md flex items-center gap-2">
                  <Database className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-xs font-mono font-semibold text-green-300">MongoDB</span>
                </div>
              </div>

              <div className="absolute -bottom-5 right-2 sm:right-6 z-20 animate-float-slow">
                <div className="px-3 py-1.5 rounded-xl bg-dark-900/95 border border-purple-500/40 shadow-glow-purple backdrop-blur-md flex items-center gap-2">
                  <Code2 className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-xs font-mono font-semibold text-purple-300">JavaScript</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
