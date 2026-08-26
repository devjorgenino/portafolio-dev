/**
 * Shared content shapes used by sections and i18n-driven data.
 * Mirrors the structure of the locale JSON files.
 */

export type WordStyle = "plain" | "accent" | "italic" | "outline" | "muted";

export type WordItem = string | { text: string; style?: WordStyle };

export interface ProjectItem {
  image: string;
  title: string;
  description: string;
  link: string;
  github: string;
  tags: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary?: string;
  bullets: string[];
  technologies: string[];
  current?: boolean;
}

export interface TestimonialItem {
  quote: string;
  avatar: string;
  author: string;
  role: string;
}
