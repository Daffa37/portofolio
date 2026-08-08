export interface Project {
  id: number | string;
  title: string;
  description: string;
  long_description?: string;
  tech: string[];
  demo_url?: string | null;
  github_url?: string | null;
  image_url?: string | null;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: 'Backend' | 'Frontend' | 'Tools';
}

export interface TimelineItem {
  id: string;
  title: string;
  place: string;
  period: string;
  description: string;
  branch: 'main' | 'dev';
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}
