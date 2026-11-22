import { cn } from '@/lib/cn'

export interface MapDotProps {
  cx: number
  cy: number
  tone: 'brand' | 'stop'
  variant: 'pulse' | 'halo'
  r?: number
}

export default function MapDot({ cx, cy, tone, variant, r }: MapDotProps) {
  const stop = tone === 'stop'
  if (variant === 'halo') {
    const radius = r ?? 5
    return (
      <>
        <circle
          cx={cx}
          cy={cy}
          r={radius * 1.6}
          className={cn('opacity-50', stop ? 'fill-stop' : 'fill-brand')}
        />
        <circle cx={cx} cy={cy} r={radius} className={stop ? 'fill-stop' : 'fill-brand'} />
      </>
    )
  }
  const radius = r ?? 3.28
  return (
    <>
      <circle
        className={cn(
          'opacity-40',
          stop ? 'fill-stop stroke-stop' : 'fill-brand stroke-brand motion-safe:animate-lookit'
        )}
        cx={cx}
        cy={cy}
        r={radius}
      />
      <circle
        className={cn('stroke-transparent stroke-15', stop ? 'fill-stop' : 'fill-brand')}
        cx={cx}
        cy={cy}
        r={radius}
      />
    </>
  )
}
