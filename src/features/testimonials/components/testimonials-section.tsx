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

export function TestimonialsSection() {
  const [sectionRef, isInView] = useInView<HTMLDivElement>();
  const {
    slides,
    index,
    activeIndex,
    x,
    wrapperRef,
    trackRef,
    goNext,
    goPrev,
    goToActive,
    handleDragStart,
    handleDragEnd,
  } = useTestimonialCarousel(TESTIMONIALS);

  return (
    <section
      id="testimonials"
      className="w-full flex flex-col justify-center items-center z-10 max-w-4xl relative mt-40 px-4 sm:px-6"
    >
      <div className="w-full flex flex-col items-center justify-center mb-12">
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
        initial={{
          opacity: 0,
          y: 24,
        }}
        animate={
          isInView
            ? {
                opacity: 1,
                y: 0,
              }
            : {}
        }
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="relative w-full flex items-center justify-center gap-4"
      >
        <Button
          variant="secondary"
          onClick={goPrev}
          className="hidden md:flex flex-shrink-0 !p-0 w-10 h-10 items-center justify-center rounded-full"
        >
          <span className="sr-only">Previous</span>

          <ChevronDown className="rotate-90" />
        </Button>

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
              <div key={`${testimonial.id}-${i}`} data-slide className="w-[19rem] sm:w-[24rem] flex-shrink-0">
                <TestimonialCard testimonial={testimonial} isActive={i === index} />
              </div>
            ))}
          </motion.div>
        </div>

        <Button
          variant="secondary"
          onClick={goNext}
          className="hidden md:flex flex-shrink-0 !p-0 w-10 h-10 items-center justify-center rounded-full"
        >
          <span className="sr-only">Next</span>

          <ChevronDown className="-rotate-90" />
        </Button>
      </motion.div>

      <div className="flex items-center gap-2 mt-6">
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
  );
}
