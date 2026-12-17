import Image from "next/image";
import Link from "next/link";

import { TileGlow } from "@/components/effects/tile-glow";
import { ArrowIcon } from "@/components/icons";
import { ProjectLogo, getProjectHref, getProjectSlug, getProjectYear, type Project } from "@/features/projects/shared";
import { cn } from "@/lib/utils";

import { PROJECT_SCENES } from "../scenes";

const GLOW_COLOR = "var(--color-light)";

type ProjectTileProps = {
  project: Project;
  order: number;
  hasEntered: boolean;
  isInView: boolean;
  isLit: boolean;
  isFeatured?: boolean;
  onActivate: () => void;
  className?: string;
};

export function ProjectTile({
  project,
  order,
  hasEntered,
  isInView,
  isLit,
  isFeatured = false,
  onActivate,
  className,
}: ProjectTileProps) {
  const slug = getProjectSlug(project.name);
  const Scene = PROJECT_SCENES[slug];

  return (
    <li
      style={{ "--accent": GLOW_COLOR, animationDelay: `${order * 80}ms` } as React.CSSProperties}
      className={cn(
        "relative hover:z-10 motion-reduce:animate-none",
        hasEntered ? "animate-lift-in" : "opacity-0 motion-reduce:opacity-100",
        className,
      )}
    >
      <Link
        href={getProjectHref(project)}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        className="group block h-full rounded-lg bg-primary outline-none ring-1 ring-gray-900 focus-visible:ring-2 focus-visible:ring-gray-200"
      >
        <div
          className={cn(
            "pointer-events-none relative flex h-full flex-col rounded-lg border-b-4 border-l-4 bg-[#070c19] ring-1 ring-gray-900 transition-[translate,border-color] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:border-(--accent) group-hover:duration-300 motion-reduce:transition-none",
            isLit
              ? "translate-x-2.5 -translate-y-2.5 border-[color-mix(in_srgb,var(--accent)_80%,#101828)] duration-700"
              : "translate-x-1 -translate-y-1 border-gray-900 duration-1000",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "absolute inset-0 rounded-lg shadow-[0_0_36px_4px_color-mix(in_srgb,var(--accent)_24%,transparent)] transition-opacity ease-in-out",
              isLit ? "opacity-100 duration-700" : "opacity-0 duration-[1600ms]",
            )}
          />
          <div className="relative aspect-video w-full [container-type:inline-size]">
            <Image
              src={project.images[0]}
              alt={`${project.name} screenshot`}
              fill
              quality={95}
              sizes={isFeatured ? "(max-width: 1024px) 100vw, 1200px" : "(max-width: 1024px) 100vw, 750px"}
              className="rounded-t-md object-cover object-top"
            />
            {Scene && (
              <div aria-hidden className="project-scene absolute inset-0 text-gray-900">
                <Scene isActive={isInView} />
              </div>
            )}
            <span
              aria-hidden
              className="absolute inset-0 rounded-t-md bg-primary/30 transition-opacity duration-300 group-hover:opacity-0"
            />
          </div>

          <div className="relative flex flex-1 items-center gap-2.5 border-t border-gray-900 px-3 py-2">
            <ProjectLogo slug={slug} className={isFeatured ? "h-6 w-6" : undefined} />
            <div className="min-w-0 flex-1">
              <p className={cn("truncate text-gray-200", isFeatured ? "text-base font-medium" : "text-[13px]")}>
                {project.name}
              </p>
              {isFeatured && <p className="truncate text-xs text-gray-400 lg:text-[13px]">{project.summary}</p>}
            </div>
            {isFeatured ? (
              <span className="hidden flex-shrink-0 items-center gap-1.5 text-[13px] font-medium text-gray-200 sm:flex">
                View project
                <ArrowIcon className="h-4 w-4 stroke-gray-200 stroke-2" />
              </span>
            ) : (
              <span className="flex-shrink-0 text-xs text-gray-500">{getProjectYear(project)}</span>
            )}
          </div>
          <TileGlow isLit={isLit} />
        </div>
      </Link>
    </li>
  );
}
