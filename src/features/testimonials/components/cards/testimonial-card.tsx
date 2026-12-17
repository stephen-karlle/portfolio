import Link from "next/link";

import type { Testimonial } from "../../types/testimonial.types";
import { getInitials } from "../../utils/get-initials";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { name, role, quote, linkedinUrl, relationship } = testimonial;

  return (
    <Link
      href={linkedinUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={relationship}
      tabIndex={-1}
      className="flex w-72 flex-col gap-4 rounded-xl border border-white/[0.08] bg-gradient-to-b from-white/[0.045] to-white/[0.015] p-5 transition-colors duration-300 hover:border-violet-400/40 sm:w-[23.5rem]"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-xs font-medium text-violet-200 ring-1 ring-violet-400/25">
          {getInitials(name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-gray-100">{name}</p>
          <p className="truncate text-xs text-gray-500">{role}</p>
        </div>
      </div>
      <p className="line-clamp-4 text-sm leading-6 text-gray-300">{quote}</p>
    </Link>
  );
}
