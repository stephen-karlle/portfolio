import type { Project } from "@data/projects";

export const getProjectSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export const getProjectHref = (project: Project) => `/project/${getProjectSlug(project.name)}`;

export const getProjectYear = (project: Project) => project.createdAt.slice(-4);

export const getProjectStatus = (project: Project) => {
  if (!project.isDeployed) return { label: "Prototype", isLive: false };
  if (!project.isOnline) return { label: "Offline for now", isLive: false };
  return { label: "Live", isLive: true };
};
