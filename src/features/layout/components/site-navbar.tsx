"use client";

import { RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAtomValue } from "jotai";

import { Button } from "@/components/ui/button";
import { useHasScrolled } from "@/hooks/useHasScrolled";
import { cn } from "@/lib/utils";
import { lightboxOpenAtom } from "@/stores/lightbox";

import { LOGO } from "../constants/logo";
import { NAVBAR_SECTIONS } from "../constants/navigation";
import { scrollToSection } from "../utils/scroll-to-section";

type SiteNavbarProps = {
  scrollRef: RefObject<HTMLElement | null>;
};

export function SiteNavbar({ scrollRef }: SiteNavbarProps) {
  const hasScrolled = useHasScrolled(scrollRef, 30);
  const isLightboxOpen = useAtomValue(lightboxOpenAtom);

  return (
    <nav
      className={cn(
        "h-14 flex-shrink-0 max-w-5xl w-full sticky rounded-2xl z-50 flex items-center justify-between px-5",
        isLightboxOpen ? "opacity-0 pointer-events-none transition-none" : "transition-all duration-500 ease-in-out",
        hasScrolled ? "top-2 bg-primary border border-white/[0.06]" : "top-0",
      )}
    >
      <Link href="/" prefetch={false}>
        <Image src={LOGO} alt="Karlle" width={20} height={20} style={{ width: 20, height: "auto" }} />
      </Link>

      <div className="flex items-center gap-1">
        {NAVBAR_SECTIONS.map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(scrollRef.current, item)}
            className="text-sm text-gray-500 hover:text-gray-200 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all duration-150 capitalize tracking-wide"
          >
            {item}
          </button>
        ))}

        <div className="w-px h-3.5 bg-white/10 mx-1" />
        <Button variant="primary" onClick={() => scrollToSection(scrollRef.current, "contact")}>
          Contact
        </Button>
      </div>
    </nav>
  );
}
