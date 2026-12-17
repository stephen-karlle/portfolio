"use client";

import { motion } from "motion/react";

import { BeamBorder } from "@/components/animations/beam-border";
import { BlurFade } from "@/components/animations/blur-fade";
import { Vignette } from "@/components/effects/vignette";
import { UserIcon } from "@/components/icons";

import { AboutPanels } from "./about-panels";
import { AboutTabs } from "./about-tabs";

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full flex flex-col justify-center items-center z-10 max-w-4xl relative px-4 sm:px-6"
    >
      <div className="w-full flex flex-col items-center md:items-start justify-center mb-12">
        <BlurFade delay={0} inView>
          <div className="flex flex-row items-center justify-center md:justify-start mb-4 mt-24">
            <UserIcon className="w-4 h-4 stroke-2 stroke-green-500" />
            <p className="text-gray-200 text-sm font-medium ml-2">Background</p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <h2 className="text-4xl sm:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center md:text-start leading-tight tracking-tight">
            Behind the Code
          </h2>
        </BlurFade>

        <BlurFade delay={0.15} inView>
          <p className="text-gray-400 text-center md:text-start text-sm md:text-base mt-2 md:leading-7">
            A closer look into the process, passion, <br />
            and purpose that shape every line of code.
          </p>
        </BlurFade>
      </div>

      <BlurFade delay={0.2} inView className="w-full relative">
        <motion.div
          className="glow absolute -inset-32 [--glow:color-mix(in_srgb,var(--color-light-deep)_50%,transparent)] pointer-events-none"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <section className="min-h-[40rem] max-h-[40rem] md:min-h-[50rem] md:max-h-[50rem] h-full flex items-center justify-center w-full rounded-xl p-2 relative bg-primary">
          <BeamBorder size={200} />
          <div className="hidden md:flex flex-col w-4 h-full items-end justify-center absolute left-4 z-20">
            {[1, 2, 3, 4].map((_, index) => (
              <span key={index} className="w-2 h-px bg-gray-500 rounded-full mb-2" />
            ))}
          </div>
          <div className="border-1 border-gray-900 w-full h-full rounded-lg relative overflow-hidden bg-secondary flex flex-col items-center justify-center">
            <AboutTabs />
            <AboutPanels />
          </div>
          <Vignette bottom size="80" color=" from-primary to-transparent " className="w-[101%]" />
        </section>
      </BlurFade>
    </section>
  );
}
