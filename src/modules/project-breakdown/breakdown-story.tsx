import type { ReactNode } from "react"
import { BlurFade } from "@components/animations/blur-fade"
import BreakdownText from "./breakdown-text"

type BreakdownStoryProps = {
  title: string
  paragraphs: string[]
  children: ReactNode
}

const BreakdownStory = ({ title, paragraphs, children }: BreakdownStoryProps) => {
  return (
    <BlurFade inView className="w-full">
      <article className="flex w-full flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-gray-100">{title}</h3>
          {paragraphs.map((paragraph) => (
            <BreakdownText key={paragraph}>{paragraph}</BreakdownText>
          ))}
        </div>
        {children}
      </article>
    </BlurFade>
  )
}

export default BreakdownStory
