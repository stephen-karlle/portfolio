import { BlurFade } from "@/components/animations/blur-fade";
import { StarIcon } from "@/components/icons";

import { ReviewStage } from "./review-stage";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-[calc(100%+2rem)] flex flex-col justify-center items-center z-10 relative mt-12 pt-24 overflow-clip scroll-mt-4 px-4 sm:px-6"
    >
      <div className="w-full flex flex-col items-center justify-center mb-6">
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

      <ReviewStage />

      <div className="flex items-center gap-2 rounded-full border border-gray-900 relative z-20 px-4 py-2 mt-10 mb-24">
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
