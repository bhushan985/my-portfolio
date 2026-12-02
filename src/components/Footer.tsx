import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const handleLinkClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#080B14] border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[32rem] h-32 radial-glow-purple rounded-full pointer-events-none blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/5">
          
          {/* Brand & Tagline */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-sky-400 p-[1px]">
                <div className="w-full h-full bg-[#080B14] rounded-lg flex items-center justify-center font-mono font-bold text-xs text-white">
                  BP
                </div>
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {personalInfo.fullName}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-text-secondary flex items-center justify-center md:justify-start gap-1.5 font-mono">
              <span>{personalInfo.roleTitle} • {personalInfo.location}</span>
            </p>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-text-secondary"
          >
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {personalInfo.socialLinks.github && (
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-xl bg-dark-850 border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-purple-500/50 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 rounded-xl bg-dark-850 border border-white/10 flex items-center justify-center text-text-secondary hover:text-sky-400 hover:border-sky-500/50 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send Email"
              className="w-9 h-9 rounded-xl bg-dark-850 border border-white/10 flex items-center justify-center text-text-secondary hover:text-purple-400 hover:border-purple-500/50 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom Copyright & Built With */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-text-muted text-center sm:text-left">
          <div>
            © 2026 {personalInfo.fullName}. All Rights Reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Built with React, TypeScript &amp; Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
