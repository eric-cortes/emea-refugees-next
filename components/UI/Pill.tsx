import { cn } from '@/lib/cn'
import { FOCUS_RING } from './focus-ring'

export const PILL_CLASS =
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-black/70 px-2.5 py-0.5 text-xs text-ink select-none'
export const PILL_INTERACTIVE_CLASS = cn(
  FOCUS_RING,
  'pointer-events-auto cursor-pointer hover:bg-black'
)

export interface PillProps {
  name: string
  tone: 'brand' | 'stop'
}

export default function Pill({ name, tone }: PillProps) {
  return (
    <>
      {name}
      <span
        aria-hidden
        className={cn('h-2 w-2 rounded-full', tone === 'stop' ? 'bg-stop' : 'bg-brand')}
      />
    </>
  )
}
