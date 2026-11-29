"use client"

import { ArrowIcon } from '@icons/index'
import { Particles } from '@components/effects/particles'
import { Meteors } from '@components/effects/meteor'
import Vignette from '@components/effects/vignette'
import Glows from '@components/effects/glows'
import Button from '@components/ui/button'
import { MagicCard } from '@components/effects/magic-card'
import { BlurFade } from '@components/animations/blur-fade'

const glows = [
  "absolute bottom-40 w-60 h-10 rounded-full blur-2xl opacity-40 bg-gradient-to-r from-violet-500 via-violet-400 to-violet-500 mix-blend-multiply",
  "absolute bottom-40 w-30 h-10 rounded-full blur-2xl opacity-40 bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600",
]

const Contact = () => {
  const behance = process.env.NEXT_PUBLIC_LINKEDIN || ""
  return (
    <section id="contact" className="w-full flex flex-col items-center justify-center py-20 md:py-40 overflow-clip px-4 rounded-lg relative max-w-4xl">
      <Meteors number={20} angle={75} />
      <Particles className="w-full h-full absolute opacity-30" size={0.5} />
      <Vignette top left right size="32" color=" from-primary to-transparent" className="z-40" />
      <Glows glows={glows} />

      <div className="w-full flex flex-col items-center justify-center z-40">
        <BlurFade delay={0} inView>
          <div className="flex flex-row items-center justify-center mb-4 mt-24">
            <ArrowIcon className="w-4 h-4 stroke-2 stroke-yellow-500 -rotate-45" />
            <p className="text-gray-200 text-sm font-medium ml-2">
              Connect
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <h2 className="text-5xl sm:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center leading-tight z-10 tracking-tight">
            Ready to work together?
          </h2>
        </BlurFade>

        <BlurFade delay={0.2} inView>
          <p className="text-gray-400 text-sm md:text-base z-10 mt-4 mb-8 md:leading-7 text-center max-w-lg">
            I&apos;m open to full-time roles and freelance projects. If you&apos;re looking for someone to bring clarity, creativity, and clean code to your team — let&apos;s connect.
          </p>
        </BlurFade>

        <BlurFade delay={0.3} inView>
          <MagicCard
            mode="orb"
            glowFrom="#8b5cf6"
            glowTo="#a855f7"
            glowSize={260}
            glowBlur={50}
            glowOpacity={0.18}
            className="rounded-2xl"
          >
            <div className="flex flex-col items-center justify-center gap-4 px-8 py-6 sm:px-12 sm:py-8 bg-[#070912]/95 rounded-2xl">
              <p className="text-gray-500 text-xs sm:text-sm text-center">
                Let&apos;s build something great.
              </p>
              <Button
                beam
                onClick={() => window.open(behance, "_blank")}
                className="flex flex-row flex-shrink-0 items-center gap-2"
              >
                Get in touch
                <ArrowIcon className="w-4 h-4 stroke-2 stroke-white" />
              </Button>
            </div>
          </MagicCard>
        </BlurFade>
      </div>
    </section>
  )
}

export default Contact
