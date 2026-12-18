export type SocialPlatform = 'github' | 'linkedin' | 'instagram' | 'email';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  href: string;
  handle: string;
  /** Set to true while waiting for a real profile URL so UI shows "Coming Soon" cleanly */
  comingSoon?: boolean;
  /** Set to true while using a placeholder URL so UI can optionally show a subtle hint or keep clean */
  isPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  branch?: string;
  period: string;
  status: string;
  institution: string;
  location: string;
  highlights: string[];
  isCurrent?: boolean;
  isPlaceholder?: boolean;
}

export type SkillLevel = 'Currently Learning' | 'Beginner' | 'Familiar With';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: 'code' | 'globe' | 'database' | 'wrench';
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  thumbnailAlt: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl: string;
  statusLabel: string;
  isPlaceholder: boolean;
  highlights: string[];
}

export type CertificationCategory =
  | 'Technical Certification'
  | 'Online Course'
  | 'Coding Achievement'
  | 'Hackathon'
  | 'Workshop'
  | 'Academic Achievement';

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: CertificationCategory;
  description: string;
  credentialUrl?: string;
  certificateImage?: string;
  isPlaceholder?: boolean;
}

export interface LearningItem {
  id: string;
  topic: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  iconName: 'binary' | 'layout' | 'terminal' | 'layers' | 'sparkles';
}

export interface WhatsAppConfig {
  enabled: boolean;
  displayNumber: string;
  /** Digits only with country code, e.g. 916281960861 */
  waNumber: string;
  baseUrl: string;
  prefilledMessage: string;
}

export interface ContactConfig {
  email: string;
  location: string;
  availabilityText: string;
  /**
   * Optional form backend integration:
   * - 'web3forms': Set `formEndpoint` to 'https://api.web3forms.com/submit' and `web3formsAccessKey` to your key.
   * - 'formspree': Set `formEndpoint` to your Formspree URL (e.g. 'https://formspree.io/f/your_id').
   * - 'mailto': Opens the user's default mail client with prefilled fields as a zero-config fallback.
   */
  provider: 'web3forms' | 'formspree' | 'mailto';
  formEndpoint: string;
  web3formsAccessKey: string;
}

export interface PortfolioConfig {
  personal: {
    name: string;
    initials: string;
    roleHeadline: string;
    identityLine: string;
    shortIntro: string;
    college: string;
    degreeSummary: string;
    currentYear: string;
    location: string;
    availabilityBadge: string;
    profileAvatar: string;
    profileImageAlt: string;
    resumeUrl: string;
    resumeFileName: string;
  };
  socialLinks: SocialLink[];
  about: {
    heading: string;
    subheading: string;
    paragraphs: string[];
    focusPillars: {
      title: string;
      description: string;
    }[];
  };
  education: EducationItem[];
  skills: {
    note: string;
    categories: SkillCategory[];
  };
  projects: ProjectItem[];
  certifications: CertificationItem[];
  currentlyLearning: LearningItem[];
  whatsapp: WhatsAppConfig;
  contact: ContactConfig;
  footer: {
    creditText: string;
    copyrightOwner: string;
    tagline: string;
  };
}
