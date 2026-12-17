"use client";

import { BlurFade } from "@/components/animations/blur-fade";
import { Glows } from "@/components/effects/glows";
import { LightFlare } from "@/components/effects/light-flare";
import { Meteors } from "@/components/effects/meteor";
import { Particles } from "@/components/effects/particles";
import { Vignette } from "@/components/effects/vignette";
import { ArrowIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN || "";
const GLOWS = ["glow absolute bottom-28 w-84 h-34 opacity-25 [--glow:var(--color-light)]"];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="w-[calc(100%+2rem)] flex flex-col items-center justify-center pt-16 pb-20 md:pb-40 overflow-clip px-4 relative"
    >
      <Meteors number={20} angle={120} />
      <Particles className="w-full h-full absolute opacity-30" size={0.5} />
      <Vignette top left right size="32" color=" from-primary to-transparent" className="z-40" />
      <Glows glows={GLOWS} />

      <div className="w-full flex flex-col items-center justify-center z-40">
        <LightFlare />
        <BlurFade delay={0} inView className="relative z-20">
          <div className="flex flex-row items-center justify-center mb-4">
            <ArrowIcon className="w-4 h-4 stroke-2 stroke-yellow-500 -rotate-45" />
            <p className="text-gray-200 text-sm font-medium ml-2">Connect</p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView className="relative z-20">
          <h2 className="text-5xl sm:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center leading-tight z-10 tracking-tight">
            Ready to work together?
          </h2>
        </BlurFade>

        <BlurFade delay={0.2} inView className="relative z-20">
          <p className="text-gray-400 text-sm md:text-base z-10 mt-4 mb-8 md:leading-7 text-center max-w-lg">
            I&apos;m open to full-time roles and freelance projects. If you&apos;re looking for someone to bring
            clarity, creativity, and clean code to your team — let&apos;s connect.
          </p>
        </BlurFade>

        <BlurFade delay={0.3} inView className="relative z-20">
          <div className="flex flex-col items-center justify-center gap-4">
            <p className="text-gray-500 text-xs sm:text-sm text-center">Let&apos;s build something great.</p>
            <Button
              beam
              onClick={() => window.open(LINKEDIN_URL, "_blank")}
              className="flex flex-row flex-shrink-0 items-center gap-2"
            >
              Get in touch
              <ArrowIcon className="w-4 h-4 stroke-2 stroke-white" />
            </Button>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
