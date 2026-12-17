import Image from "next/image"
import { cn } from "@lib/utils"

type CaseFigureProps = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  sizes?: string
  isPriority?: boolean
  className?: string
}

const CaseFigure = ({ src, alt, caption, width, height, sizes = "(max-width: 768px) 100vw, 768px", isPriority = false, className }: CaseFigureProps) => {
  return (
    <figure className={cn("flex w-full flex-col gap-3", className)}>
      <div className="overflow-hidden rounded-xl border border-gray-900 bg-secondary">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={isPriority} className="h-auto w-full" />
      </div>
      <figcaption className="text-xs leading-5 text-gray-400">{caption}</figcaption>
    </figure>
  )
}

export default CaseFigure
