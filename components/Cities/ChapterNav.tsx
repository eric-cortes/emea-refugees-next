import { FOCUS_RING } from '@/components/UI/focus-ring'
import { cn } from '@/lib/cn'
import { useTranslations } from 'next-intl'
import { RxArrowLeft, RxArrowRight } from 'react-icons/rx'
import TransitionLink from '@/components/Layout/TransitionLink'
import type { PageSlug } from '@/lib/message-keys'
import { CHAPTER_ORDER } from '@/constants/cities'

interface ChapterNavProps {
  slug: PageSlug
}

const LINK_CLASS = cn(
  FOCUS_RING,
  'flex items-center gap-2 rounded-sm motion-safe:transition-opacity hover:opacity-70'
)

export default function ChapterNav({ slug }: ChapterNavProps) {
  const t = useTranslations('cities')
  const index = CHAPTER_ORDER.indexOf(slug)
  if (index === -1) return null

  const previous = index > 0 ? CHAPTER_ORDER[index - 1] : undefined
  const next = index < CHAPTER_ORDER.length - 1 ? CHAPTER_ORDER[index + 1] : undefined

  return (
    <nav
      aria-label={t('chapterNav.label')}
      className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-3"
    >
      <div className="min-w-0 justify-self-start">
        {previous && (
          <TransitionLink
            href={`/cities/${previous}`}
            aria-label={t('chapterNav.previous', { city: t(`names.${previous}`) })}
            className={LINK_CLASS}
          >
            <RxArrowLeft size={18} aria-hidden className="shrink-0" />
            <span>{t(`names.${previous}`)}</span>
          </TransitionLink>
        )}
      </div>
      <p className="text-white/50">
        {t('chapterNav.progress', { current: index + 1, total: CHAPTER_ORDER.length })}
      </p>
      <div className="flex min-w-0 justify-self-end">
        {next && (
          <TransitionLink
            href={`/cities/${next}`}
            aria-label={t('chapterNav.next', { city: t(`names.${next}`) })}
            className={LINK_CLASS}
          >
            <span>{t(`names.${next}`)}</span>
            <RxArrowRight size={18} aria-hidden className="shrink-0" />
          </TransitionLink>
        )}
      </div>
    </nav>
  )
}
