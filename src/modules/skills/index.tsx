"use client"

import { Code01 } from "@untitledui/icons"
import { BlurFade } from "@components/animations/blur-fade"
import SkillBoard from "./skill-board"

const Skills = () => {
  return (
    <section id="skills" className="relative w-[calc(100%+2rem)] flex flex-col items-center z-10 overflow-clip py-24 lg:pb-32 xl:pb-36 scroll-mt-4">
      <div className="relative z-10 w-full flex flex-col items-center justify-center px-4 sm:px-6">
        <BlurFade delay={0} inView>
          <div className="flex flex-row items-center justify-center mb-4">
            <Code01 className="w-4 h-4 text-violet-500" />
            <p className="text-gray-200 text-sm font-medium ml-2">
              The Toolbox
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <h2 className="text-4xl sm:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center leading-tight tracking-tight">
            Built to Ship
          </h2>
        </BlurFade>

        <BlurFade delay={0.15} inView>
          <p className="text-gray-400 text-center text-sm md:text-base mt-2 md:leading-7">
            The tools I use across interfaces, application logic, data, cloud and AI,
            <span className="inline sm:block"> sorted into folders.</span>
          </p>
        </BlurFade>
      </div>

      <SkillBoard />
    </section>
  )
}

export default Skills
