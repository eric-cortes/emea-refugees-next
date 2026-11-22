import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export default function SectionHeading({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 {...props} className={cn('font-normal mt-8 mb-4 text-section', className)} />
}
