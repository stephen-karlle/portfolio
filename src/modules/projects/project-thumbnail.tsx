import Image from "next/image"
import type { Project } from "@data/projects"
import { cn } from "@lib/utils"

type ProjectThumbnailProps = {
  id: string
  project: Project
  isSelected: boolean
  onSelect: () => void
  onPreview: () => void
  onPreviewEnd: () => void
}

const ProjectThumbnail = ({ id, project, isSelected, onSelect, onPreview, onPreviewEnd }: ProjectThumbnailProps) => {
  return (
    <button
      id={id}
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-controls="project-stage"
      tabIndex={isSelected ? 0 : -1}
      onClick={onSelect}
      onMouseEnter={onPreview}
      onMouseLeave={onPreviewEnd}
      className="group/thumbnail flex w-36 sm:w-40 flex-shrink-0 cursor-pointer flex-col gap-2 rounded-lg text-left outline-none"
    >
      <span
        className={cn(
          "relative block aspect-video w-full overflow-hidden rounded-lg bg-secondary ring-1 transition duration-200 group-focus-visible/thumbnail:ring-2 group-focus-visible/thumbnail:ring-gray-200",
          isSelected ? "ring-2 ring-violet-500" : "ring-gray-900 group-hover/thumbnail:ring-gray-700"
        )}
      >
        <Image
          src={project.images[0]}
          alt=""
          fill
          sizes="160px"
          className={cn(
            "object-cover object-left-top transition-opacity duration-200",
            isSelected ? "opacity-100" : "opacity-50 group-hover/thumbnail:opacity-80"
          )}
        />
      </span>
      <span
        className={cn(
          "truncate px-0.5 text-xs font-medium transition-colors duration-200",
          isSelected ? "text-gray-200" : "text-gray-400 group-hover/thumbnail:text-gray-200"
        )}
      >
        {project.name}
      </span>
    </button>
  )
}

export default ProjectThumbnail
