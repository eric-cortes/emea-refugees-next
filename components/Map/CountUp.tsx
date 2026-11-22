'use client'

import { useEffect, useRef } from 'react'
import {
  animate,
  easeOut,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { useFormatter } from 'next-intl'

interface CountUpProps {
  value: number
  delay?: number
  duration?: number
  decimals?: number
}

export default function CountUp({ value, delay = 0, duration = 1.2, decimals = 0 }: CountUpProps) {
  const format = useFormatter()
  const reducedMotion = useReducedMotion() ?? false
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const started = useRef(false)
  const current = useMotionValue(value)
  const number = (amount: number) =>
    format.number(amount, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })

  const display = useTransform(current, number)

  useEffect(() => {
    if (reducedMotion) {
      started.current = true
      current.set(value)
      return
    }
    if (!inView) {
      if (!started.current) current.set(0)
      return
    }
    if (started.current) return
    started.current = true
    const controls = animate(0, value, {
      duration,
      delay: delay / 1000,
      ease: easeOut,
      onUpdate: amount => current.set(amount),
      onComplete: () => current.set(value),
    })
    return () => {
      controls.stop()
      started.current = false
    }
  }, [inView, reducedMotion, value, delay, duration, current])

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{number(value)}</span>
      <motion.span aria-hidden="true">{display}</motion.span>
    </span>
  )
}
