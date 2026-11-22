'use client'

import type { ReactElement } from 'react'
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import { cn } from '@/lib/cn'
import { FOCUS_RING } from './focus-ring'

// Additional props, including ref and state-based className, target Tooltip.Popup.
export interface TooltipProps extends Omit<BaseTooltip.Popup.Props, 'children'> {
  label: string
  side?: 'bottom' | 'right'
  children: ReactElement
}

export default function Tooltip({
  label,
  side = 'bottom',
  children,
  className,
  ...props
}: TooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger
        render={children}
        className={state => cn(FOCUS_RING, state.open && 'cursor-pointer')}
      />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8} className="z-60">
          <BaseTooltip.Popup
            {...props}
            className={state =>
              cn(
                'whitespace-nowrap rounded-full bg-black/70 px-3 py-1 text-2xs text-white motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0',
                typeof className === 'function' ? className(state) : className
              )
            }
          >
            {label}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  )
}
