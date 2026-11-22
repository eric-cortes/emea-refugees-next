'use client'

import type { Ref } from 'react'
import { Button as BaseButton } from '@base-ui/react/button'
import { cn } from '@/lib/cn'
import { FOCUS_RING } from './focus-ring'
import { PILL_CLASS } from './Pill'

export interface ButtonProps extends BaseButton.Props {
  variant?: 'pill' | 'outline'
  size?: 'sm' | 'md'
  ref?: Ref<HTMLButtonElement>
}

const VARIANTS = {
  pill: cn(PILL_CLASS, 'pointer-events-auto cursor-pointer hover:bg-black'),
  outline: 'cursor-pointer rounded-full border border-white/30 text-ink hover:bg-white/10',
}
const SIZES = { sm: 'px-2.5 py-0.5 text-xs', md: 'px-5 py-2 text-sm' }

export default function Button({
  variant = 'pill',
  size = 'sm',
  type = 'button',
  className,
  ref,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      {...props}
      type={type}
      ref={ref}
      className={state =>
        cn(
          FOCUS_RING,
          VARIANTS[variant],
          SIZES[size],
          typeof className === 'function' ? className(state) : className
        )
      }
    />
  )
}
