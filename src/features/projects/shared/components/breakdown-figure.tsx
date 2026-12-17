import Image from "next/image";

import { cn } from "@/lib/utils";

type BreakdownFigureProps = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  sizes?: string;
  isPriority?: boolean;
  isScrollable?: boolean;
  className?: string;
};

export function BreakdownFigure({
  src,
  alt,
  caption,
  width,
  height,
  sizes = "(max-width: 1024px) 100vw, 1536px",
  isPriority = false,
  isScrollable = false,
  className,
}: BreakdownFigureProps) {
  return (
    <figure className={cn("flex w-full flex-col gap-3", className)}>
      <div
        className={cn(
          "rounded-xl border border-gray-900 bg-secondary",
          isScrollable ? "scrollbar-hidden overflow-x-auto" : "overflow-hidden",
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          quality={95}
          priority={isPriority}
          className={cn("h-auto w-full", isScrollable && "min-w-[56rem]")}
        />
      </div>
      <figcaption className="text-xs leading-5 text-gray-400">{caption}</figcaption>
    </figure>
  );
}
