import { AnimatePresence, motion } from "motion/react";

import { ArrowIcon } from "@/components/icons";

import type { Testimonial } from "../../types/testimonial.types";

type ReviewQuoteProps = {
  testimonial: Testimonial;
};

export function ReviewQuote({ testimonial }: ReviewQuoteProps) {
  const { id, name, role, quote, date, linkedinUrl } = testimonial;

  return (
    <div
      aria-live="polite"
      className="relative z-20 flex h-[25rem] w-full max-w-3xl items-center px-2 justify-center sm:h-[21rem]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.figure
          key={id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <svg aria-hidden viewBox="0 0 36 28" className="h-6 w-8 fill-violet-500">
            <path d="M0 16C0 7 5 1 14 0v5c-4 1-6 4-6 7h6v16H0zM21 16c0-9 5-15 14-16v5c-4 1-6 4-6 7h6v16H21z" />
          </svg>
          <blockquote className="mt-5 line-clamp-6 text-base font-medium leading-7 tracking-tight text-gray-100 sm:line-clamp-4 sm:text-2xl sm:leading-10">
            {quote}
          </blockquote>
          <figcaption className="mt-5 text-sm leading-6 text-gray-400">
            <span className="font-semibold text-white">{name}</span>, {role}
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center justify-center gap-1.5 text-xs text-gray-500 underline-offset-4 outline-none hover:text-gray-200 focus-visible:underline"
            >
              Read it in full on LinkedIn, {date}
              <ArrowIcon className="h-3 w-3 stroke-current stroke-2" />
            </a>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </div>
  );
}
