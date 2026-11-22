'use client'

import CountUp from '@/components/Map/CountUp'
import { useTranslations } from 'next-intl'
import type { PageSlug } from '@/lib/message-keys'
import type { CityStat } from '@/constants/cities'

interface RouteInfoProps {
  slug: PageSlug
  stat: CityStat
}

export default function RouteInfo({ slug, stat }: RouteInfoProps) {
  const t = useTranslations('cities')
  const statKey = <Key extends 'prefix' | 'suffix' | 'label' | 'source'>(key: Key) =>
    `${slug}.stat.${key}` as Extract<Parameters<typeof t>[0], `${PageSlug}.stat.${Key}`>
  const tRoot = useTranslations('cities')

  return (
    <div className="pointer-events-none absolute bottom-8 md:bottom-4 left-1/2 z-3 flex w-[calc(100%-2rem)] max-w-72 -translate-x-1/2 flex-col items-center text-center wrap-anywhere rounded-2xl bg-black/50 px-4 py-3">
      <p className="m-0 text-xl font-semibold">
        {t.has(statKey('prefix')) && t(statKey('prefix'))}
        <CountUp value={stat.value} decimals={stat.decimals ?? 0} delay={1000} />
        {t.has(statKey('suffix')) && t(statKey('suffix'))}
      </p>
      <p className="m-0 text-stat-label tracking-label uppercase opacity-80">
        {t(statKey('label'))}
      </p>
      <p className="m-0 mt-1 text-stat-source opacity-60">
        {tRoot('statSourcePrefix')} {t(statKey('source'))}
      </p>
    </div>
  )
}
