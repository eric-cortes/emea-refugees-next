'use client'

import { FOCUS_RING } from '@/components/UI/focus-ring'
import { cn } from '@/lib/cn'
import Image from 'next/image'
import { useCallback, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { isStoryId } from '@/lib/message-keys'
import type { PoiImage } from '@/constants/regions'
import { Drawer, PhotoCredit, type DrawerProps } from '@/components/UI'

interface CityDrawerProps {
  citySlug: string | null
  title: string
  videoSrc?: string
  image?: PoiImage
  imageAlt?: string
  onClose: () => void
  finalFocus?: DrawerProps['finalFocus']
}

export default function CityDrawer({
  citySlug,
  title,
  videoSrc,
  image,
  imageAlt,
  onClose,
  finalFocus,
}: CityDrawerProps) {
  const t = useTranslations('map.drawer')
  const videoRef = useRef<HTMLVideoElement>(null)

  const pauseVideo = useCallback(() => {
    videoRef.current?.pause()
  }, [])

  return (
    <Drawer
      open={citySlug !== null}
      title={title}
      closeLabel={t('close')}
      onClose={onClose}
      onBeforeClose={pauseVideo}
      finalFocus={finalFocus}
    >
      {videoSrc && (
        <video
          ref={videoRef}
          controls
          playsInline
          preload="none"
          className={cn(FOCUS_RING, 'h-[60dvh] w-full bg-black object-cover')}
          src={videoSrc}
        />
      )}
      {image && (
        <figure>
          <Image
            src={image.src}
            alt={imageAlt ?? ''}
            width={image.width}
            height={image.height}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="block aspect-3/2 h-auto w-full rounded-md object-cover"
          />
          {image.credit && (
            <figcaption>
              <PhotoCredit credit={image.credit} />
            </figcaption>
          )}
        </figure>
      )}
      {isStoryId(citySlug) && t.has(`stories.${citySlug}.text`) && (
        <>
          <p className="mt-6 leading-snug text-white/80">{t(`stories.${citySlug}.text`)}</p>
          <p className="mt-4 text-sm text-white/50">
            {t('source')} {t(`stories.${citySlug}.source`)}
          </p>
        </>
      )}
    </Drawer>
  )
}
