'use client'

import { useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

interface AnimatedBarProps {
  percent: number
  delay?: number
}

export default function AnimatedBar({ percent, delay = 0 }: AnimatedBarProps) {
  const reducedMotion = useReducedMotion() ?? false
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const shown = inView || reducedMotion

  return (
    <div ref={ref} aria-hidden className="h-2 w-full rounded-full bg-white/10">
      <div
        className="h-2 rounded-full bg-brand motion-safe:transition-[width] motion-safe:duration-1200 ease-out"
        // Approved exception: runtime geometry/data value
        style={{ width: shown ? `${percent}%` : '0%', transitionDelay: `${delay}ms` }}
      />
    </div>
  )
}
