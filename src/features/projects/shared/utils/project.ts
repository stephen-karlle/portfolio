import { PROJECTS } from "../constants/projects";
import type { Project } from "../types/project.types";

export function getProjectSlug(name: string) {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function findProject(slug: string) {
  return PROJECTS.find(({ name }) => getProjectSlug(name) === getProjectSlug(slug));
}

export function getProjectHref({ name }: Project) {
  return `/project/${getProjectSlug(name)}`;
}

export function getProjectYear({ createdAt }: Project) {
  return createdAt.slice(-4);
}

export function getProjectStatus({ isDeployed, isOnline }: Project) {
  if (!isDeployed) return { label: "Prototype", isLive: false };
  if (!isOnline) return { label: "Offline for now", isLive: false };
  return { label: "Live", isLive: true };
}
