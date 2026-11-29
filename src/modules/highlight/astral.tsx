"use client"

import gsap from "gsap"
import { useEffect, useRef } from "react"

type AstralProps = {
  index: number
}

export default function Astral({ index }: AstralProps) {
  const screenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const screen = screenRef.current

    if (!screen) return

    const ctx = gsap.context(() => {
      gsap.set(screen, {
        opacity: 1,
        x: -55,
        y: 40,
        rotateX: 50,
        rotateY: -8,
        rotateZ: 2,
        scale: 0.95,
        transformPerspective: 1800,
        transformOrigin: "center center",
      })

      gsap.to(screen, {
        opacity: 1,
        x: 0,
        y: 0,
        rotateX: 50,
        rotateY: -5,
        rotateZ: 0.5,
        scale: 1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: screen,
          start: "top 82%",
          once: true,
        },
      })

      gsap.to(screen, {
        y: -8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.4,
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
        left-0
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
      {/* FLOOR SHADOW */}
      <div
        className="
          pointer-events-none
          absolute
          left-[7%]
          right-[7%]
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

      {/* EXTRUSION */}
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

      {/* MAIN FRAME */}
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
        {/* BROWSER BAR */}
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
            ASTRAL
          </div>
        </div>

        {/* PAYROLL APPLICATION */}
        <div
          className="
            relative
            overflow-hidden
            rounded-xl
            aspect-[16/10]
            bg-[#070910]
          "
        >
          {/* GLOW */}
          <div
            className="
              absolute
              right-1/4
              top-1/3
              w-2/3
              h-2/3
              -translate-y-1/2
              rounded-full
              bg-violet-600/[0.065]
              blur-[90px]
            "
          />

          <div className="absolute inset-0 p-3 sm:p-5 pt-9 sm:pt-12">
            <div className="flex h-full gap-2 sm:gap-4">
              {/* SIDEBAR */}
              <aside
                className="
                  w-9
                  sm:w-14
                  lg:w-18
                  shrink-0
                  border-r
                  border-gray-800/70
                  pr-2
                  sm:pr-3
                "
              >
                <div
                  className="
                    w-5
                    h-5
                    sm:w-7
                    sm:h-7
                    rounded-lg
                    bg-violet-500/15
                    border
                    border-violet-500/20
                  "
                />

                <div className="mt-5 sm:mt-7 space-y-3">
                  <SidebarItem active />
                  <SidebarItem />
                  <SidebarItem />
                  <SidebarItem />
                  <SidebarItem />
                </div>
              </aside>

              {/* MAIN */}
              <main className="flex-1 min-w-0">
                {/* HEADER */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="h-2 sm:h-2.5 w-20 sm:w-32 rounded-full bg-gray-700" />

                    <div className="mt-2 h-1 w-12 sm:w-20 rounded-full bg-gray-900" />
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className="
                        w-5
                        h-5
                        sm:w-7
                        sm:h-7
                        rounded-full
                        border
                        border-gray-800
                        bg-gray-900
                      "
                    />

                    <div className="hidden sm:block">
                      <div className="h-1 w-12 rounded-full bg-gray-800" />
                      <div className="mt-1 h-0.5 w-8 rounded-full bg-gray-900" />
                    </div>
                  </div>
                </div>

                {/* PAYROLL STATS */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 mt-4 sm:mt-6">
                  <PayrollStat />
                  <PayrollStat />
                  <PayrollStat />
                </div>

                {/* PAYROLL OVERVIEW */}
                <div
                  className="
                    mt-2
                    sm:mt-3
                    grid
                    grid-cols-[1.4fr_0.8fr]
                    gap-2
                    sm:gap-3
                  "
                >
                  {/* CHART */}
                  <div
                    className="
                      rounded-lg
                      border
                      border-gray-800
                      bg-gray-900/30
                      p-2
                      sm:p-3
                    "
                  >
                    <div className="flex justify-between items-center">
                      <div className="h-1 sm:h-1.5 w-12 sm:w-20 rounded-full bg-gray-700" />

                      <div className="h-1 w-6 sm:w-10 rounded-full bg-gray-900" />
                    </div>

                    <div
                      className="
                        mt-4
                        sm:mt-6
                        h-20
                        sm:h-28
                        flex
                        items-end
                        gap-1
                        sm:gap-1.5
                      "
                    >
                      <ChartBar height="35%" />
                      <ChartBar height="52%" />
                      <ChartBar height="42%" />
                      <ChartBar height="68%" />
                      <ChartBar height="58%" />
                      <ChartBar height="82%" />
                      <ChartBar height="72%" />
                      <ChartBar height="94%" />
                    </div>
                  </div>

                  {/* PAYROLL SUMMARY */}
                  <div
                    className="
                      rounded-lg
                      border
                      border-gray-800
                      bg-gray-900/30
                      p-2
                      sm:p-3
                    "
                  >
                    <div className="h-1 sm:h-1.5 w-10 sm:w-16 rounded-full bg-gray-700" />

                    <div className="mt-4 sm:mt-5 space-y-3">
                      <SummaryRow />
                      <SummaryRow />
                      <SummaryRow />
                    </div>
                  </div>
                </div>

                {/* EMPLOYEE PAYROLL */}
                <div
                  className="
                    mt-2
                    sm:mt-3
                    rounded-lg
                    border
                    border-gray-800
                    bg-gray-900/30
                    overflow-hidden
                  "
                >
                  <div
                    className="
                      grid
                      grid-cols-[1.5fr_0.8fr_0.8fr_0.6fr]
                      gap-2
                      px-2
                      sm:px-3
                      py-2
                      border-b
                      border-gray-800
                    "
                  >
                    <div className="h-1 sm:h-1.5 w-12 sm:w-20 rounded-full bg-gray-700" />
                    <div className="h-1 sm:h-1.5 w-8 sm:w-12 rounded-full bg-gray-800" />
                    <div className="h-1 sm:h-1.5 w-8 sm:w-12 rounded-full bg-gray-800" />
                    <div className="h-1 sm:h-1.5 w-6 sm:w-10 rounded-full bg-gray-800" />
                  </div>

                  <EmployeeRow active />
                  <EmployeeRow />
                  <EmployeeRow />
                </div>
              </main>
            </div>
          </div>

          {/* SHINE */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-br
              from-white/[0.055]
              via-transparent
              to-transparent
            "
          />

          {/* VIGNETTE */}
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

        {/* FRAME GLOW */}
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

      {/* FLOATING PAYROLL LABEL */}
      <div
        data-floating
        className="
          absolute
          -top-5
          sm:-top-7
          right-2
          sm:-right-5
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
          PAYROLL MANAGEMENT
        </span>
      </div>

      {/* FLOATING RESULT */}
      <div
        data-floating
        className="
          absolute
          -bottom-1
          sm:bottom-4
          right-2
          sm:-right-8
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
          PAYROLL · EMPLOYEES · REPORTS
        </span>
      </div>

      {/* FLOATING SQUARE */}
      <div
        data-floating
        className="
          absolute
          -bottom-4
          sm:-bottom-5
          left-4
          sm:left-8
          z-50
          w-6
          h-6
          sm:w-8
          sm:h-8
          rounded-lg
          border
          border-violet-500/20
          bg-violet-500/[0.06]
          backdrop-blur-xl
        "
      />

      {/* FLOATING DOT */}
      <div
        data-floating
        className="
          absolute
          top-1/2
          -left-4
          sm:-left-7
          z-50
          w-1.5
          h-1.5
          sm:w-2
          sm:h-2
          rounded-full
          bg-violet-400
          shadow-[0_0_20px_rgba(139,92,246,0.8)]
        "
      />
    </div>
  )
}

function SidebarItem({ active = false }: { active?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`
          w-2
          h-2
          rounded
          ${
            active
              ? "bg-violet-400/60"
              : "bg-gray-800"
          }
        `}
      />

      <div
        className={`
          hidden
          sm:block
          h-1
          rounded-full
          ${
            active
              ? "w-8 bg-gray-700"
              : "w-6 bg-gray-900"
          }
        `}
      />
    </div>
  )
}

function PayrollStat() {
  return (
    <div
      className="
        rounded-lg
        border
        border-gray-800
        bg-gray-900/40
        p-2
        sm:p-3
      "
    >
      <div className="h-1 sm:h-1.5 w-8 sm:w-12 rounded-full bg-gray-800" />

      <div className="mt-2 h-2 sm:h-3 w-10 sm:w-16 rounded-full bg-gray-600" />

      <div className="mt-1 h-0.5 sm:h-1 w-6 sm:w-10 rounded-full bg-gray-900" />
    </div>
  )
}

function SummaryRow() {
  return (
    <div className="flex items-center justify-between">
      <div className="h-1 sm:h-1.5 w-8 sm:w-14 rounded-full bg-gray-800" />

      <div className="h-1 sm:h-1.5 w-7 sm:w-10 rounded-full bg-violet-500/25" />
    </div>
  )
}

function ChartBar({ height }: { height: string }) {
  return (
    <div
      className="
        flex-1
        rounded-t
        bg-violet-500/30
      "
      style={{ height }}
    />
  )
}

function EmployeeRow({ active = false }: { active?: boolean }) {
  return (
    <div
      className="
        grid
        grid-cols-[1.5fr_0.8fr_0.8fr_0.6fr]
        gap-2
        items-center
        px-2
        sm:px-3
        py-2
        border-b
        border-gray-800/70
        last:border-b-0
      "
    >
      <div className="flex items-center gap-1.5 sm:gap-2">
        <div
          className={`
            w-4
            h-4
            sm:w-6
            sm:h-6
            rounded-full
            border
            ${
              active
                ? "border-violet-500/20 bg-violet-500/10"
                : "border-gray-800 bg-gray-900"
            }
          `}
        />

        <div className="hidden sm:block">
          <div className="h-1 sm:h-1.5 w-12 sm:w-20 rounded-full bg-gray-700" />

          <div className="mt-1 h-0.5 sm:h-1 w-8 sm:w-12 rounded-full bg-gray-900" />
        </div>
      </div>

      <div className="h-1 sm:h-1.5 w-8 sm:w-12 rounded-full bg-gray-800" />

      <div className="h-1 sm:h-1.5 w-8 sm:w-12 rounded-full bg-gray-800" />

      <div className="flex justify-end">
        <div
          className={`
            w-2
            h-2
            rounded-full
            ${
              active
                ? "bg-violet-400/50"
                : "bg-gray-800"
            }
          `}
        />
      </div>
    </div>
  )
}