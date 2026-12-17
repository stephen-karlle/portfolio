"use client"

import { useEffect } from "react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { usePrefersReducedMotion } from "@hooks/useMediaQuery"

type AnimatedNumberProps = {
  value: number
  decimals?: number
  prefix?: string
}

const AnimatedNumber = ({ value, decimals = 0, prefix = "" }: AnimatedNumberProps) => {
  const prefersReducedMotion = usePrefersReducedMotion()
  const amount = useMotionValue(value)
  const label = useTransform(amount, (current) =>
    prefix + current.toLocaleString("en-PH", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  )

  useEffect(() => {
    const controls = animate(amount, value, { duration: prefersReducedMotion ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] })
    return () => controls.stop()
  }, [amount, prefersReducedMotion, value])

  return <motion.span className="tabular-nums">{label}</motion.span>
}

export default AnimatedNumber
