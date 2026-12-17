import { useState } from "react";

import { ImageLightbox } from "../modals/image-lightbox";

import { ImageThumbnails } from "./image-thumbnails";

type ProjectGalleryProps = {
  images: string[];
};

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <>
      <div className="w-full flex flex-col gap-2">
        <div
          className="w-full aspect-video overflow-hidden rounded-xl border border-zinc-900 cursor-zoom-in relative group"
          onClick={() => setIsLightboxOpen(true)}
        >
          <img src={images[selectedIndex]} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
            <span className="text-[11px] text-white font-mono border border-white/15 px-3 py-1.5 rounded-md">
              view fullscreen
            </span>
          </div>
        </div>

        {images.length > 1 && (
          <ImageThumbnails
            images={images}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
            selectedClassName="border-zinc-600 opacity-100"
            restingClassName="border-zinc-900 opacity-40 hover:opacity-60"
          />
        )}
      </div>

      {isLightboxOpen && (
        <ImageLightbox images={images} startIndex={selectedIndex} onClose={() => setIsLightboxOpen(false)} />
      )}
    </>
  );
}
