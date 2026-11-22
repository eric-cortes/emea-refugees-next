import { isLocale } from '@/i18n/routing'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { MapThumb } from '@/components/Map'

interface Props {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export default async function CitiesLayout({ children, params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <>
      {children}
      <MapThumb />
    </>
  )
}
