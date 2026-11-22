import { isLocale } from '@/i18n/routing'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Sidebar } from '@/components/Layout'

interface Props {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export default async function NavLayout({ children, params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <>
      <Sidebar />
      <div className="relative">{children}</div>
    </>
  )
}
