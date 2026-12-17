import { BlurFade } from "@/components/animations/blur-fade";
import { StarIcon } from "@/components/icons";

import { TestimonialMarquee } from "./shared/testimonial-marquee";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-[calc(100%+2rem)] flex flex-col justify-center items-center z-10 relative mt-12 overflow-clip scroll-mt-4 pt-24 px-4 sm:px-6"
    >
      <span
        aria-hidden
        className="glow pointer-events-none absolute -top-10 left-1/2 h-[30rem] w-[56rem] -translate-x-1/2 opacity-18 [--glow:var(--color-light-deep)]"
      />
      <div className="relative z-10 w-full flex flex-col items-center justify-center mb-12">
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

      <BlurFade delay={0.2} inView className="relative flex w-full justify-center">
        <TestimonialMarquee />
      </BlurFade>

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
