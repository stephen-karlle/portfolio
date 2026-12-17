import { cn } from "@lib/utils"

type TileGlowProps = {
  isLit: boolean
  isTinted?: boolean
}

const TileGlow = ({ isLit, isTinted = false }: TileGlowProps) => {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[inherit]">
      <span className="absolute inset-0 bg-[linear-gradient(125deg,rgb(255_255_255/0.08),transparent_42%)]" />
      <span
        className={cn(
          "absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_65%,transparent)] transition-opacity ease-in-out",
          isTinted && "bg-[radial-gradient(120%_90%_at_50%_0%,color-mix(in_srgb,var(--accent)_26%,transparent),transparent)]",
          isLit ? "opacity-100 duration-500" : "opacity-0 duration-[1600ms]"
        )}
      />
      <span
        className={cn(
          "absolute inset-y-0 left-0 w-2/5 skew-x-[-20deg] bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.14),transparent)] ease-in-out motion-reduce:hidden",
          isLit ? "translate-x-[330%] transition-[translate] duration-[1400ms]" : "-translate-x-[130%]"
        )}
      />
    </span>
  )
}

export default TileGlow
