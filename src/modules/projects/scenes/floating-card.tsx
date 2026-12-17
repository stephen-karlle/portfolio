import type { ReactNode } from "react"
import { cn } from "@lib/utils"

type FloatingCardProps = {
  children: ReactNode
  order: number
  isActive: boolean
  isShown?: boolean
  position: string
  className?: string
}

const FloatingCard = ({ children, order, isActive, isShown = true, position, className }: FloatingCardProps) => {
  return (
    <div
      className={cn("absolute animate-rise motion-reduce:animate-none", position)}
      style={{ animationDelay: `${150 + order * 90}ms` }}
    >
      <div
        className={cn("h-full animate-drift motion-reduce:animate-none", !isActive && "[animation-play-state:paused]")}
        style={{ animationDelay: `${order * -1.7}s`, animationDuration: `${6 + (order % 3)}s` }}
      >
        <div
          className={cn(
            "h-full rounded-lg bg-white shadow-[0_18px_40px_-12px_rgba(15,23,42,0.35)] ring-1 ring-gray-900/[0.07] transition-[translate,scale,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-y-2 group-hover:scale-[1.02] motion-reduce:transition-none",
            !isShown && "translate-y-3 scale-90 opacity-0",
            className
          )}
          style={{ transitionDelay: `${order * 30}ms` }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export default FloatingCard
