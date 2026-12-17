import { ShareIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { AllProjectsLink, getProjectStatus, type Project } from "@/features/projects/shared";

import { TECHNOLOGY_COLORS } from "../../constants/technology-colors";

import { ProjectGallery } from "./project-gallery";
import { ProjectStatus } from "./project-status";

type ProjectSummaryProps = {
  project: Project;
};

export function ProjectSummary({ project }: ProjectSummaryProps) {
  const status = getProjectStatus(project);
  const facts = [
    { label: "Type", value: project.type },
    { label: "Role", value: project.role },
    { label: "Year", value: project.createdAt },
    { label: "Status", value: status.label },
  ];

  return (
    <section className="w-full flex flex-col justify-center items-start pt-20 pb-32 max-w-3xl gap-10">
      <AllProjectsLink className="text-gray-600 hover:text-gray-400" />

      <div className="w-full flex items-start justify-between gap-6 flex-wrap">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <ProjectStatus project={project} />
            <span className="w-3 h-px bg-gray-800" />
            <p className="text-gray-700 text-[11px]">{project.createdAt}</p>
          </div>
          <h1 className="text-3xl sm:text-[32px] font-semibold tracking-[-0.025em] leading-tight text-gray-100">
            {project.name}
          </h1>
          {project.description && (
            <p className="text-gray-500 text-sm leading-7 max-w-lg mt-1">{project.description}</p>
          )}
        </div>

        {status.isLive && project.link && (
          <Button beam onClick={() => window.open(project.link, "_blank")}>
            Live Preview
            <ShareIcon className="w-3.5 h-3.5 stroke-2 stroke-white" />
          </Button>
        )}
      </div>

      <ProjectGallery images={project.images} />

      <div className="grid grid-cols-4 w-full border-y border-gray-900 py-5">
        {facts.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <p className="text-[9px] uppercase tracking-[0.12em] text-gray-700">{label}</p>
            <p className="text-sm text-gray-400 font-medium">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 w-full">
        <p className="text-[9px] uppercase tracking-[0.12em] text-gray-700">Stack</p>
        <div className="flex items-start flex-wrap gap-1.5">
          {project.technologies.map((technology, index) => (
            <span
              key={index}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium ${TECHNOLOGY_COLORS[technology]}`}
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      {project.features.length > 0 && (
        <div className="flex flex-col gap-3 w-full">
          <p className="text-[9px] uppercase tracking-[0.12em] text-gray-700">Key Features</p>
          <div className="flex flex-col gap-2">
            {project.features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="shrink-0 font-mono text-[10px] text-gray-700 pt-[3px] w-4 text-right">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-gray-500 text-[12.5px] leading-[1.65]">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
