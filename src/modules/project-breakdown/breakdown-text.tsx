import type { ReactNode } from "react"

const BreakdownText = ({ children }: { children: ReactNode }) => {
  return <p className="max-w-2xl text-[15px] leading-7 text-gray-400">{children}</p>
}

export default BreakdownText
