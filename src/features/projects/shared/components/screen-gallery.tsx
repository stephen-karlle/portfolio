"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";

import { ArrowIcon, CloseIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

import type { ScreenGroup } from "../types/screen.types";

type ScreenGalleryProps = {
  groups: ScreenGroup[];
};

const ROUND_BUTTON =
  "flex h-11 w-11 flex-shrink-0 cursor-pointer items-center justify-center rounded-full bg-gray-900 ring-1 ring-white/10 outline-none transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-200";

export function ScreenGallery({ groups }: ScreenGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [groupIndex, setGroupIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const screens = groups[groupIndex].screens;
  const openScreen = openIndex === null ? null : screens[openIndex];

  useEffect(() => {
    if (openScreen) dialogRef.current?.showModal();
  }, [openScreen]);

  const showNext = (step: number) =>
    setOpenIndex((current) => (current === null ? null : (current + step + screens.length) % screens.length));

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") showNext(1);
    if (event.key === "ArrowLeft") showNext(-1);
  };

  return (
    <div className="flex w-full flex-col gap-5">
      <div className="scrollbar-hidden flex w-full gap-1 overflow-x-auto rounded-2xl bg-white/[0.03] p-1">
        {groups.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === groupIndex}
            onClick={() => setGroupIndex(index)}
            className={cn(
              "h-10 flex-auto cursor-pointer whitespace-nowrap rounded-xl px-3.5 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-200",
              index === groupIndex
                ? "bg-violet-500/10 text-gray-100 ring-1 ring-inset ring-violet-500/30"
                : "text-gray-400 hover:text-gray-200",
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
        {screens.map(({ image, caption }, index) => (
          <li key={image}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group flex w-full cursor-zoom-in flex-col gap-2.5 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-4 focus-visible:ring-offset-primary"
            >
              <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-secondary ring-1 ring-white/10 transition-shadow duration-300 group-hover:ring-violet-500/60">
                <Image
                  src={image}
                  alt={`${caption} screen`}
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 100vw, 960px"
                  className="object-cover object-top"
                />
              </span>
              <span className="text-sm text-gray-400 transition-colors group-hover:text-gray-200">{caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={openScreen ? `${openScreen.caption} screen` : "Screen"}
        onClose={() => setOpenIndex(null)}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto w-full max-w-[min(94vw,90rem)] bg-transparent p-0 backdrop:bg-black/85"
      >
        {openScreen && (
          <div className="flex w-full flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-gray-300">
                {openScreen.caption}
                <span className="ml-3 text-gray-500">
                  {(openIndex ?? 0) + 1} of {screens.length}
                </span>
              </p>
              <button
                type="button"
                aria-label="Close"
                onClick={() => dialogRef.current?.close()}
                className={ROUND_BUTTON}
              >
                <CloseIcon className="h-5 w-5 stroke-gray-200 stroke-2" />
              </button>
            </div>
            <Image
              src={openScreen.image}
              alt={`${openScreen.caption} screen`}
              width={2400}
              height={1500}
              quality={95}
              sizes="94vw"
              className="max-h-[76vh] w-full rounded-xl object-contain"
            />
            <div className="flex justify-center gap-3">
              <button type="button" aria-label="Previous screen" onClick={() => showNext(-1)} className={ROUND_BUTTON}>
                <ArrowIcon className="h-5 w-5 rotate-180 stroke-gray-200 stroke-2" />
              </button>
              <button type="button" aria-label="Next screen" onClick={() => showNext(1)} className={ROUND_BUTTON}>
                <ArrowIcon className="h-5 w-5 stroke-gray-200 stroke-2" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
