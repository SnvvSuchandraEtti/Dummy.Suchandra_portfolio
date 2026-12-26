import { LucideIcon } from 'lucide-react';

export interface ProjectStats {
  label: string;
  value: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  accentColor: string;
  demoUrl?: string;
  repoUrl?: string;
  date: string;
  stats?: ProjectStats[];
  features?: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  mentor?: string;
  skills: string[];
}

export type SkillCategory = 'Languages' | 'Frameworks' | 'Cloud/DB' | 'Fundamentals' | 'Tools';

export interface Skill {
  name: string;
  icon: LucideIcon;
  category: SkillCategory;
  color: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  note: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
