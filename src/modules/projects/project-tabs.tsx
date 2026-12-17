"use client"

import { useEffect } from "react"
import { motion } from "motion/react"
import type { Project } from "@data/projects"
import { usePrefersReducedMotion } from "@hooks/useMediaQuery"
import { useTabKeys } from "@hooks/useTabKeys"
import { getProjectSlug } from "@lib/project"
import { cn } from "@lib/utils"
import ProjectLogo from "./project-logo"

type ProjectTabsProps = {
  projects: Project[]
  selectedIndex: number
  onSelect: (index: number) => void
}

const ProjectTabs = ({ projects, selectedIndex, onSelect }: ProjectTabsProps) => {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { listRef, handleKeyDown } = useTabKeys<HTMLDivElement>(projects.length, selectedIndex, onSelect)

  useEffect(() => {
    const list = listRef.current
    const tab = list?.querySelectorAll<HTMLElement>("[role=tab]")[selectedIndex]
    if (!list || !tab) return

    const left = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2
    list.scrollTo({ left, behavior: prefersReducedMotion ? "instant" : "smooth" })
  }, [listRef, prefersReducedMotion, selectedIndex])

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Projects"
      onKeyDown={handleKeyDown}
      className="scrollbar-hidden relative flex w-full gap-1 overflow-x-auto overscroll-x-contain rounded-2xl bg-white/[0.03] p-1"
    >
      {projects.map((project, index) => {
        const isSelected = index === selectedIndex
        return (
          <button
            key={project.name}
            id={`project-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="project-stage"
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(index)}
            className={cn(
              "group relative flex h-10 shrink-0 flex-auto cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-200",
              isSelected ? "text-gray-200" : "text-gray-400 hover:text-gray-200"
            )}
          >
            {isSelected && (
              <motion.span
                layoutId="project-tab-background"
                className="absolute inset-0 rounded-xl"
                style={{
                  backgroundColor: `${project.accent}14`,
                  boxShadow: `inset 0 0 0 1px ${project.accent}40`,
                }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <ProjectLogo
              slug={getProjectSlug(project.name)}
              className={cn(
                "relative transition-[opacity,filter] duration-200",
                isSelected ? "opacity-100" : "opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0"
              )}
            />
            <span className="relative whitespace-nowrap">{project.name}</span>
          </button>
        )
      })}
    </div>
  )
}

export default ProjectTabs
