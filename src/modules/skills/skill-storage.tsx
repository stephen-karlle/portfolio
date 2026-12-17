import { skillFolders } from "@data/skills"

const ARC_PATH = "M 10,50 A 40,40 0 0,1 90,50"
const toolCount = skillFolders.reduce((total, folder) => total + folder.skills.length, 0)

const SkillStorage = ({ selectedIndex }: { selectedIndex: number }) => {
  const folder = skillFolders[selectedIndex]
  const toolsBefore = skillFolders.slice(0, selectedIndex).reduce((total, item) => total + item.skills.length, 0)
  const arcLength = (folder.skills.length / toolCount) * 100
  const arcStart = (toolsBefore / toolCount) * 100

  return (
    <div className="flex flex-col items-center border-t border-gray-900 p-4">
      <p className="text-base font-medium text-gray-200">Skill Storage</p>
      <div className="relative flex h-28 items-center justify-center">
        <svg width="200" height="104" viewBox="0 0 100 52">
          <path d={ARC_PATH} fill="none" stroke="#101828" strokeWidth={5} />
          <path
            d={ARC_PATH}
            fill="none"
            stroke={folder.accent}
            strokeWidth={5}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${arcLength} 200`}
            strokeDashoffset={-arcStart}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute top-14 text-center">
          <p className="text-xl font-semibold text-gray-200">{toolCount} tools</p>
          <p className="text-xs text-gray-500">in {skillFolders.length} folders</p>
        </div>
      </div>
    </div>
  )
}

export default SkillStorage
