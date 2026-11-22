'use client'

import { FOCUS_RING } from '@/components/UI/focus-ring'
import { cn } from '@/lib/cn'
import { useTranslations } from 'next-intl'
import TransitionLink from '@/components/Layout/TransitionLink'
import { useRouteTransition } from '@/components/Layout/RouteTransitionBoundary'

export default function IntroClient() {
  const t = useTranslations('common')
  const { startRouteTransition } = useRouteTransition()

  return (
    <main className="fixed inset-0 bg-black">
      <video
        src={'/assets/video/short.mp4'}
        autoPlay
        muted
        playsInline
        aria-label={t('intro.videoLabel')}
        onEnded={() => startRouteTransition('/map/')}
        className={cn(FOCUS_RING, 'h-full w-full object-cover')}
      />
      <div className="absolute inset-x-0 bottom-[8vh] text-center text-shadow-lg">
        <h1 className="font-normal text-intro">{t('site.title')}</h1>
        <p>{t('site.subtitle')}</p>
        <TransitionLink
          href="/map"
          className="mt-6 inline-block border border-white rounded-md bg-black/40 px-7 py-2.5 tracking-menu uppercase hover:bg-white hover:text-black hover:text-shadow-none"
        >
          {t('intro.explore')}
        </TransitionLink>
      </div>
    </main>
  )
}
