import yaml from 'js-yaml';
import siteYaml from '../data/site.yaml?raw';
import experienceYaml from '../data/experience.yaml?raw';

export const site = yaml.load(siteYaml) as SiteData;
export const experience = yaml.load(experienceYaml) as ExperienceData;

export const TINTS = {
  tech:   { dot: '#7f93b0', tint: '#e1e6ee', text: '#3f5a80' },
  books:  { dot: '#b5673f', tint: '#f0e0d2', text: '#8a4724' },
  work:   { dot: '#6f8f6a', tint: '#e4e9df', text: '#3f5a2e' },
  edu:    { dot: '#c9a44c', tint: '#f2e8cf', text: '#7a5a1c' },
  plain:  { dot: '#8a6f5c', tint: '#ffffff', text: '#2a1d15' }
} as const;

export type TintKey = keyof typeof TINTS;

export function tagMeta(category: 'tech' | 'books') {
  if (category === 'tech') return { label: 'Tech', ...TINTS.tech };
  return { label: 'Books', ...TINTS.books };
}

export function formatShortDate(d: Date) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatLongDate(d: Date) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatMonthYear(d: Date) {
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export interface SiteData {
  name: string;
  role: string;
  location: string;
  label: string;
  heroHeadline: { before: string; emphasis: string; after: string };
  heroBio: string;
  aboutHeadline: { before: string; emphasis: string; after: string };
  aboutBio: string;
  photo: string;
  email: string;
  github: string;
  linkedin: string;
  interests: { label: string; tint: TintKey }[];
}

export interface TimelineItem {
  org: string;
  initial: string;
  logo?: string;
  role: string;
  dates: string;
  kind: TintKey;
  summary: string;
  chips: string[];
  points: string[];
}

export interface ExperienceData {
  headline: { before: string; emphasis: string; after: string };
  jobs: TimelineItem[];
  education: TimelineItem[];
  achievements: { value: string; label: string }[];
  skills: Record<string, string[]>;
}
