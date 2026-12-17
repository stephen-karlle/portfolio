"use client";

import { ContainerIcon } from "@/components/icons";
import { PROJECTS } from "@/features/projects/shared";

import { ProjectBoard } from "./project-board";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative w-[calc(100%+2rem)] flex flex-col items-center z-10 overflow-clip py-24 lg:pb-32 xl:pb-36 scroll-mt-4"
    >
      <div className="relative z-10 w-full flex flex-col items-center justify-center px-4 sm:px-6">
        <div className="flex flex-row items-center justify-center mb-4">
          <ContainerIcon className="w-4 h-4 stroke-2 stroke-yellow-500" />
          <p className="text-gray-200 text-sm font-medium ml-2">My Work</p>
        </div>

        <h2 className="text-4xl sm:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center leading-tight tracking-tight">
          Selected Projects
        </h2>

        <p className="text-gray-400 text-center text-sm md:text-base z-10 mt-2 md:leading-7">
          Products I&apos;ve designed and built across web development,
          <span className="inline sm:block"> product design, and full-stack engineering.</span>
        </p>
      </div>

      <ProjectBoard projects={PROJECTS} />
    </section>
  );
}
