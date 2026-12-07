'use client'

import type { ReactNode } from 'react'
import { MotionConfig } from 'motion/react'
import { Tooltip } from '@base-ui/react/tooltip'

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Tooltip.Provider>{children}</Tooltip.Provider>
    </MotionConfig>
  )
}
