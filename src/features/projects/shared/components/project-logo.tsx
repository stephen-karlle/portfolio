import { cn } from "@/lib/utils";

import { PROJECT_LOGOS } from "./logos";

type ProjectLogoProps = {
  slug: string;
  className?: string;
};

export function ProjectLogo({ slug, className }: ProjectLogoProps) {
  const Logo = PROJECT_LOGOS[slug];
  return Logo ? <Logo className={cn("h-4 w-4 flex-shrink-0 object-contain", className)} /> : null;
}
