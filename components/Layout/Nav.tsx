'use client'

import { useRef, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { useLocale, useTranslations } from 'next-intl'
import { RxCross2, RxHamburgerMenu } from 'react-icons/rx'
import { usePathname } from '@/i18n/navigation'
import TransitionLink from '@/components/Layout/TransitionLink'
import { routing } from '@/i18n/routing'
import { cn } from '@/lib/cn'
import { IconButton } from '@/components/UI'
import { normalizePathname } from '@/utils/normalize-pathname'

export default function Nav() {
  const t = useTranslations('common.nav')
  const locale = useLocale()
  const pathname = usePathname()
  const currentPath = normalizePathname(pathname)
  const routeKey = `${locale}:${currentPath}`
  const [openFor, setOpenFor] = useState<string | null>(null)
  const open = openFor === routeKey
  const closeRef = useRef<HTMLButtonElement>(null)

  const closeIfCurrent = (href: string) => {
    if (normalizePathname(href) === currentPath) {
      setOpenFor(null)
    }
  }

  return (
    <nav aria-label={t('menu')}>
      <Dialog.Root open={open} onOpenChange={next => setOpenFor(next ? routeKey : null)}>
        <Dialog.Trigger
          render={
            <IconButton
              variant="solid"
              aria-label={t('menu')}
              className="fixed top-4 right-4 z-60"
            />
          }
        >
          <RxHamburgerMenu size={22} aria-hidden />
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup
            id="site-menu"
            aria-label={t('menu')}
            initialFocus={closeRef}
            className="fixed inset-0 z-61 m-0 flex h-full max-h-none w-full max-w-none flex-col items-center justify-center gap-8 border-0 bg-black/90 p-0 text-ink"
          >
            <Dialog.Close
              render={
                <IconButton
                  ref={closeRef}
                  variant="ghost"
                  aria-label={t('close')}
                  className="absolute top-4 right-4"
                />
              }
            >
              <RxCross2 size={24} aria-hidden />
            </Dialog.Close>
            <ul className="flex flex-col items-center gap-4 text-2xl uppercase tracking-menu">
              <li>
                <TransitionLink href="/" onClick={() => closeIfCurrent('/')}>
                  {t('home')}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/map" onClick={() => closeIfCurrent('/map')}>
                  {t('map')}
                </TransitionLink>
              </li>
            </ul>
            <ul aria-label={t('language')} className="flex gap-4 text-sm uppercase tracking-widest">
              {routing.locales.map(l => (
                <li key={l}>
                  <TransitionLink
                    href={pathname}
                    locale={l}
                    hrefLang={l}
                    aria-current={l === locale ? 'true' : undefined}
                    aria-label={l === 'en' ? t('english') : t('german')}
                    onClick={() => {
                      if (l === locale) {
                        setOpenFor(null)
                      }
                    }}
                    className={cn(
                      'px-2 py-1',
                      l === locale ? 'border-b-2 border-action' : 'opacity-70'
                    )}
                  >
                    {l}
                  </TransitionLink>
                </li>
              ))}
            </ul>
            <TransitionLink
              href="/impressum"
              onClick={() => closeIfCurrent('/impressum')}
              className="text-xs uppercase tracking-widest opacity-70 hover:opacity-100"
            >
              {t('imprint')}
            </TransitionLink>
            <TransitionLink
              href="/sources"
              onClick={() => closeIfCurrent('/sources')}
              className="text-xs uppercase tracking-widest opacity-70 hover:opacity-100"
            >
              {t('sources')}
            </TransitionLink>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </nav>
  )
}
