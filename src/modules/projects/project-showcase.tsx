"use client"

import { useCallback, useRef, useState } from "react"
import { useAtom } from "jotai"
import { useInView } from "motion/react"
import { selectedProjectAtom } from "@atoms/projects"
import type { Project } from "@data/projects"
import { useAutoAdvance } from "@hooks/useAutoAdvance"
import { usePrefersReducedMotion } from "@hooks/useMediaQuery"
import ProjectStage from "./project-stage"
import ProjectTabs from "./project-tabs"

const ADVANCE_MS = 9000

type ProjectShowcaseProps = {
  projects: Project[]
}

const ProjectShowcase = ({ projects }: ProjectShowcaseProps) => {
  const showcaseRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(showcaseRef, { amount: 0.3 })
  const prefersReducedMotion = usePrefersReducedMotion()
  const [selectedIndex, setSelectedIndex] = useAtom(selectedProjectAtom)
  const [isPaused, setIsPaused] = useState(false)
  const [hasChosen, setHasChosen] = useState(false)

  const advance = useCallback(
    () => setSelectedIndex((current) => (current + 1) % projects.length),
    [projects.length, setSelectedIndex]
  )

  useAutoAdvance({
    isRunning: isInView && !isPaused && !hasChosen && !prefersReducedMotion,
    intervalMs: ADVANCE_MS,
    onAdvance: advance,
  })

  const selectProject = (index: number) => {
    setHasChosen(true)
    setSelectedIndex(index)
  }

  return (
    <div
      ref={showcaseRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative flex w-full flex-col gap-4"
    >
      <ProjectTabs projects={projects} selectedIndex={selectedIndex} onSelect={selectProject} />
      <ProjectStage projects={projects} selectedIndex={selectedIndex} isActive={isInView} />
    </div>
  )
}

export default ProjectShowcase
