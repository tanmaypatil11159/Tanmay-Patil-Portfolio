export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'achievements'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}

export interface EducationInfo {
  degree: string;
  institution: string;
  shortInstitution: string;
  location: string;
  statusNote: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  greeting: string;
  heroRoleLine: string;
  heroRoles: string[];
  introRoles: string[];
  heroDescription: string;
  tagline: string;
  roles: string[];
  goals: string[];
  education: EducationInfo;
  aboutHeading: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    label: string;
    value: string;
  }[];
  location: string;
  email: string;
  isEmailPlaceholder: boolean;
  resumeUrl: string;
  isResumePlaceholder: boolean;
  formspreeEndpoint: string;
  footerCredit: string;
}

export type SocialPlatform = 'github' | 'linkedin' | 'leetcode' | 'email';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
}

export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'ai'
  | 'ml'
  | 'testing'
  | 'cloud'
  | 'tools'
  | 'ai-tools';

export interface SkillLogoProps {
  className?: string;
  style?: import('react').CSSProperties;
}

export interface SkillItem {
  name: string;
  logo: import('react').ComponentType<SkillLogoProps>;
  color: string;
  /** Optional subtle inner backing for cutout marks (e.g., official black "JS" behind yellow square) */
  logoBacking?: string;
  /** Set true when the logo SVG already embeds its own multi-color brand fills */
  isMultiColor?: boolean;
  /** Subtle contrast outline on white card for bright yellow monochrome marks */
  needsContrastShadow?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  index: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectLink {
  url: string;
  isPlaceholder: boolean;
  label?: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  isImageIllustrative: boolean;
  github: ProjectLink;
  liveDemo: ProjectLink;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  type: 'Internship' | 'Leadership';
  period: string;
  isPeriodPlaceholder: boolean;
  location: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  verificationNote?: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  detail: string;
  placeholderValue: string;
  isPlaceholder: boolean;
  iconKey: 'trophy' | 'code' | 'graduation' | 'users' | 'sparkles';
}
