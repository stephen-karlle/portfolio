"use client"

import { useCallback, useEffect, useRef, type KeyboardEvent } from "react"
import { useReducedMotion } from "motion/react"
import { ChevronDown } from "@untitled-ui/icons-react"
import Button from "@components/ui/button"
import type { Project } from "@data/projects"
import ProjectThumbnail from "./project-thumbnail"

const HOVER_DELAY_MS = 120

type ProjectStripProps = {
  projects: Project[]
  selectedIndex: number
  onSelect: (index: number) => void
}

const ProjectStrip = ({ projects, selectedIndex, onSelect }: ProjectStripProps) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const hoverTimeout = useRef<ReturnType<typeof setTimeout>>(undefined)
  const prefersReducedMotion = useReducedMotion()

  const getThumbnail = useCallback(
    (index: number) => trackRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[index],
    []
  )

  const centerThumbnail = useCallback((index: number, behavior: ScrollBehavior) => {
    const track = trackRef.current
    const thumbnail = getThumbnail(index)
    if (!track || !thumbnail) return

    const left = thumbnail.offsetLeft - (track.clientWidth - thumbnail.offsetWidth) / 2
    track.scrollTo({ left, behavior })
  }, [getThumbnail])

  const initialIndex = useRef(selectedIndex)

  useEffect(() => {
    centerThumbnail(initialIndex.current, "instant")
    return () => clearTimeout(hoverTimeout.current)
  }, [centerThumbnail])

  const selectProject = (index: number) => {
    clearTimeout(hoverTimeout.current)
    const wrappedIndex = (index + projects.length) % projects.length
    onSelect(wrappedIndex)
    centerThumbnail(wrappedIndex, prefersReducedMotion ? "instant" : "smooth")
    return wrappedIndex
  }

  const previewProject = (index: number) => {
    clearTimeout(hoverTimeout.current)
    hoverTimeout.current = setTimeout(() => onSelect(index), HOVER_DELAY_MS)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const targets: Record<string, number> = {
      ArrowRight: selectedIndex + 1,
      ArrowLeft: selectedIndex - 1,
      Home: 0,
      End: projects.length - 1,
    }
    if (!(event.key in targets)) return

    event.preventDefault()
    event.stopPropagation()
    const index = selectProject(targets[event.key])
    getThumbnail(index)?.focus({ preventScroll: true })
  }

  return (
    <div className="relative flex w-full items-center gap-3">
      <Button
        variant="secondary"
        onClick={() => selectProject(selectedIndex - 1)}
        className="hidden sm:flex mb-7 !p-0 w-10 h-10 rounded-full"
      >
        <span className="sr-only">Previous project</span>
        <ChevronDown className="rotate-90" />
      </Button>

      <div
        ref={trackRef}
        role="tablist"
        aria-label="Projects"
        onKeyDown={handleKeyDown}
        className="scrollbar-hidden relative flex min-w-0 flex-1 gap-3 overflow-x-auto overscroll-x-contain p-1"
      >
        {projects.map((project, index) => (
          <ProjectThumbnail
            key={project.name}
            id={`project-tab-${index}`}
            project={project}
            isSelected={index === selectedIndex}
            onSelect={() => selectProject(index)}
            onPreview={() => previewProject(index)}
            onPreviewEnd={() => clearTimeout(hoverTimeout.current)}
          />
        ))}
      </div>

      <Button
        variant="secondary"
        onClick={() => selectProject(selectedIndex + 1)}
        className="hidden sm:flex mb-7 !p-0 w-10 h-10 rounded-full"
      >
        <span className="sr-only">Next project</span>
        <ChevronDown className="-rotate-90" />
      </Button>
    </div>
  )
}

export default ProjectStrip
