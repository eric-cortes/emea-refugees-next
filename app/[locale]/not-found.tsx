import { FOCUS_RING } from '@/components/UI/focus-ring'
import { cn } from '@/lib/cn'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('common.notFound')

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas text-ink">
      <h1 className="font-normal">{t('title')}</h1>
      <p>{t('text')}</p>
      <Link className={cn(FOCUS_RING)} href="/map">
        {t('back')}
      </Link>
    </main>
  )
}
