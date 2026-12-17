"use client";

import { Code01 } from "@untitledui/icons";

import { BlurFade } from "@/components/animations/blur-fade";

import { SkillSpace } from "./skill-space";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative w-[calc(100%+2rem)] flex flex-col items-center z-10 gap-8 overflow-clip pt-24 pb-10 px-4 sm:px-6 scroll-mt-4"
    >
      <div className="w-full flex flex-col items-center justify-center">
        <BlurFade delay={0} inView>
          <div className="flex flex-row items-center justify-center mb-4">
            <Code01 className="w-4 h-4 text-red-500" />
            <p className="text-gray-200 text-sm font-medium ml-2">The Toolbox</p>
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
            <span className="inline sm:block"> one group at a time.</span>
          </p>
        </BlurFade>
      </div>

      <SkillSpace />
    </section>
  );
}
