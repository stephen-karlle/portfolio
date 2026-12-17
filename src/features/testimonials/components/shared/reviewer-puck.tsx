import { motion, useTransform, type MotionValue } from "motion/react";

import { cn } from "@/lib/utils";

import { RING_FLATNESS } from "../../constants/ring";
import { getInitials } from "../../utils/get-initials";

type ReviewerPuckProps = {
  name: string;
  index: number;
  count: number;
  radius: number;
  position: MotionValue<number>;
  isActive: boolean;
  onSelect: () => void;
};

export function ReviewerPuck({ name, index, count, radius, position, isActive, onSelect }: ReviewerPuckProps) {
  const angle = useTransform(position, (current) => ((index - current) / count) * Math.PI * 2);
  const x = useTransform(angle, (value) => Math.sin(value) * radius);
  const y = useTransform(angle, (value) => Math.cos(value) * radius * RING_FLATNESS);
  const scale = useTransform(angle, (value) => 0.82 + Math.cos(value) * 0.28);
  const zIndex = useTransform(angle, (value) => (Math.cos(value) > 0 ? 20 : 1));

  return (
    <motion.button
      type="button"
      aria-label={`Show the review from ${name}`}
      aria-pressed={isActive}
      onClick={onSelect}
      className="group absolute -ml-7 -mt-7 h-14 w-14 cursor-pointer rounded-full outline-none"
      style={{ x, y, scale, zIndex }}
    >
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center rounded-full text-sm font-medium ring-1 transition-[color,background-color,box-shadow] duration-500 group-focus-visible:ring-2 group-focus-visible:ring-white",
          isActive
            ? "bg-violet-500 text-white ring-violet-300 shadow-[0_0_40px_4px_rgb(139_92_246/0.6)]"
            : "bg-[#0d1226] text-gray-400 ring-white/15 group-hover:text-white group-hover:ring-violet-400",
        )}
      >
        {getInitials(name)}
      </span>
    </motion.button>
  );
}
