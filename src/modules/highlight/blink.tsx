"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLayoutEffect, useRef } from "react"
import { motion } from "motion/react"

gsap.registerPlugin(ScrollTrigger)

const Blink = () => {
  const itemRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const item = itemRef.current

    if (!item) return

    const ctx = gsap.context(() => {
      const screen = item.querySelector("[data-screen]") as HTMLElement | null
      const connector = item.querySelector(
        "[data-connector]",
      ) as HTMLElement | null
      const node = item.querySelector("[data-node]") as HTMLElement | null
      const floating = gsap.utils.toArray<HTMLElement>(
        "[data-floating]",
        item,
      )

      if (!screen) return

      const direction = -1

      // Initial state
      gsap.set(screen, {
        opacity: 1,
        x: direction * 70,
        y: 30,
        rotateX: 52,
        rotateY: 8,
        rotateZ: -2,
        scale: 0.94,
        transformPerspective: 1800,
        transformOrigin: "center center",
      })

      if (connector) {
        gsap.set(connector, {
          scaleX: 0,
          transformOrigin: "right center",
        })
      }

      if (node) {
        gsap.set(node, {
          opacity: 0,
          scale: 0.4,
        })
      }

      gsap.set(floating, {
        opacity: 0,
        scale: 0.75,
      })

      // Entrance
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: "top 84%",
          once: true,
          invalidateOnRefresh: true,
        },
      })

      timeline.to(
        screen,
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotateX: 52,
          rotateY: 5,
          rotateZ: -1,
          scale: 1,
          duration: 1.1,
          ease: "expo.out",
        },
        0,
      )

      if (connector) {
        timeline.to(
          connector,
          {
            scaleX: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          0.3,
        )
      }

      if (node) {
        timeline.to(
          node,
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: "back.out(2)",
          },
          0.38,
        )
      }

      timeline.to(
        floating,
        {
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          duration: 0.5,
          ease: "back.out(1.7)",
        },
        0.48,
      )

      // Screen floating
      gsap.to(screen, {
        y: -6,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.5,
      })

      // Floating elements
      floating.forEach((element, index) => {
        gsap.to(element, {
          y: index % 2 === 0 ? -5 : 5,
          x: index % 2 === 0 ? 3 : -3,
          duration: 2.5 + index * 0.25,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.15,
        })
      })

      // Hover
      const handleEnter = () => {
        gsap.to(screen, {
          scale: 1.025,
          rotateX: 49,
          rotateY: 3,
          duration: 0.55,
          ease: "power3.out",
          overwrite: "auto",
        })

        gsap.to(floating, {
          y: "-=4",
          duration: 0.4,
          stagger: 0.04,
          ease: "power2.out",
          overwrite: false,
        })
      }

      const handleLeave = () => {
        gsap.to(screen, {
          scale: 1,
          rotateX: 52,
          rotateY: 5,
          duration: 0.65,
          ease: "power3.out",
          overwrite: "auto",
        })
      }

      item.addEventListener("mouseenter", handleEnter)
      item.addEventListener("mouseleave", handleLeave)

      return () => {
        item.removeEventListener("mouseenter", handleEnter)
        item.removeEventListener("mouseleave", handleLeave)
      }
    }, item)

    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={itemRef}
      className="
        relative
        min-h-[31rem]
        sm:min-h-[33rem]
        md:min-h-[35rem]
        lg:min-h-[37rem]
        [transform-style:preserve-3d]
      "
    >
      {/* Center Node */}
      <div
        data-node
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[44%]
          -translate-x-1/2
          -translate-y-1/2
          z-30
        "
      >
        <div className="relative flex items-center justify-center">
          <div
            className="
              absolute
              w-12
              h-12
              rounded-full
              bg-violet-500/10
              blur-xl
            "
          />

          <div
            className="
              relative
              w-2
              h-2
              sm:w-2.5
              sm:h-2.5
              rounded-full
              bg-violet-400
              ring-4
              ring-[#02050d]
              shadow-[0_0_30px_rgba(139,92,246,0.9)]
            "
          />
        </div>
      </div>

      {/* Connector */}
      <div
        data-connector
        className="
          pointer-events-none
          absolute
          top-[44%]
          right-[50%]
          h-px
          hidden
          md:block
          z-10
          w-[6rem]
          lg:w-[9rem]
        "
      >
        <div
          className="
            w-full
            h-full
            bg-gradient-to-r
            from-violet-500/0
            via-violet-400/50
            to-violet-500/0
          "
        />
      </div>

      {/* Screen */}
      <div
        data-screen
        className="
          absolute
          top-[44%]
          -translate-y-1/2
          left-0
          z-20
          w-[99%]
          sm:w-[94%]
          md:w-[73%]
          lg:w-[69%]
          xl:w-[67%]
          [transform-style:preserve-3d]
        "
      >
        {/* Shadow */}
        <div
          className="
            pointer-events-none
            absolute
            left-[8%]
            right-[8%]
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

        {/* Main Frame */}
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
              BLINK
            </div>
          </div>

          {/* Blink Application */}
          <div
            className="
              relative
              overflow-hidden
              rounded-xl
              aspect-[16/10]
              bg-[#070910]
            "
          >
            {/* Glow */}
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
                bg-violet-600/[0.08]
                blur-[80px]
              "
            />

            <div className="absolute inset-0 p-4 sm:p-7 pt-10 sm:pt-14">
              <div className="flex h-full gap-4 sm:gap-7">
                {/* Sidebar */}
                <div className="w-8 sm:w-14 shrink-0">
                  <div
                    className="
                      w-6
                      h-6
                      sm:w-9
                      sm:h-9
                      rounded-xl
                      bg-violet-500/15
                      border
                      border-violet-500/20
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-violet-400/70" />
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="h-1 w-8 rounded-full bg-gray-700" />
                    <div className="h-1 w-6 rounded-full bg-gray-900" />
                    <div className="h-1 w-9 rounded-full bg-gray-900" />
                    <div className="h-1 w-7 rounded-full bg-gray-900" />
                  </div>
                </div>

                {/* Main */}
                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="h-2 sm:h-2.5 w-24 sm:w-36 rounded-full bg-gray-700" />
                      <div className="mt-2 h-1 w-16 sm:w-24 rounded-full bg-gray-900" />
                    </div>

                    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border border-gray-800 bg-gray-900" />
                  </div>

                  {/* Report cards */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-6 sm:mt-8">
                    <div
                      className="
                        h-16
                        sm:h-24
                        rounded-xl
                        border
                        border-gray-800
                        bg-gray-900/50
                        p-3
                      "
                    >
                      <div className="h-1.5 w-12 rounded-full bg-gray-700" />
                      <div className="mt-4 h-1 w-16 rounded-full bg-gray-900" />
                      <div className="mt-2 h-1 w-10 rounded-full bg-gray-900" />
                    </div>

                    <div
                      className="
                        h-16
                        sm:h-24
                        rounded-xl
                        border
                        border-gray-800
                        bg-gray-900/50
                        p-3
                      "
                    >
                      <div className="h-1.5 w-14 rounded-full bg-gray-700" />
                      <div className="mt-4 h-1 w-12 rounded-full bg-gray-900" />
                      <div className="mt-2 h-1 w-16 rounded-full bg-gray-900" />
                    </div>
                  </div>

                  {/* Reports */}
                  <div
                    className="
                      mt-3
                      sm:mt-4
                      rounded-xl
                      border
                      border-gray-800
                      bg-gray-900/30
                      overflow-hidden
                    "
                  >
                    <div className="px-3 sm:px-4 py-2.5 border-b border-gray-800 flex justify-between">
                      <div className="h-1.5 w-16 sm:w-24 rounded-full bg-gray-800" />
                      <div className="h-1.5 w-8 rounded-full bg-gray-900" />
                    </div>

                    {[1, 2, 3].map((row) => (
                      <div
                        key={row}
                        className="
                          flex
                          items-center
                          justify-between
                          px-3
                          sm:px-4
                          py-2.5
                          sm:py-3
                          border-b
                          border-gray-800/60
                        "
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-md bg-gray-900 border border-gray-800" />

                          <div>
                            <div className="h-1.5 w-16 sm:w-24 rounded-full bg-gray-800" />
                            <div className="mt-1.5 h-1 w-10 sm:w-14 rounded-full bg-gray-900" />
                          </div>
                        </div>

                        <div className="w-8 sm:w-12 h-4 rounded-full bg-violet-500/10 border border-violet-500/10" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Shine */}
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                bg-gradient-to-br
                from-white/[0.06]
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

        {/* Floating technology */}
        <div
          data-floating
          className="
            absolute
            -top-5
            sm:-top-7
            right-1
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
          <span className="text-[7px] sm:text-[9px] font-mono text-gray-500">
            Next.js
          </span>
        </div>

        {/* Floating result */}
        <div
          data-floating
          className="
            absolute
            bottom-0
            sm:bottom-4
            right-1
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
            Secure reporting system
          </span>
        </div>

        {/* Floating square */}
        <div
          data-floating
          className="
            absolute
            -bottom-4
            sm:-bottom-5
            left-5
            sm:left-10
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

        {/* Floating dot */}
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

      {/* Desktop Story */}
      <motion.div
        initial={{
          opacity: 0,
          y: 24,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.35,
        }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          absolute
          top-[44%]
          -translate-y-1/2
          z-20
          hidden
          md:block
          right-0
          pl-4
          lg:pl-6
          w-[28%]
          lg:w-[30%]
        "
      >
        <span className="text-[10px] font-mono tracking-[0.3em] text-violet-400">
          01
        </span>

        <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-gray-600">
          Product · Security
        </p>

        <h3 className="mt-2 text-xl lg:text-2xl font-semibold tracking-tight text-gray-100">
          Blink
        </h3>

        <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
          A secure whistleblowing platform designed to make reporting
          sensitive issues simple, private, and accessible.
        </p>

        <div className="mt-4 flex gap-1.5 flex-wrap">
          {["Next.js", "TypeScript", "PostgreSQL"].map((technology) => (
            <span
              key={technology}
              className="
                rounded-full
                border
                border-gray-800
                bg-gray-950/70
                px-2
                py-1
                text-[8px]
                font-mono
                text-gray-500
              "
            >
              {technology}
            </span>
          ))}
        </div>

        <p className="mt-3 text-[10px] text-violet-400/80">
          Whistleblowing & reporting platform
        </p>
      </motion.div>

      {/* Mobile Story */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.25,
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          md:hidden
          absolute
          left-0
          right-0
          top-[calc(44%+11rem)]
          px-2
          z-20
        "
      >
        <div className="border-l border-violet-500/30 pl-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-violet-400">
              01
            </span>

            <span className="text-[8px] uppercase tracking-[0.16em] text-gray-600">
              Product · Security
            </span>
          </div>

          <h3 className="mt-1 text-lg font-semibold text-gray-100">
            Blink
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-gray-500 max-w-md">
            A secure whistleblowing platform designed around privacy,
            accessibility, and straightforward reporting.
          </p>

          <div className="mt-3 flex gap-1.5 flex-wrap">
            {["Next.js", "TypeScript", "PostgreSQL"].map((technology) => (
              <span
                key={technology}
                className="
                  rounded-full
                  border
                  border-gray-800
                  bg-gray-950/70
                  px-2
                  py-1
                  text-[7px]
                  font-mono
                  text-gray-600
                "
              >
                {technology}
              </span>
            ))}
          </div>

          <p className="mt-2 text-[9px] text-violet-400/70">
            Whistleblowing & reporting platform
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Blink