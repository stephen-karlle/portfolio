"use client";

import { ChevronDown } from "@untitled-ui/icons-react";
import { motion } from "motion/react";

import { BlurFade } from "@/components/animations/blur-fade";
import { StarIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";

import { TESTIMONIALS } from "../constants/testimonials";
import { useTestimonialCarousel } from "../hooks/ui/useTestimonialCarousel";

import { TestimonialCard } from "./cards/testimonial-card";
import { CarouselSlide } from "./shared/carousel-slide";
import { Spotlight } from "./shared/spotlight";
import { SpotlightHaze } from "./shared/spotlight-haze";

export function TestimonialsSection() {
  const [sectionRef, isInView] = useInView<HTMLDivElement>();
  const {
    slides,
    index,
    activeIndex,
    x,
    position,
    wrapperRef,
    trackRef,
    goNext,
    goPrev,
    goToActive,
    goToIndex,
    handlePointerDown,
    handleClickCapture,
    handleDragStart,
    handleDragEnd,
  } = useTestimonialCarousel(TESTIMONIALS);

  return (
    <section
      id="testimonials"
      className="w-[calc(100%+2rem)] flex flex-col justify-center items-center z-10 relative mt-12 overflow-clip scroll-mt-4 pt-24 px-4 sm:px-6"
    >
      <div className="relative z-10 w-full flex flex-col items-center justify-center mb-20">
        <BlurFade delay={0} inView>
          <div className="flex flex-row items-center justify-center mb-4">
            <StarIcon className="w-4 h-4 stroke-2 stroke-sky-500" />
            <p className="text-gray-200 text-sm font-medium ml-2">Testimonials</p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <h2 className="text-4xl sm:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center leading-tight z-10 tracking-tight">
            What people say
          </h2>
        </BlurFade>

        <BlurFade delay={0.15} inView>
          <p className="text-gray-400 text-center text-sm md:text-base z-10 max-w-lg mt-2">
            A few words from the people I&apos;ve worked alongside, on what it&apos;s actually like to build something
            together.
          </p>
        </BlurFade>
      </div>

      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative w-full max-w-6xl"
      >
        <Spotlight />

        <div
          ref={wrapperRef}
          className="relative [perspective:1300px] w-full [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
        >
          <motion.ul
            ref={trackRef}
            style={{ x }}
            drag="x"
            dragElastic={0.15}
            dragMomentum={false}
            onPointerDown={handlePointerDown}
            onClickCapture={handleClickCapture}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            className="pointer-events-none flex w-max items-stretch gap-6 pb-4 pt-6 [transform-style:preserve-3d]"
          >
            {slides.map((testimonial, order) => (
              <CarouselSlide key={`${testimonial.id}-${order}`} order={order} position={position}>
                <TestimonialCard
                  testimonial={testimonial}
                  isActive={order === index}
                  onSelect={() => goToIndex(order)}
                />
              </CarouselSlide>
            ))}
          </motion.ul>
        </div>

        <SpotlightHaze />
      </motion.div>

      <div className="relative z-10 mt-20 flex items-center gap-5">
        <Button variant="secondary" onClick={goPrev} className="h-10 w-10 rounded-full !p-0">
          <span className="sr-only">Previous</span>
          <ChevronDown className="rotate-90" />
        </Button>
        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((testimonial, i) => (
            <button
              key={testimonial.id}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => goToActive(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? "w-6 bg-violet-500" : "w-1.5 bg-gray-800"
              }`}
            />
          ))}
        </div>
        <Button variant="secondary" onClick={goNext} className="h-10 w-10 rounded-full !p-0">
          <span className="sr-only">Next</span>
          <ChevronDown className="-rotate-90" />
        </Button>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-gray-900 relative z-10 px-4 py-2 mt-10 mb-24">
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
  );
}
