export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription?: string;
  keyFeatures: string[];
  technologies: string[];
  highlights: string[];
  featured?: boolean;
  accentColor: string;
  gradient: string;
  githubUrl?: string;
  demoUrl?: string;
  hasLiveDemo: boolean;
  architectureDetails?: string[];
  stats?: { label: string; value: string }[];
}

export interface SkillItem {
  name: string;
  levelTag?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  provider: string;
  institution: string;
  period: string;
  courseDuration: string;
  consolidatedScore: string;
  creditsRecommended: string;
  certificateUrl?: string;
  highlights: string[];
}

export interface ServiceItem {
  title: string;
  iconName: string;
  description: string;
  deliverables: string[];
}
