import { astralAccessChecks } from "@data/astral-case-study"
import { cn } from "@lib/utils"

const AccessChecks = () => {
  return (
    <ol className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4">
      {astralAccessChecks.map(({ title, detail }, index) => {
        const isLast = index === astralAccessChecks.length - 1

        return (
          <li
            key={title}
            className={cn(
              "flex flex-col gap-1.5 rounded-lg border p-4",
              isLast ? "border-violet-500/40 bg-violet-500/10" : "border-gray-900 bg-secondary"
            )}
          >
            <span className="font-mono text-xs text-violet-400">{index + 1}</span>
            <span className="text-sm font-medium text-gray-200">{title}</span>
            <span className="text-xs leading-5 text-gray-400">{detail}</span>
          </li>
        )
      })}
    </ol>
  )
}

export default AccessChecks
