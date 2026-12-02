import React, { useRef, useEffect } from 'react';
import {
  X,
  Printer,
  FileDown,
  GraduationCap,
  Briefcase,
  Code2,
  Mail,
  Phone,
  MapPin,
  Award,
  Layers,
  BadgeCheck,
  Languages
} from 'lucide-react';
import {
  personalInfo,
  professionalExperience,
  educationData,
  certificationsData,
  projectsData,
  skillCategories
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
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

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadMarkdown = () => {
    const educationMd = educationData
      .map(
        (edu) =>
          `- **${edu.degree}** (${edu.field}) — ${edu.institution} (${edu.period}) [${edu.status}]`
      )
      .join('\n');

    const skillsMd = skillCategories
      .map((cat) => `- **${cat.title}:** ${cat.skills.map((s) => s.name).join(', ')}`)
      .join('\n');

    const projectsMd = projectsData
      .map(
        (proj) =>
          `### ${proj.number}. ${proj.title} — ${proj.subtitle}\n- **Technologies:** ${proj.technologies.join(', ')}\n- **Description:** ${proj.description}\n- **Key Features:** ${proj.keyFeatures.join(' ')}`
      )
      .join('\n\n');

    const certificationsMd = certificationsData
      .map(
        (cert) =>
          `- **${cert.title} (${cert.provider})** — ${cert.institution} | ${cert.period} | Duration: ${cert.courseDuration} | Consolidated Score: ${cert.consolidatedScore} | Credits Recommended: ${cert.creditsRecommended}`
      )
      .join('\n');

    const mdContent = `# ${personalInfo.fullName}
**${personalInfo.roleTitle}**
Email: ${personalInfo.email} | Phone: ${personalInfo.phoneDisplay} | Location: ${personalInfo.location}
LinkedIn: ${personalInfo.socialLinks.linkedin}

---

## PROFESSIONAL SUMMARY
${personalInfo.aboutIntroduction}

---

## EDUCATION
${educationMd}

---

## TECHNICAL SKILLS
${skillsMd}

---

## PROJECTS
${projectsMd}

---

## PROFESSIONAL EXPERIENCE
### ${professionalExperience[0].role} — ${professionalExperience[0].company}
*Duration: ${professionalExperience[0].duration} (${professionalExperience[0].period})*
- ${professionalExperience[0].description}
- Highlights: ${professionalExperience[0].highlights.join(', ')}

---

## CERTIFICATIONS
${certificationsMd}

---

## LANGUAGES
${personalInfo.languages.join(', ')}
`;

    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Bhushan_Patil_Resume.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 m-auto w-[94vw] max-w-4xl max-h-[92dvh] bg-transparent p-0 z-50 backdrop:bg-dark-950/85 backdrop:backdrop-blur-md outline-none"
    >
      <div className="bg-[#101625] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
        
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-b border-white/10 bg-[#151B2B]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
            <h2 id="resume-modal-title" className="text-base font-bold text-white tracking-tight truncate">
              Curriculum Vitae — {personalInfo.fullName}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {personalInfo.resumePdfPath && (
              <a
                href={personalInfo.resumePdfPath}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white shadow-sm transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            )}

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-700 text-xs font-medium text-white border border-white/10 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-sky-400" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white shadow-sm transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Export CV (.md)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white flex items-center justify-center transition-colors ml-1"
              aria-label="Close resume preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 bg-[#0D1220] [scrollbar-gutter:stable]">
          
          {/* Resume Header */}
          <div className="pb-6 border-b border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-white tracking-tight">
                  {personalInfo.fullName}
                </h1>
                <p className="text-sm font-semibold text-gradient-purple-cyan mt-1">
                  {personalInfo.roleTitle}
                </p>
              </div>

              <div className="space-y-1 text-xs font-mono text-text-secondary sm:text-right">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-purple-400" />
                  <a href={`mailto:${personalInfo.email}`} className="hover:text-white transition-colors">
                    {personalInfo.email}
                  </a>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-sky-400" />
                  <a href={`tel:${personalInfo.phone}`} className="hover:text-white transition-colors">
                    {personalInfo.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-2">
              <Award className="w-3.5 h-3.5" /> Professional Summary
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {personalInfo.aboutIntroduction}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 font-bold flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" /> Education
            </h3>
            <div className="space-y-3">
              {educationData.map((edu, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-dark-850/60 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-white">{edu.degree}</div>
                    <div className="text-xs text-text-secondary">{edu.institution} • {edu.field}</div>
                  </div>
                  <div className="text-xs font-mono text-purple-300 font-medium">
                    {edu.period} ({edu.status})
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 font-bold flex items-center gap-2">
              <Code2 className="w-3.5 h-3.5" /> Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.title} className="p-3 rounded-xl bg-dark-850/60 border border-white/5">
                  <div className="font-bold text-white mb-1.5">{cat.title}:</div>
                  <div className="text-text-secondary font-mono">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-2">
              <Layers className="w-3.5 h-3.5" /> Projects
            </h3>
            <div className="space-y-3">
              {projectsData.map((proj) => (
                <div key={proj.id} className="p-3.5 rounded-xl bg-dark-850/60 border border-white/5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">
                      {proj.title} — {proj.subtitle}
                    </span>
                    <span className="text-[10px] font-mono text-purple-300">
                      {proj.technologies.join(', ')}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5" /> Professional Experience
            </h3>
            <div className="p-4 rounded-xl bg-dark-850/60 border border-white/5 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-sm font-bold text-white">
                  {professionalExperience[0].role} — {professionalExperience[0].company}
                </span>
                <span className="text-xs font-mono text-sky-300 font-medium">
                  {professionalExperience[0].duration} ({professionalExperience[0].period})
                </span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {professionalExperience[0].description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {professionalExperience[0].highlights.map((h, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-950/60 border border-purple-500/20 text-purple-300">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 font-bold flex items-center gap-2">
                <BadgeCheck className="w-3.5 h-3.5" /> Certification
              </h3>
              {certificationsData.map((cert, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-dark-850/60 border border-white/5 space-y-1 text-xs">
                  <div className="font-bold text-white">{cert.title} — {cert.provider}</div>
                  <div className="text-text-secondary">{cert.institution}</div>
                  <div className="text-purple-300 font-mono">
                    {cert.period} • {cert.courseDuration} • Score: {cert.consolidatedScore} • {cert.creditsRecommended} Credits
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-2">
                <Languages className="w-3.5 h-3.5" /> Languages
              </h3>
              <div className="p-3.5 rounded-xl bg-dark-850/60 border border-white/5 flex flex-wrap gap-2">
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
          </div>

        </div>

      </div>
    </dialog>
  );
};
