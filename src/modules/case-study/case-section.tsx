import type { ReactNode } from "react"
import { BlurFade } from "@components/animations/blur-fade"

type CaseSectionProps = {
  title: string
  children: ReactNode
}

const CaseSection = ({ title, children }: CaseSectionProps) => {
  return (
    <BlurFade inView className="w-full">
      <section className="flex w-full flex-col gap-5 border-t border-gray-900 pt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-100">{title}</h2>
        {children}
      </section>
    </BlurFade>
  )
}

export default CaseSection
