import { Testimonial } from "@data/testimonials"
import { motion } from "motion/react"
import Link from "next/link"

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

interface TestimonialSlideProps {
  testimonial: Testimonial
  active: boolean
}

const TestimonialSlide = ({ testimonial, active }: TestimonialSlideProps) => {
  return (
    <motion.div
      data-slide
      className="snap-center flex-shrink-0 w-[19rem] sm:w-[24rem]"
      animate={{
        opacity: active ? 1 : 0.3,
        scale: active ? 1 : 0.9,
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Link
        href={testimonial.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={testimonial.relationship}
        className="relative flex flex-col items-center text-center rounded-xl border border-gray-900 bg-secondary px-6 pt-10 pb-6 overflow-hidden hover:border-gray-800 transition-colors duration-300"
      >
        {/* Gradient top border accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

        {/* Spotlight */}
        {active && (
          <>
            <motion.div
              className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-40 h-72 blur-[60px] bg-violet-500/25"
              style={{ borderRadius: "50% / 30%" }}
              initial={{ opacity: 0, scaleX: 0.5 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <motion.div
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-48 blur-[40px] bg-violet-400/15"
              style={{ borderRadius: "50% / 20%" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            />
          </>
        )}

        <span
          aria-hidden
          className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 text-[7rem] leading-none font-serif text-gray-800 select-none"
        >
          &rdquo;
        </span>

        <figure className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center bg-violet-500/10 text-violet-400 font-medium text-sm mb-4 ring-1 ring-violet-500/20">
          {getInitials(testimonial.name)}
        </figure>

        <p className="relative z-10 text-gray-200 text-sm font-semibold tracking-tight">
          {testimonial.name}
        </p>
        <p className="relative z-10 text-gray-500 text-xs mt-0.5 mb-5">
          {testimonial.role}
        </p>

        <p className="relative z-10 text-gray-400 text-sm leading-6 line-clamp-5">
          {testimonial.quote}
        </p>

        <p className="relative z-10 text-gray-600 text-[0.7rem] mt-5">
          {testimonial.date}
        </p>
      </Link>
    </motion.div>
  )
}

export default TestimonialSlide
