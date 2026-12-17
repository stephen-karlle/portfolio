import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "@untitled-ui/icons-react";
import { useSetAtom } from "jotai";

import { cn } from "@/lib/utils";
import { lightboxOpenAtom } from "@/stores/lightbox";

import { useLightboxKeys } from "../../hooks/ui/useLightboxKeys";
import { ImageThumbnails } from "../shared/image-thumbnails";

const CONTROL_STYLES =
  "text-zinc-500 border border-zinc-800 p-1.5 rounded-md bg-zinc-950 hover:text-zinc-300 transition-colors";

type ImageLightboxProps = {
  images: string[];
  startIndex: number;
  onClose: () => void;
};

export function ImageLightbox({ images, startIndex, onClose }: ImageLightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const setIsLightboxOpen = useSetAtom(lightboxOpenAtom);
  const showNext = () => setIndex((current) => (current + 1) % images.length);
  const showPrevious = () => setIndex((current) => (current - 1 + images.length) % images.length);

  useLightboxKeys({ onNext: showNext, onPrevious: showPrevious, onClose });

  useEffect(() => {
    setIsLightboxOpen(true);
    return () => setIsLightboxOpen(false);
  }, [setIsLightboxOpen]);

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[100] flex flex-col items-center justify-center gap-4"
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className={cn("absolute top-4 right-5", CONTROL_STYLES)}
      >
        <X width={14} height={14} />
      </button>

      <div className="relative flex items-center justify-center w-full px-16">
        <button
          type="button"
          aria-label="Previous image"
          onClick={showPrevious}
          className={cn("absolute left-5", CONTROL_STYLES)}
        >
          <ChevronLeft width={16} height={16} />
        </button>

        <img src={images[index]} alt="" className="max-w-[80vw] max-h-[70vh] object-contain rounded-lg" />

        <button
          type="button"
          aria-label="Next image"
          onClick={showNext}
          className={cn("absolute right-5", CONTROL_STYLES)}
        >
          <ChevronRight width={16} height={16} />
        </button>
      </div>

      <span className="text-[11px] text-zinc-700 font-mono">
        {index + 1} / {images.length}
      </span>

      {images.length > 1 && (
        <ImageThumbnails
          images={images}
          selectedIndex={index}
          onSelect={setIndex}
          selectedClassName="border-zinc-500 opacity-100"
          restingClassName="border-zinc-800 opacity-30 hover:opacity-60"
          className="max-w-[80vw]"
        />
      )}
    </div>
  );
}
