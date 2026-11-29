"use client"

import { testimonials } from "@data/testimonials"
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import {
  motion,
  useMotionValue,
  animate,
  type AnimationPlaybackControls,
  type PanInfo,
} from "motion/react"
import { useInView } from "@hooks/useInView"
import Button from "@components/ui/button"
import TestimonialSlide from "./testimonial-slide"
import { ChevronDown } from "@untitled-ui/icons-react"
import { StarIcon } from "@icons"
import { BlurFade } from "@components/animations/blur-fade"

const PAD = 2

const TRANSITION_S = 0.8
const EASE: [number, number, number, number] = [0.65, 0, 0.35, 1]

const DRAG_THRESHOLD_PX = 80
const DRAG_THRESHOLD_VELOCITY = 300

const Testimonials = () => {
  const count = testimonials.length

  const slides = [
    ...testimonials.slice(count - PAD),
    ...testimonials,
    ...testimonials.slice(0, PAD),
  ]

  const [sectionRef, inView] = useInView<HTMLDivElement>()

  const wrapperRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<AnimationPlaybackControls | null>(null)

  const indexRef = useRef(PAD)

  const [index, setIndex] = useState(PAD)

  const x = useMotionValue(0)

  const activeIndex =
    ((index - PAD) % count + count) % count

  const centerOf = useCallback((targetIndex: number) => {
    const wrapper = wrapperRef.current
    const track = trackRef.current

    if (!wrapper || !track) return 0

    const slideEl = track.children[targetIndex] as HTMLElement | undefined

    if (!slideEl) return 0

    const slideCenter =
      slideEl.offsetLeft + slideEl.offsetWidth / 2

    return wrapper.offsetWidth / 2 - slideCenter
  }, [])

  const goToIndex = useCallback(
    (target: number, animated = true) => {
      controlsRef.current?.stop()

      indexRef.current = target
      setIndex(target)

      const destination = centerOf(target)

      const settleIfClone = () => {
        if (target >= PAD && target < PAD + count) {
          return
        }

        const real =
          PAD + (((target - PAD) % count) + count) % count

        indexRef.current = real
        setIndex(real)

        x.set(centerOf(real))
      }

      if (!animated) {
        x.set(destination)
        settleIfClone()
        return
      }

      controlsRef.current = animate(x, destination, {
        duration: TRANSITION_S,
        ease: EASE,
        onComplete: settleIfClone,
      })
    },
    [centerOf, count, x]
  )

  const goNext = useCallback(() => {
    goToIndex(indexRef.current + 1)
  }, [goToIndex])

  const goPrev = useCallback(() => {
    goToIndex(indexRef.current - 1)
  }, [goToIndex])

  const goToActive = useCallback(
    (i: number) => {
      goToIndex(i + PAD)
    },
    [goToIndex]
  )

  useLayoutEffect(() => {
    x.set(centerOf(indexRef.current))
  }, [centerOf, x])

  useEffect(() => {
    const wrapper = wrapperRef.current

    if (!wrapper) return

    const observer = new ResizeObserver(() => {
      controlsRef.current?.stop()
      x.set(centerOf(indexRef.current))
    })

    observer.observe(wrapper)

    return () => observer.disconnect()
  }, [centerOf, x])

  useEffect(() => {
    return () => {
      controlsRef.current?.stop()
    }
  }, [])

  const handleDragStart = () => {
    controlsRef.current?.stop()
  }

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (
      info.offset.x < -DRAG_THRESHOLD_PX ||
      info.velocity.x < -DRAG_THRESHOLD_VELOCITY
    ) {
      goNext()
      return
    }

    if (
      info.offset.x > DRAG_THRESHOLD_PX ||
      info.velocity.x > DRAG_THRESHOLD_VELOCITY
    ) {
      goPrev()
      return
    }

    goToIndex(indexRef.current)
  }

  return (
    <section
      id="testimonials"
      className="w-full flex flex-col justify-center items-center z-10 max-w-4xl relative mt-40 px-4 sm:px-6"
    >
      {/* Header */}
      <div className="w-full flex flex-col items-center justify-center mb-12">
        <BlurFade delay={0} inView>
          <div className="flex flex-row items-center justify-center mb-4">
            <StarIcon className="w-4 h-4 stroke-2 stroke-sky-500" />
            <p className="text-gray-200 text-sm font-medium ml-2">
              Testimonials
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <h2 className="text-4xl sm:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center leading-tight z-10 tracking-tight">
            What people say
          </h2>
        </BlurFade>

        <BlurFade delay={0.15} inView>
          <p className="text-gray-400 text-center text-sm md:text-base z-10 max-w-lg mt-2">
            A few words from the people I&apos;ve worked alongside, on what
            it&apos;s actually like to build something together.
          </p>
        </BlurFade>
      </div>

      {/* Carousel */}
      <motion.div
        ref={sectionRef}
        initial={{
          opacity: 0,
          y: 24,
          filter: "blur(8px)",
        }}
        animate={
          inView
            ? {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }
            : {}
        }
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="relative w-full flex items-center justify-center gap-4"
      >
        {/* Previous */}
        <Button
          variant="secondary"
          onClick={goPrev}
          className="hidden md:flex flex-shrink-0 !p-0 w-10 h-10 items-center justify-center rounded-full"
        >
          <span className="sr-only">Previous</span>

          <ChevronDown className="rotate-90" />
        </Button>

        {/* Viewport */}
        <div
          ref={wrapperRef}
          className="relative w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <motion.div
            ref={trackRef}
            style={{ x }}
            drag="x"
            dragElastic={0.15}
            dragMomentum={false}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            className="flex gap-6 cursor-grab active:cursor-grabbing"
          >
            {slides.map((testimonial, i) => (
              <div
                key={`${testimonial.id}-${i}`}
                data-slide
                className="w-[19rem] sm:w-[24rem] flex-shrink-0"
              >
                <TestimonialSlide
                  testimonial={testimonial}
                  active={i === index}
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Next */}
        <Button
          variant="secondary"
          onClick={goNext}
          className="hidden md:flex flex-shrink-0 !p-0 w-10 h-10 items-center justify-center rounded-full"
        >
          <span className="sr-only">Next</span>

          <ChevronDown className="-rotate-90" />
        </Button>
      </motion.div>

      {/* Pagination */}
      <div className="flex items-center gap-2 mt-6">
        {testimonials.map((testimonial, i) => (
          <button
            key={testimonial.id}
            type="button"
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => goToActive(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex
                ? "w-6 bg-violet-500"
                : "w-1.5 bg-gray-800"
            }`}
          />
        ))}
      </div>

      {/* LinkedIn */}
      <div className="flex items-center gap-2 rounded-full border border-gray-900 px-4 py-2 mt-10 mb-24">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />

        <p className="text-gray-400 text-xs sm:text-sm">
          More recommendations on{" "}
          <a
            href="https://www.linkedin.com/in/stephen-karlle"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-200 hover:underline underline-offset-2"
          >
            LinkedIn
          </a>
        </p>
      </div>
    </section>
  )
}

export default Testimonials
