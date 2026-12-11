export type Locale = 'id' | 'en';

export type CursorMode = 'default' | 'view' | 'drag' | 'basket';

export interface HeroFacet {
  id: string;
  index: string;
  label: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  tag: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram' | 'dicoding' | 'whatsapp';
  label: string;
  handle: string;
  url: string;
}

export interface ProfileStat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

export interface AboutTabItem {
  id: string;
  fileName: string;
  title: string;
  body: string[];
  highlightTag: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  domain: string;
  school: string;
  majorClass: string;
  chipLabel: string;
  location: string;
  heroRoleTitle: string;
  heroSummary: string;
  heroFacets: HeroFacet[];
  aboutPhotoUrl: string;
  aboutPhotoAlt: string;
  aboutTabs: AboutTabItem[];
  email: string;
  dicodingProfileUrl: string;
  socials: SocialLink[];
  extraStats: ProfileStat[];
}

export type CertificateCategory = 'Web' | 'Mobile' | 'Backend' | 'Game' | 'Dasar';
export type CertificateLevel = 'Dasar' | 'Pemula' | 'Menengah' | 'Mahir';

export interface Certificate {
  id: string;
  title: string;
  issuer: 'Dicoding Indonesia';
  date: string;
  level: CertificateLevel;
  category: CertificateCategory;
  image: string;
  url: string;
}

export type SkillGroup = 'Web' | 'Game' | 'Tools';

export interface SkillItem {
  id: string;
  name: string;
  group: SkillGroup;
  tag: string;
  description: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  category: 'Web App' | 'Game Dev' | 'Tools' | 'UI / Motion';
  year: string;
  description: string;
  techStack: string[];
  previewImage: string;
  previewAlt: string;
  demoUrl?: string;
  repoUrl?: string;
}

export type ExperienceCategory = 'Teknologi' | 'Organisasi' | 'Outdoor';

export interface ExperienceBlock {
  id: string;
  category: ExperienceCategory;
  badge: string;
  organization: string;
  role: string;
  period: string;
  mainImage: string;
  mainImageAlt: string;
  summary: string;
  highlights: string[];
  galleryOrgKey?: GalleryCategory;
}

export type GalleryCategory = 'genaksi' | 'basket' | 'pmr' | 'pendakian';

export interface GalleryItem {
  id: string;
  org: GalleryCategory;
  label: string;
  src: string;
  caption: string;
  date: string;
  featured: boolean;
}

export interface TimelineAchievement {
  id: string;
  year: string;
  type: 'Sertifikat' | 'Organisasi' | 'Proyek' | 'Pendidikan' | 'Pendakian';
  title: string;
  subtitle: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  isPlaceholder: boolean;
}
