import type { ReactNode, Ref } from 'react'
import { CITIES } from '@/constants/cities'
import { WAYPOINTS } from '@/constants/routes'
import { EUROPE_PATHS } from '@/constants/europe-paths'

interface EuropeMapProps {
  ref?: Ref<SVGSVGElement>
  onAnchorRef?: (slug: string, el: SVGCircleElement | null) => void
  className?: string
  children?: ReactNode
  decorative?: boolean
  preserveAspectRatio?: string
  viewBox?: string
}

const FILL_BY_ID: Record<string, string> = {
  DE: 'fill-land-route',
  BA: 'fill-land-route',
  SY: 'fill-land-route',
  AT: 'fill-land-route',
  GR: 'fill-land-route',
}

export default function EuropeMap({
  ref,
  onAnchorRef,
  className,
  children,
  decorative = false,
  preserveAspectRatio,
  viewBox = '0 0 1000 684',
}: EuropeMapProps) {
  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : 'group'}
    >
      {EUROPE_PATHS.map((country, index) => (
        <path
          key={country.id ?? index}
          id={country.id}
          className={(country.id && FILL_BY_ID[country.id]) || 'fill-land'}
          d={country.d}
        />
      ))}
      {onAnchorRef &&
        [...CITIES, ...WAYPOINTS].map(point => (
          <circle
            key={point.slug}
            ref={el => onAnchorRef(point.slug, el)}
            className="pointer-events-none fill-transparent"
            cx={point.cx}
            cy={point.cy}
            r={0.01}
          />
        ))}
      {children}
    </svg>
  )
}
