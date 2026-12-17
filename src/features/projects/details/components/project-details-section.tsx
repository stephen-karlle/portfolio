"use client";

import { findProject, ProjectBackdrop } from "@/features/projects/shared";

import { ProjectSummary } from "./shared/project-summary";

type ProjectDetailsSectionProps = {
  slug: string;
};

export function ProjectDetailsSection({ slug }: ProjectDetailsSectionProps) {
  const project = findProject(slug);

  return (
    <article className="flex flex-col items-center justify-center w-full z-10">
      <ProjectBackdrop />
      {project ? (
        <ProjectSummary project={project} />
      ) : (
        <div className="w-full flex items-center justify-center min-h-[40rem]">
          <p className="text-gray-600 text-xs">Project not found.</p>
        </div>
      )}
    </article>
  );
}
