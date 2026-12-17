export type Project = {
  name: string;
  type: string;
  role: string;
  summary: string;
  description: string;
  images: string[];
  accent: string;
  technologies: string[];
  tags: string[];
  features: string[];
  isFeatured: boolean;
  isDeployed: boolean;
  isOnline: boolean;
  createdAt: string;
  link?: string;
};
