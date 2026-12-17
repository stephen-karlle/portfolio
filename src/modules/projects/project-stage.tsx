"use client"

import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowIcon } from "@icons"
import BeamBorder from "@components/animations/beam-border"
import { buttonStyles } from "@components/ui/button"
import type { Project } from "@data/projects"
import { getProjectHref, getProjectYear } from "@lib/project"
import { cn } from "@lib/utils"

type ProjectStageProps = {
  projects: Project[]
  selectedIndex: number
}

const ProjectStage = ({ projects, selectedIndex }: ProjectStageProps) => {
  const prefersReducedMotion = useReducedMotion()
  const project = projects[selectedIndex] ?? projects[0]

  return (
    <Link
      id="project-stage"
      role="tabpanel"
      aria-labelledby={`project-tab-${selectedIndex}`}
      href={getProjectHref(project)}
      className="group relative block w-full rounded-xl p-2 bg-primary outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    >
      <BeamBorder size={200} />

      <div className="relative w-full overflow-hidden rounded-lg border-1 border-gray-900 bg-secondary transition-colors duration-300 group-hover:border-gray-800">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px"
          style={{ backgroundImage: `linear-gradient(to right, transparent, ${project.accent}, transparent)` }}
        />

        <div className="relative w-full overflow-hidden aspect-[4/3] sm:aspect-video">
          {projects.map(({ name, images }, index) => (
            <Image
              key={name}
              src={images[0]}
              alt={index === selectedIndex ? `${name} screenshot` : ""}
              aria-hidden={index !== selectedIndex}
              fill
              sizes="(max-width: 896px) 100vw, 848px"
              className={cn(
                "object-cover object-left-top transition duration-500 ease-out motion-reduce:transition-none",
                index === selectedIndex ? "opacity-100 scale-100 group-hover:scale-[1.015]" : "opacity-0 scale-[1.03]"
              )}
            />
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-secondary to-transparent" />
        </div>

        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.name}
              className="min-w-0"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, filter: "blur(4px)" }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <p className="text-xs text-gray-400">
                {project.type}, {getProjectYear(project)}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {project.name}
              </h3>
              <p className="mt-1.5 min-h-12 text-sm leading-6 text-gray-400 sm:min-h-6">
                {project.summary}
              </p>
            </motion.div>
          </AnimatePresence>

          <span className={cn(buttonStyles("primary"), "w-full h-11 sm:h-9 sm:w-40")}>
            {project.hasCaseStudy ? "Read case study" : "View project"}
            <ArrowIcon className="w-4 h-4 stroke-2 stroke-white transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default ProjectStage
