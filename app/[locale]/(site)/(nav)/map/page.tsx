import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { CauseChart, MapClient } from '@/components/Map'
import { isLocale } from '@/i18n/routing'
import { buildPageMetadata } from '@/utils/seo'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'map' })
  const site = await getTranslations({ locale, namespace: 'common.site' })
  return buildPageMetadata(locale, '/map', t('title'), site('description'))
}

export default async function MapPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = await getTranslations('map')

  return (
    <>
      <Suspense
        fallback={
          <div className="relative h-dvh w-full motion-safe:animate-fade-in bg-[url('/assets/images/map/texture.jpg')] bg-fixed bg-cover bg-center bg-no-repeat" />
        }
      >
        <MapClient />
      </Suspense>
      <article className="mx-auto max-w-176 motion-safe:animate-fade-in px-5 py-16 text-article leading-tight [&_a]:text-action map:absolute map:top-4 map:right-4 map:z-20 map:mx-0 map:w-3/10 map:max-w-none">
        <h1 className="font-normal sr-only">{t('title')}</h1>
        <CauseChart />
      </article>
    </>
  )
}
