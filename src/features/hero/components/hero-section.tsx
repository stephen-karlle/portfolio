"use client";

import Link from "next/link";

import { BlurFade } from "@/components/animations/blur-fade";
import { RotatingText } from "@/components/animations/rotating-text";
import { SpinningBorder } from "@/components/animations/spinning-border";
import { Glows } from "@/components/effects/glows";
import { GridLines } from "@/components/effects/grid-lines";
import { Particles } from "@/components/effects/particles";
import { Vignette } from "@/components/effects/vignette";
import { ArrowIcon, DownloadIcon, SparklesIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

import { HERO_GLOWS, HERO_SQUARES } from "../constants/hero-background";
import { CONTACT_EMAIL, CV_URL, LINKEDIN_URL, ROLES } from "../constants/profile";

import { Compass } from "./shared/compass";
import { CopyEmailButton } from "./shared/copy-email-button";
import { ScrollHint } from "./shared/scroll-hint";

export function HeroSection() {
  return (
    <>
      <section className="w-full flex flex-col justify-center items-center pt-16 sm:pt-20 relative z-20 px-4 sm:px-6">
        <Particles
          className="absolute inset-0 z-0 pointer-events-none"
          quantity={40}
          size={0.4}
          color="#4a7dff"
          staticity={80}
          ease={80}
        />
        <div className="pointer-events-none flex absolute w-full h-full max-w-5xl items-center justify-center">
          <Glows glows={HERO_GLOWS} />
        </div>

        <GridLines
          className="[mask-image:linear-gradient(to_bottom_left,white,transparent,transparent)] h-[50rem] z-0 absolute -top-20"
          squares={HERO_SQUARES}
        />

        <BlurFade delay={0} inView>
          <div className="p-2 flex items-center justify-center bg-gradient-to-r from-gray-900 to-transparent rounded-full mb-4">
            <span className="relative inline-flex overflow-hidden rounded-full p-[1px]">
              <SpinningBorder />
              <p className="relative inline-flex h-full w-full items-center justify-center rounded-full bg-primary px-3 py-1 font-normal text-xs md:text-sm text-white">
                <SparklesIcon className="w-4 h-4 fill-gray-200 inline mr-1" />
                Working at{" "}
                <Link
                  href="https://radixsys.com/"
                  className="font-medium ml-1 hover:underline underline-offset-2 decoration-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Radix Systems Services Corporation
                </Link>
              </p>
            </span>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-center leading-tight z-10 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300">
              Stephen Karlle
            </span>
            <br />
            <RotatingText
              className="bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 -mt-2"
              words={ROLES}
            />
          </h1>
        </BlurFade>

        <BlurFade delay={0.2} inView>
          <p className="text-gray-400 text-center text-sm sm:text-base max-w-sm sm:max-w-none mt-2">
            a developer with a passion for utilizing modern technologies.
            <span className="inline sm:block">and developing solutions that make a difference.</span>
          </p>
        </BlurFade>

        <BlurFade delay={0.3} inView>
          <div className="z-10 flex items-center justify-center gap-3 sm:gap-4 mt-6 w-full sm:w-auto">
            <Button onClick={() => window.open(CV_URL, "_blank")} beam>
              <DownloadIcon className="w-4 h-4 stroke-[2.5] stroke-white" />
              <span className="hidden xs:inline">Download</span> CV
            </Button>
            <Button variant="secondary" onClick={() => window.open(LINKEDIN_URL, "_blank")}>
              LinkedIn
              <ArrowIcon className="w-4 h-4 stroke-[2.5] stroke-white" />
            </Button>
          </div>
        </BlurFade>

        <BlurFade delay={0.4} inView>
          <div className="z-10 flex items-center justify-center gap-2 mt-8">
            <CopyEmailButton email={CONTACT_EMAIL} />
          </div>
        </BlurFade>
      </section>
      <section className="w-full flex flex-col justify-center items-center max-w-4xl z-10 -mt-20">
        <div className="w-full h-80 overflow-clip relative mt-10 flex items-center justify-center ">
          <Vignette top left right size="32" color=" from-primary to-transparent" className="z-20" />
          <Vignette bottom size="60" color=" from-primary to-transparent" className="z-20" />
          <Glows glows={HERO_GLOWS} />

          <div className="w-full h-full flex items-center justify-center perspective-[2000px] absolute -top-[24rem]">
            <div className="w-[700px] h-[700px] absolute rotate-x-60 flex items-start justify-center scale-200">
              <Compass />
            </div>
          </div>

          <ScrollHint />
        </div>
      </section>
    </>
  );
}
