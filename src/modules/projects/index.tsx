"use client"

import { ContainerIcon } from "@icons"
import { projectsData } from "@data/projects"
import { BlurFade } from "@components/animations/blur-fade"
import LightFlare from "@components/effects/light-flare"
import ProjectShowcase from "./project-showcase"

const Projects = () => {
  return (
    <section id="projects" className="relative w-full flex flex-col justify-center items-center z-10 max-w-4xl pt-16 pb-24 px-4 sm:px-6 scroll-mt-4">
      <LightFlare />
      <div className="relative w-full flex flex-col items-center justify-center mb-12">
        <BlurFade delay={0} inView>
          <div className="flex flex-row items-center justify-center mb-4">
            <ContainerIcon className="w-4 h-4 stroke-2 stroke-yellow-500" />
            <p className="text-gray-200 text-sm font-medium ml-2">
              My Work
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <h2 className="text-4xl sm:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center leading-tight tracking-tight">
            Selected Projects
          </h2>
        </BlurFade>

        <BlurFade delay={0.15} inView>
          <p className="text-gray-400 text-center text-sm md:text-base z-10 mt-2 md:leading-7">
            Products I&apos;ve designed and built across web development,
            <span className="inline sm:block"> product design, and full-stack engineering.</span>
          </p>
        </BlurFade>
      </div>

      <ProjectShowcase projects={projectsData} />
    </section>
  )
}

export default Projects
