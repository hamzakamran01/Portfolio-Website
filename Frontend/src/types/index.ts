// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** A result or fact shown on project cards and case studies. */
export interface ProjectStat {
  label: string;
  value: string;
}

export interface ProjectImage {
  /** Empty string = no real image; a typographic cover is drawn instead. */
  url: string;
  alt: string;
  caption?: string;
}

export interface ProjectGallery {
  thumbnail: ProjectImage;
  hero: ProjectImage;
  screenshots: ProjectImage[];
}

export interface ProjectLinks {
  live?: string;
  github?: string;
  casestudy?: string;
}

export interface Project {
  /** URL slug: /work/<id> */
  id: string;
  title: string;
  subtitle: string;
  /** Who it was for, e.g. "US pharmacy company". */
  client?: string;
  /** One-sentence outcome, used on cards and the case-study TL;DR. */
  result?: string;
  /** Two-sentence technical summary: what the system is and how it works. Shown on the Work showcase. */
  brief?: string;
  /** Overrides the window-bar label in the showcase (e.g. when the live domain carries a client's own brand). */
  host?: string;
  tagline?: string;
  description: string;
  longDescription: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  impact?: string;
  role?: string;
  timeline?: string;

  techStack: string[];
  category: string[];
  tags: string[];

  images: ProjectGallery;
  video?: string;

  links: ProjectLinks;

  stats?: ProjectStat[];
  features?: string[];

  isFeatured: boolean;
  isMajor: boolean;
  isNDA: boolean;

  order: number;
  createdAt: string;
}
