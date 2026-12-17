"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowIcon } from "@icons"
import { buttonStyles } from "@components/ui/button"
import type { Project } from "@data/projects"
import { getProjectHref, getProjectSlug, getProjectYear } from "@lib/project"
import { cn } from "@lib/utils"
import { projectScenes } from "./scenes"

const SHOWN_TECHNOLOGIES = 4

type ProjectStageProps = {
  projects: Project[]
  selectedIndex: number
  isActive: boolean
}

const ProjectStage = ({ projects, selectedIndex, isActive }: ProjectStageProps) => {
  const project = projects[selectedIndex] ?? projects[0]
  const Scene = projectScenes[getProjectSlug(project.name)]

  return (
    <Link
      id="project-stage"
      role="tabpanel"
      aria-labelledby={`project-tab-${selectedIndex}`}
      href={getProjectHref(project)}
      className="group block w-full rounded-[1.75rem] border border-white/[0.12] bg-white/[0.06] p-1.5 outline-none transition-colors duration-300 hover:border-white/20 focus-visible:ring-2 focus-visible:ring-violet-500 sm:rounded-[2rem] sm:p-2.5"
    >
      <div className="relative flex w-full flex-col gap-5 overflow-hidden rounded-[1.375rem] border border-white/[0.12] bg-[#070912]/70 p-4 sm:rounded-3xl sm:p-8">
        <span className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
        <span
          key={`glow-${project.name}`}
          className="glow pointer-events-none absolute -right-60 -top-72 h-[44rem] w-[44rem] animate-[fade-in_0.8s_ease-out] opacity-20"
          style={{ "--glow": project.accent } as React.CSSProperties}
        />

        <div key={project.name} className="relative flex animate-rise items-start justify-between gap-4 motion-reduce:animate-none">
          <div className="min-w-0">
            <p className="text-xs text-gray-400">
              {project.type}, {getProjectYear(project)}
            </p>
            <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">{project.name}</h3>
            <p className="mt-1.5 min-h-12 text-sm leading-6 text-gray-400 sm:min-h-6">{project.summary}</p>
          </div>
          <span className={cn(buttonStyles("primary"), "hidden h-9 sm:flex")}>
            {project.hasCaseStudy ? "Read case study" : "View project"}
            <ArrowIcon className="h-4 w-4 stroke-white stroke-2 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>

        <div className="relative aspect-video w-full [container-type:inline-size]">
          <div className="absolute inset-0 overflow-hidden rounded-xl bg-secondary ring-1 ring-white/10">
            {projects.map(({ name, images }, index) => (
              <Image
                key={name}
                src={images[0]}
                alt={index === selectedIndex ? `${name} screenshot` : ""}
                aria-hidden={index !== selectedIndex}
                fill
                sizes="(max-width: 896px) 100vw, 784px"
                className={cn(
                  "object-cover object-top transition-[opacity,visibility] duration-500 ease-out motion-reduce:transition-none",
                  index === selectedIndex ? "visible opacity-100" : "invisible opacity-0"
                )}
              />
            ))}
          </div>
          {Scene && (
            <div key={project.name} aria-hidden className="project-scene pointer-events-none absolute inset-0 text-gray-900">
              <Scene isActive={isActive} />
            </div>
          )}
        </div>

        <div className="relative flex items-center justify-between gap-4">
          <p className="truncate text-xs text-gray-400">{project.technologies.slice(0, SHOWN_TECHNOLOGIES).join(", ")}</p>
          <span aria-hidden className="flex gap-1.5">
            {projects.map(({ name }, index) => (
              <span
                key={name}
                className={cn("h-1.5 rounded-full transition-all duration-300", index === selectedIndex ? "w-5" : "w-1.5 bg-white/10")}
                style={index === selectedIndex ? { backgroundColor: project.accent } : undefined}
              />
            ))}
          </span>
        </div>

        <span className={cn(buttonStyles("primary"), "relative h-11 w-full sm:hidden")}>
          {project.hasCaseStudy ? "Read case study" : "View project"}
          <ArrowIcon className="h-4 w-4 stroke-white stroke-2" />
        </span>
      </div>
    </Link>
  )
}

export default ProjectStage
