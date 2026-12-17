"use client"

import { useAtom } from "jotai"
import { motion, useReducedMotion } from "motion/react"
import { selectedProjectAtom } from "@atoms/projects"
import type { Project } from "@data/projects"
import ProjectStage from "./project-stage"
import ProjectStrip from "./project-strip"

type ProjectShowcaseProps = {
  projects: Project[]
}

const ProjectShowcase = ({ projects }: ProjectShowcaseProps) => {
  const [selectedIndex, setSelectedIndex] = useAtom(selectedProjectAtom)
  const prefersReducedMotion = useReducedMotion()
  const selectedProject = projects[selectedIndex] ?? projects[0]

  return (
    <div className="relative w-full flex flex-col gap-5">
      <div
        className="pointer-events-none absolute inset-x-0 top-16 h-96 lg:-inset-x-16 rounded-full blur-3xl opacity-[0.13] transition-colors duration-700"
        style={{ backgroundColor: selectedProject.accent }}
      />

      <ProjectStrip projects={projects} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />

      <div className="relative w-full pointer-events-none [perspective:1600px]">
        <motion.div
          className="pointer-events-auto origin-top"
          initial={prefersReducedMotion ? false : { opacity: 0, rotateX: 24, y: 48, scale: 0.94 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProjectStage projects={projects} selectedIndex={selectedIndex} />
        </motion.div>
      </div>
    </div>
  )
}

export default ProjectShowcase
