import type { SkillFolder as SkillFolderData } from "@data/skills"
import { cn } from "@lib/utils"

type SkillFolderProps = {
  folder: SkillFolderData
  isSelected: boolean
  onSelect: () => void
}

const SkillFolder = ({ folder, isSelected, onSelect }: SkillFolderProps) => {
  const Icon = folder.icon

  return (
    <button
      id={`skill-folder-${folder.id}`}
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-controls="skill-files"
      tabIndex={isSelected ? 0 : -1}
      onClick={onSelect}
      style={{ "--accent": folder.accent } as React.CSSProperties}
      className="group h-16 w-full cursor-pointer rounded-lg text-left outline-none lg:h-[4.5rem]"
    >
      <span
        className={cn(
          "pointer-events-none flex h-full w-full items-center gap-2.5 rounded-lg border-b-4 border-l-4 bg-secondary px-2 ring-1 transition-[translate,scale,border-color,background-color] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-focus-visible:ring-2 group-focus-visible:ring-gray-200 motion-reduce:transition-none lg:gap-4 lg:px-3",
          isSelected
            ? "translate-x-1.5 -translate-y-1.5 border-gray-800 bg-[#0b1220] ring-[color-mix(in_srgb,var(--accent)_45%,transparent)]"
            : "border-transparent ring-gray-900 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:border-gray-900"
        )}
      >
        <span
          className={cn(
            "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-colors duration-300 lg:h-10 lg:w-10",
            isSelected ? "bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] text-(--accent)" : "bg-gray-900 text-gray-300"
          )}
        >
          <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13px] text-gray-200 lg:text-base">{folder.title}</span>
          <span className="block text-xs text-gray-500 lg:text-sm">{folder.skills.length} files</span>
        </span>
      </span>
    </button>
  )
}

export default SkillFolder
