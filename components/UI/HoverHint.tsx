import type { ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'

export interface HoverHintProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  label: string
  side?: 'bottom' | 'right'
}

// Base UI Tooltip needs a focusable trigger; this hint is decorative and duplicates the role=img accessible name.
export default function HoverHint({ label, side = 'bottom', className, ...props }: HoverHintProps) {
  return (
    <span
      {...props}
      aria-hidden
      className={cn(
        'pointer-events-none absolute bg-black/70 whitespace-nowrap rounded-full px-3 py-1 text-2xs text-white opacity-0 motion-safe:transition-opacity motion-safe:duration-150 group-hover:opacity-100',
        side === 'right'
          ? 'left-full top-1/2 ml-2 -translate-y-1/2'
          : 'left-1/2 top-full mt-2 -translate-x-1/2',
        className
      )}
    >
      {label}
    </span>
  )
}
