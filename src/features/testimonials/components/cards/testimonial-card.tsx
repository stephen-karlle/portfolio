import type { MouseEvent } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import type { Testimonial } from "../../types/testimonial.types";
import { getInitials } from "../../utils/get-initials";
import { QuoteMark } from "../shared/quote-mark";

type TestimonialCardProps = {
  testimonial: Testimonial;
  isActive: boolean;
  onSelect: () => void;
};

export function TestimonialCard({ testimonial, isActive, onSelect }: TestimonialCardProps) {
  const { name, role, quote, date, linkedinUrl, relationship } = testimonial;

  const handleClick = (event: MouseEvent) => {
    if (isActive) return;
    event.preventDefault();
    onSelect();
  };

  return (
    <Link
      href={linkedinUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={relationship}
      draggable={false}
      tabIndex={isActive ? 0 : -1}
      onClick={handleClick}
      className="relative flex h-full flex-col items-center overflow-hidden rounded-xl bg-secondary px-6 pb-7 pt-6 text-center outline-none ring-1 ring-inset ring-white/10 focus-visible:ring-2 focus-visible:ring-violet-400"
    >
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgb(255_255_255/0.08),transparent_42%)]" />
      <span
        className={cn(
          "pointer-events-none absolute inset-0 bg-[radial-gradient(95%_80%_at_50%_-8%,rgb(139_92_246/0.36),rgb(109_40_217/0.16)_50%,transparent)] before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-violet-300/70 before:to-transparent transition-opacity duration-700",
          isActive ? "opacity-100" : "opacity-0",
        )}
      />

      <QuoteMark className="relative h-7 w-9 fill-violet-500/60" />

      <figure className="relative mb-4 mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/10 text-sm font-medium text-violet-300 ring-1 ring-violet-500/30">
        {getInitials(name)}
      </figure>

      <p className="relative text-sm font-semibold tracking-tight text-gray-100">{name}</p>
      <p className="relative mb-5 mt-0.5 text-xs text-gray-400">{role}</p>
      <p className="relative line-clamp-5 text-sm leading-6 text-gray-300">{quote}</p>
      <p className="relative mt-auto pt-5 text-xs text-gray-500">{date}</p>
    </Link>
  );
}
