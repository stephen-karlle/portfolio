"use client"

import gsap from "gsap"
import { useEffect, useRef } from "react"

type ChronoProps = {
  index: number
}

export default function Chrono({ index }: ChronoProps) {
  const screenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const screen = screenRef.current

    if (!screen) return

    const ctx = gsap.context(() => {
      gsap.set(screen, {
        opacity: 1,
        x: 60,
        y: 25,
        rotateX: 52,
        rotateY: 6,
        rotateZ: -1.5,
        scale: 0.94,
        transformPerspective: 1800,
        transformOrigin: "center center",
      })

      gsap.to(screen, {
        x: 0,
        y: 0,
        rotateX: 52,
        rotateY: 4,
        rotateZ: -0.5,
        scale: 1,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: screen,
          start: "top 82%",
          once: true,
        },
      })

      gsap.to(screen, {
        y: -6,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.3,
      })
    }, screen)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={screenRef}
      data-screen
      className="
        absolute
        top-1/2
        right-0
        -translate-y-1/2
        z-20
        w-[98%]
        sm:w-[94%]
        md:w-[76%]
        lg:w-[72%]
        xl:w-[70%]
        [transform-style:preserve-3d]
      "
    >
      {/* Shadow */}
      <div
        className="
          pointer-events-none
          absolute
          left-[6%]
          right-[6%]
          -bottom-12
          h-16
          rounded-[50%]
          bg-black/80
          blur-3xl
        "
        style={{
          transform: "translateZ(-120px) rotateX(70deg)",
        }}
      />

      {/* Back extrusion */}
      <div
        className="
          absolute
          inset-0
          rounded-2xl
          border
          border-gray-800
          bg-[#070910]
        "
        style={{
          transform: "translateZ(-55px) translateY(34px)",
        }}
      />

      {/* Middle extrusion */}
      <div
        className="
          absolute
          inset-0
          rounded-2xl
          border
          border-gray-800
          bg-[#090c14]
        "
        style={{
          transform: "translateZ(-35px) translateY(23px)",
        }}
      />

      {/* Front extrusion */}
      <div
        className="
          absolute
          inset-0
          rounded-2xl
          border
          border-gray-700
          bg-[#0b0e17]
        "
        style={{
          transform: "translateZ(-18px) translateY(12px)",
        }}
      />

      {/* Main frame */}
      <div
        className="
          relative
          rounded-2xl
          border
          border-gray-700/80
          bg-[#090c14]
          p-1.5
          shadow-[0_45px_100px_rgba(0,0,0,0.75)]
        "
        style={{
          transform: "translateZ(30px)",
        }}
      >
        {/* Browser */}
        <div
          className="
            absolute
            left-1.5
            right-1.5
            top-1.5
            z-20
            h-7
            sm:h-8
            rounded-t-xl
            border-b
            border-gray-800
            bg-[#0b0e16]/95
            backdrop-blur-xl
            flex
            items-center
            px-2
            sm:px-3
          "
        >
          <div className="flex gap-1 sm:gap-1.5">
            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-gray-700" />
            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-gray-700" />
            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-gray-700" />
          </div>

          <div
            className="
              absolute
              left-1/2
              -translate-x-1/2
              text-[6px]
              sm:text-[7px]
              text-gray-700
              font-mono
            "
          >
            CHRONO
          </div>
        </div>

        {/* Application */}
        <div
          className="
            relative
            overflow-hidden
            rounded-xl
            aspect-[16/10]
            bg-[#070910]
          "
        >
          {/* Ambient glow */}
          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-2/3
              h-2/3
              rounded-full
              bg-blue-600/[0.07]
              blur-[80px]
            "
          />

          <div className="absolute inset-0 p-3 sm:p-5 pt-9 sm:pt-12">
            <div className="flex h-full gap-2 sm:gap-4">
              {/* Sidebar */}
              <aside
                className="
                  w-10
                  sm:w-16
                  lg:w-20
                  shrink-0
                  border-r
                  border-gray-800/70
                  pr-2
                  sm:pr-3
                "
              >
                {/* Logo */}
                <div
                  className="
                    w-5
                    h-5
                    sm:w-7
                    sm:h-7
                    rounded-lg
                    bg-blue-500/15
                    border
                    border-blue-500/20
                  "
                />

                {/* Navigation */}
                <div className="mt-5 sm:mt-7 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded bg-blue-400/50" />
                    <div className="hidden sm:block h-1 w-8 rounded-full bg-gray-700" />
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded bg-gray-800" />
                    <div className="hidden sm:block h-1 w-6 rounded-full bg-gray-900" />
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded bg-gray-800" />
                    <div className="hidden sm:block h-1 w-9 rounded-full bg-gray-900" />
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded bg-gray-800" />
                    <div className="hidden sm:block h-1 w-7 rounded-full bg-gray-900" />
                  </div>
                </div>
              </aside>

              {/* Main content */}
              <main className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-2 sm:h-2.5 w-20 sm:w-32 rounded-full bg-gray-700" />
                    <div className="mt-2 h-1 w-14 sm:w-24 rounded-full bg-gray-900" />
                  </div>

                  <div className="flex gap-2">
                    <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-lg bg-gray-900 border border-gray-800" />
                    <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-lg bg-gray-900 border border-gray-800" />
                  </div>
                </div>

                {/* Board */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-5 sm:mt-7 h-[72%]">
                  {/* To Do */}
                  <div className="rounded-lg border border-gray-800 bg-gray-900/30 p-2 sm:p-3">
                    <div className="flex items-center justify-between">
                      <div className="h-1 sm:h-1.5 w-10 sm:w-16 rounded-full bg-gray-700" />
                      <div className="w-2 h-2 rounded-full bg-gray-800" />
                    </div>

                    <div className="mt-3 space-y-2">
                      <TaskCard />
                      <TaskCard />
                      <TaskCard />
                    </div>
                  </div>

                  {/* In Progress */}
                  <div className="rounded-lg border border-gray-800 bg-gray-900/30 p-2 sm:p-3">
                    <div className="flex items-center justify-between">
                      <div className="h-1 sm:h-1.5 w-12 sm:w-20 rounded-full bg-gray-700" />
                      <div className="w-2 h-2 rounded-full bg-blue-400/50" />
                    </div>

                    <div className="mt-3 space-y-2">
                      <TaskCard active />
                      <TaskCard />
                    </div>
                  </div>

                  {/* Done */}
                  <div className="rounded-lg border border-gray-800 bg-gray-900/30 p-2 sm:p-3">
                    <div className="flex items-center justify-between">
                      <div className="h-1 sm:h-1.5 w-8 sm:w-14 rounded-full bg-gray-700" />
                      <div className="w-2 h-2 rounded-full bg-emerald-400/40" />
                    </div>

                    <div className="mt-3 space-y-2">
                      <TaskCard done />
                      <TaskCard done />
                    </div>
                  </div>
                </div>
              </main>
            </div>
          </div>

          {/* Shine */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-br
              from-white/[0.05]
              via-transparent
              to-transparent
            "
          />

          {/* Vignette */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-black/40
              via-transparent
              to-transparent
            "
          />
        </div>

        {/* Frame glow */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-2xl
            ring-1
            ring-inset
            ring-white/[0.05]
          "
        />
      </div>

      {/* Floating Jira-style label */}
      <div
        data-floating
        className="
          absolute
          -top-5
          sm:-top-7
          left-2
          sm:-left-5
          z-50
          rounded-lg
          sm:rounded-xl
          border
          border-gray-800
          bg-gray-950/90
          backdrop-blur-xl
          px-2
          py-1.5
          sm:px-3
          sm:py-2
          shadow-2xl
        "
      >
        <span className="text-[7px] sm:text-[9px] font-mono text-gray-500 whitespace-nowrap">
          PROJECT MANAGEMENT
        </span>
      </div>

      {/* Floating result */}
      <div
        data-floating
        className="
          absolute
          -bottom-1
          sm:bottom-4
          left-2
          sm:-left-8
          z-50
          rounded-lg
          sm:rounded-xl
          border
          border-gray-800
          bg-gray-950/90
          backdrop-blur-xl
          px-2
          py-1.5
          sm:px-3
          sm:py-2
          shadow-2xl
        "
      >
        <span className="text-[7px] sm:text-[9px] text-gray-500 whitespace-nowrap">
          TASKS · SPRINTS · TEAMS
        </span>
      </div>

      {/* Floating square */}
      <div
        data-floating
        className="
          absolute
          -bottom-4
          sm:-bottom-5
          right-4
          sm:right-8
          z-50
          w-6
          h-6
          sm:w-8
          sm:h-8
          rounded-lg
          border
          border-blue-500/20
          bg-blue-500/[0.06]
          backdrop-blur-xl
        "
      />

      {/* Floating dot */}
      <div
        data-floating
        className="
          absolute
          top-1/2
          -right-4
          sm:-right-7
          z-50
          w-1.5
          h-1.5
          sm:w-2
          sm:h-2
          rounded-full
          bg-blue-400
          shadow-[0_0_20px_rgba(96,165,250,0.8)]
        "
      />
    </div>
  )
}

function TaskCard({
  active = false,
  done = false,
}: {
  active?: boolean
  done?: boolean
}) {
  return (
    <div
      className="
        rounded-md
        border
        border-gray-800
        bg-gray-950/70
        p-1.5
        sm:p-2
      "
    >
      <div className="h-1 sm:h-1.5 w-[75%] rounded-full bg-gray-700" />

      <div className="mt-2 flex items-center justify-between">
        <div
          className={`w-1.5 h-1.5 rounded-full ${
            done
              ? "bg-emerald-400/50"
              : active
                ? "bg-blue-400/50"
                : "bg-gray-800"
          }`}
        />

        <div className="w-3 h-1 rounded-full bg-gray-900" />
      </div>
    </div>
  )
}