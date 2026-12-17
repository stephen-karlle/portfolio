import type { Skill } from "@data/skills"

type SkillFileProps = {
  skill: Skill
  accent: string
  order: number
}

const SkillFile = ({ skill, accent, order }: SkillFileProps) => {
  const Icon = skill.icon

  return (
    <li
      style={{ "--accent": accent, animationDelay: `${order * 30}ms` } as React.CSSProperties}
      className="group relative h-24 animate-lift-in hover:z-10 rounded-lg bg-primary ring-1 ring-gray-900 motion-reduce:animate-none lg:h-28"
    >
      <div className="pointer-events-none flex h-full translate-x-1 -translate-y-1 flex-col rounded-lg border-b-4 border-l-4 border-gray-900 bg-[#070c19] ring-1 ring-gray-900 transition-[translate,scale,border-color,background-color] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:border-(--accent) group-hover:bg-[#0b1220] motion-reduce:transition-none">
        <div className="flex flex-1 items-center justify-center text-gray-300 transition-colors duration-300 group-hover:text-(--accent)">
          <Icon className="h-6 w-6 lg:h-7 lg:w-7" />
        </div>
        <div className="flex items-center gap-2 border-t border-gray-900 px-2.5 py-2">
          <span className="hidden text-(--accent) sm:block">
            <Icon className="h-3.5 w-3.5" />
          </span>
          <p className="truncate text-xs text-gray-200 lg:text-[13px]">{skill.name}</p>
        </div>
      </div>
    </li>
  )
}

export default SkillFile
