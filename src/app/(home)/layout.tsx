import type { ReactNode } from "react";

import { SiteShell } from "@/features/layout";

type HomeLayoutProps = {
  children: ReactNode;
};

export default function HomeLayout({ children }: HomeLayoutProps) {
  return <SiteShell>{children}</SiteShell>;
}
