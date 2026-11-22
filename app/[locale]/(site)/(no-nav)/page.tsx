import { isLocale } from '@/i18n/routing'
import { notFound } from 'next/navigation'
import { IntroClient } from '@/components/Intro'

export default async function IntroPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <IntroClient />
}
