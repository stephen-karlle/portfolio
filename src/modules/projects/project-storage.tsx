import type { Project } from "@data/projects"
import { getProjectYear } from "@lib/project"

const ARC_PATH = "M 10,50 A 40,40 0 0,1 90,50"

type ProjectStorageProps = {
  projects: Project[]
  activeIndex: number
}

const ProjectStorage = ({ projects, activeIndex }: ProjectStorageProps) => {
  const arcLength = 100 / projects.length
  const years = projects.map(getProjectYear).sort()

  return (
    <div className="flex flex-col items-center border-t border-gray-900 p-4">
      <p className="text-base font-medium text-gray-200">Project Storage</p>
      <div className="relative flex h-28 items-center justify-center">
        <svg width="200" height="104" viewBox="0 0 100 52">
          <path d={ARC_PATH} fill="none" stroke="#101828" strokeWidth={5} />
          <path
            d={ARC_PATH}
            fill="none"
            stroke={projects[activeIndex].accent}
            strokeWidth={5}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${arcLength} 200`}
            strokeDashoffset={-arcLength * activeIndex}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute top-14 text-center">
          <p className="text-xl font-semibold text-gray-200">{projects.length} projects</p>
          <p className="text-xs text-gray-500">{years[0]} to {years[years.length - 1]}</p>
        </div>
      </div>
    </div>
  )
}

export default ProjectStorage
