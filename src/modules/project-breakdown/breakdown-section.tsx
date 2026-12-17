import type { ReactNode } from "react"
import { BlurFade } from "@components/animations/blur-fade"

type BreakdownSectionProps = {
  title: string
  children: ReactNode
}

const BreakdownSection = ({ title, children }: BreakdownSectionProps) => {
  return (
    <BlurFade inView className="w-full">
      <section className="flex w-full flex-col gap-6 border-t border-gray-900 pt-10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-100">{title}</h2>
        {children}
      </section>
    </BlurFade>
  )
}

export default BreakdownSection
