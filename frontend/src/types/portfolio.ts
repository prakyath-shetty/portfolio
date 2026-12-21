export interface Profile {
  id: number;
  name: string;
  headline: string;
  bio: string | null;
  location: string | null;
  email: string | null;
  phone: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  resumeUrl: string | null;
  profileImageUrl: string | null;
}

export interface ProjectTechnology {
  id: number;
  projectId: number;
  name: string;
  category: string | null;
}

export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  tech: string;
  detail: string;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  description: string | null;
  problem: string | null;
  solution: string | null;
  architecture: string | null;
  githubUrl: string | null;
  demoUrl: string | null;
  imageUrl: string | null;
  featured: boolean;
  status: string;
  sortOrder: number;
  technologies: ProjectTechnology[];
}

export interface EnrichedProject extends Project {
  categoryLabel: string;
  domain: 'Full-Stack' | 'Backend';
  isPrivateRepo?: boolean;
  features: string[];
  architectureSummary: { label: string; value: string }[];
  architectureNodes: ArchitectureNode[];
  migrationNote?: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  sortOrder: number;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  sortOrder: number;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  field: string | null;
  startDate: string | null;
  endDate: string | null;
  grade: string | null;
  description: string | null;
  sortOrder: number;
}

export interface Certificate {
  id: number;
  name: string;
  issuer: string;
  issueDate: string | null;
  credentialUrl: string | null;
  certificateUrl: string | null;
  description: string | null;
  sortOrder: number;
  badgeText?: string;
  periodLabel?: string;
  credentialNote?: string;
  topics?: string[];
}

export interface CareerFocusItem {
  title: string;
  glyph: string;
  subItems?: string[];
  projectSkill?: string;
}

export interface CareerFocusTrack {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  groups: { label: string; items: CareerFocusItem[] }[];
}

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface HealthResponse {
  success: boolean;
  message: string;
  database: 'connected' | 'disconnected';
  latencyMs?: number;
}

export type DataSourceMode = 'live' | 'snapshot' | 'checking';
export type ThemeMode = 'cosmic' | 'light';
