"use client";

import { useRef, type ReactNode } from "react";

import { SiteFooter } from "./site-footer";
import { SiteNavbar } from "./site-navbar";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  const scrollRef = useRef<HTMLElement>(null);

  return (
    <main
      ref={scrollRef}
      className="bg-primary antialiased relative h-screen w-screen flex flex-col items-center font-display overflow-y-scroll overflow-x-hidden p-4"
    >
      <SiteNavbar scrollRef={scrollRef} />
      {children}
      <SiteFooter scrollRef={scrollRef} />
    </main>
  );
}
