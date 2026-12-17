import type { ReactNode } from "react"
import { BlurFade } from "@components/animations/blur-fade"
import CaseText from "./case-text"

type CaseStoryProps = {
  title: string
  paragraphs: string[]
  children: ReactNode
}

const CaseStory = ({ title, paragraphs, children }: CaseStoryProps) => {
  return (
    <BlurFade inView className="w-full">
      <article className="flex w-full flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-gray-100">{title}</h3>
          {paragraphs.map((paragraph) => (
            <CaseText key={paragraph}>{paragraph}</CaseText>
          ))}
        </div>
        {children}
      </article>
    </BlurFade>
  )
}

export default CaseStory
