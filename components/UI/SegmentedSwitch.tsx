'use client'

import { useId, type ReactNode } from 'react'
import { RadioGroup } from '@base-ui/react/radio-group'
import { Radio } from '@base-ui/react/radio'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'
import { FOCUS_RING } from './focus-ring'

export interface SegmentedSwitchOption<T extends string> {
  value: T
  label: ReactNode
}

export interface SegmentedSwitchProps<T extends string> extends Omit<
  RadioGroup.Props<T>,
  'children' | 'value' | 'onChange' | 'onValueChange' | 'defaultValue'
> {
  label: string
  options: readonly SegmentedSwitchOption<T>[]
  value: T
  onChange: (value: T) => void
}

export default function SegmentedSwitch<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
  ...props
}: SegmentedSwitchProps<T>) {
  const reducedMotion = useReducedMotion() ?? false
  const pillId = useId()

  return (
    <RadioGroup
      {...props}
      aria-label={label}
      value={value}
      onValueChange={onChange}
      className={state =>
        cn(
          'pointer-events-auto flex gap-2 max-w-full overflow-x-auto rounded-full bg-black/70 p-1 text-xs text-white/80',
          typeof className === 'function' ? className(state) : className
        )
      }
    >
      {options.map(option => (
        <Radio.Root
          key={option.value}
          value={option.value}
          className={state =>
            cn(
              FOCUS_RING,
              'relative cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 motion-safe:transition-colors',
              state.checked ? 'text-action' : 'hover:bg-white/10'
            )
          }
        >
          {option.value === value && (
            <motion.span
              layoutId={pillId}
              className="absolute inset-0 rounded-full bg-action/20"
              transition={reducedMotion ? { duration: 0 } : { duration: 0.25, ease: 'easeInOut' }}
            />
          )}
          <span className="relative">{option.label}</span>
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}
