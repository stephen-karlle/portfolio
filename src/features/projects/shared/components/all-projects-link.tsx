import Link from "next/link";

import { ArrowIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type AllProjectsLinkProps = {
  className?: string;
};

export function AllProjectsLink({ className }: AllProjectsLinkProps) {
  return (
    <Link href="/#projects" className={cn("group flex items-center gap-1.5 text-xs transition-colors", className)}>
      <ArrowIcon className="w-3 h-3 stroke-2 stroke-current rotate-180 group-hover:-translate-x-0.5 transition-transform" />
      All projects
    </Link>
  );
}
