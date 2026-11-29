"use client"

import { ArrowIcon, CheckIcon, CopyIcon, DownloadIcon, SparklesIcon } from "@icons/index";
import { RotatingText } from "@components/animations/rotating-text";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import GridLines from "@components/effects/grid-lines";
import Glows from "@components/effects/glows";
import Button from "@components/ui/button";
import Link from "next/link";
import SpinningBorder from "@components/animations/spinning-border";
import Vignette from "@components/effects/vignette";
import Compass from "@modules/hero/compass";
import { BlurFade } from "@components/animations/blur-fade";
import { Particles } from "@components/effects/particles";

const squares: Array<[x: number, y: number]> = [[4, 4],[5, 1],[8, 2],[5, 3],[5, 5],[10, 10],[12, 15],[15, 10],[10, 15],];
const glows = [
  'absolute -top-10 right-80 w-[20rem] h-40 rounded-full blur-3xl opacity-20 bg-gradient-to-r from-purple-500 via-purple-400 to-purple-500',
  'absolute -top-24 left-0 w-24 h-40 rounded-full blur-3xl opacity-20 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500',
  'absolute -top-40 left-48 w-48 h-40 rounded-full blur-3xl opacity-50 bg-gradient-to-r from-violet-500 via-violet-400 to-violet-500',
  'absolute top-24 left-100 w-24 h-80 rotate-45 rounded-full blur-3xl opacity-30 bg-gradient-to-r from-indigo-600 via-indigo-400 to-indigo-600',
  'absolute -top-20 -right-20 w-[32rem] h-40 rounded-full blur-3xl opacity-20 bg-gradient-to-r from-indigo-500 via-indigo-400 to-indigo-500',
];

const Hero = () => {

  const [isCopied, setIsCopied] = useState(false);
  const [showScroll, setShowScroll] = useState(true);
  const email = process.env.NEXT_PUBLIC_EMAIL || "karlledstephen@gmail.com"
  const linkedIn = process.env.NEXT_PUBLIC_LINKEDIN || ""
  const cv = process.env.NEXT_PUBLIC_CV || ""

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  }

  const handleDownload = () => {
    window.open(cv, '_blank')
  };

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY < 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <section className="w-full flex flex-col justify-center items-center pt-16 sm:pt-20 relative z-20 px-4 sm:px-6">
        <Particles
          className="absolute inset-0 z-0 pointer-events-none"
          quantity={40}
          size={0.4}
          color="#8b5cf6"
          staticity={80}
          ease={80}
        />
        <div className="pointer-events-none flex absolute w-full h-full max-w-5xl items-center justify-center">
          <Glows glows={glows} />
        </div>

        <GridLines className="[mask-image:linear-gradient(to_bottom_left,white,transparent,transparent)] h-[50rem] z-0 absolute -top-20" squares={squares} />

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
              words={["Full-Stack Developer", "UI/UX Designer", "Software Engineer", "Graphic Designer"]}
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
            <Button onClick={handleDownload} beam>
              <DownloadIcon className="w-4 h-4 stroke-[2.5] stroke-white" />
              <span className="hidden xs:inline">Download</span> CV
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.open(linkedIn, '_blank')}
            >
              LinkedIn
              <ArrowIcon className="w-4 h-4 stroke-[2.5] stroke-white" />
            </Button>
          </div>
        </BlurFade>

        <BlurFade delay={0.4} inView>
          <div className="z-10 flex items-center justify-center gap-2 mt-8">
            <button
              onClick={handleCopy}
              type="button"
              className="flex flex-row items-center justify-center gap-2 cursor-copy"
            >
              {isCopied
                ? <CheckIcon className="w-4 h-4 stroke-[2.5] stroke-gray-400" />
                : <CopyIcon className="w-4 h-4 stroke-[2.5] stroke-gray-400" />
              }
              <p className="text-gray-400 text-xs sm:text-sm tracking-wide font-mono truncate max-w-[200px] sm:max-w-none">
                {email}
              </p>
            </button>
          </div>
        </BlurFade>
      </section>
      <section className="w-full flex flex-col justify-center items-center max-w-4xl z-10 -mt-20">

        <div className="w-full h-80 overflow-clip relative mt-10 flex items-center justify-center ">
          <Vignette top left right size="32" color=" from-primary to-transparent" className="z-20" />
          <Vignette bottom size="60" color=" from-primary to-transparent" className="z-20" />
          <Glows glows={glows} />

          <div className="w-full h-full flex items-center justify-center perspective-[2000px] absolute -top-[24rem]">
            <div className="w-[700px] h-[700px] absolute rotate-x-60 flex items-start justify-center scale-200">
              <Compass />
            </div>
          </div>

          <AnimatePresence>
            {showScroll && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-6 z-30 flex flex-col items-center gap-2"
              >
                <div className="w-5 h-8 rounded-full border border-gray-600 flex items-start justify-center p-1.5">
                  <motion.div
                    animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-1 h-1 rounded-full bg-gray-400"
                  />
                </div>
                <span className="text-gray-600 text-[9px] font-mono uppercase tracking-widest">scroll</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}

export default Hero
