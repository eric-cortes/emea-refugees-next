'use client'

import type { Ref } from 'react'
import { Button } from '@base-ui/react/button'
import { cn } from '@/lib/cn'
import { FOCUS_RING } from './focus-ring'

export interface IconButtonProps extends Button.Props {
  variant: 'solid' | 'ghost'
  size?: 'md' | 'lg'
  ref?: Ref<HTMLButtonElement>
}

const SIZES = { md: 'h-11 w-11', lg: 'h-12 w-12' }
const VARIANTS = {
  solid: 'bg-black/70 text-white hover:bg-black',
  ghost: 'hover:bg-white/10',
}

export default function IconButton({
  variant,
  size = 'md',
  type = 'button',
  className,
  ref,
  ...props
}: IconButtonProps) {
  return (
    <Button
      {...props}
      ref={ref}
      type={type}
      className={state =>
        cn(
          'flex items-center justify-center rounded-full cursor-pointer',
          FOCUS_RING,
          SIZES[size],
          VARIANTS[variant],
          typeof className === 'function' ? className(state) : className
        )
      }
    />
  )
}
