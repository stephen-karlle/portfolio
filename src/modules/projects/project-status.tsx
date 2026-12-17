import type { Project } from "@data/projects"
import { getProjectStatus } from "@lib/project"
import { cn } from "@lib/utils"

const ProjectStatus = ({ project }: { project: Project }) => {
  const { label, isLive } = getProjectStatus(project)

  return (
    <>
      <span className={cn("relative w-1.5 h-1.5 rounded-full flex-shrink-0", isLive ? "bg-green-500" : "bg-amber-500")}>
        {isLive && <span className="absolute w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />}
      </span>
      <p className={cn("text-[11px]", isLive ? "text-green-500" : "text-amber-500")}>{label}</p>
    </>
  )
}

export default ProjectStatus
