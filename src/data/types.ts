export type Language = 'en' | 'es';

/** A text available in every supported language. */
export type Localized = Record<Language, string>;

export type Category = 'full-stack' | 'systems' | 'university';

export interface Screenshot {
  /** Path inside `public/`, without a leading slash. */
  src: string;
  alt: Localized;
}

/** Projects without a graphical UI use one of the drawn covers. */
export type Cover = ({ kind: 'image' } & Screenshot) | { kind: 'hand' } | { kind: 'html-report' };

export interface FeaturedProject {
  slug: string;
  title: string;
  year: number;
  origin: 'personal' | 'coursework';
  categories: Category[];
  /** One or two sentences shown on the card. */
  summary: Localized;
  /** What the project proves technically. Shown on the card. */
  demonstrates: Localized;
  /** Longer introduction for the detail drawer. */
  overview: Localized;
  highlights: Localized[];
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  /** Shell commands to run the project, shown in the drawer. */
  runLocally?: string;
  cover: Cover;
  gallery?: Screenshot[];
}

export interface Repository {
  /** Exact repository name on GitHub. */
  name: string;
  title: Localized;
  description: Localized;
  year: number;
  language: string;
  categories: Category[];
  repoUrl: string;
  demoUrl?: string;
  inProgress?: boolean;
}

export interface SkillGroup {
  id: string;
  title: Localized;
  skills: string[];
}

export interface Profile {
  name: string;
  role: Localized;
  location: Localized;
  /** One entry per paragraph. */
  bio: Localized[];
  availability: Localized;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** Path inside `public/` (for example "cv.pdf"). The CV button is hidden while this is null. */
  cvPath: string | null;
}

/** A piece of the interactive pile in the hero. */
export interface HeroBlock {
  label: string;
  size: 'sm' | 'md' | 'lg';
  tone: 'accent' | 'ink' | 'soft';
}

export interface Education {
  degree: Localized;
  school: Localized;
  period: Localized;
  coursework: Localized[];
}
