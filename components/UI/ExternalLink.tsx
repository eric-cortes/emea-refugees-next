import type { AnchorHTMLAttributes } from 'react'
import { RxExternalLink } from 'react-icons/rx'
import { cn } from '@/lib/cn'
import { FOCUS_RING } from './focus-ring'

export interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  newTabLabel: string
}

export default function ExternalLink({
  newTabLabel,
  children,
  className,
  ...props
}: ExternalLinkProps) {
  return (
    <a {...props} className={cn(FOCUS_RING, className)} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {newTabLabel}</span>
      <RxExternalLink aria-hidden className="ml-1 inline" />
    </a>
  )
}
