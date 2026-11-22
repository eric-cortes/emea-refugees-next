import { FOCUS_RING } from '@/components/UI/focus-ring'
import { cn } from '@/lib/cn'
import type { ArticleKey, PageSlug } from '@/lib/message-keys'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import type { PageCity, CityImage } from '@/constants/cities'
import { ExternalLink, PhotoCredit, SectionHeading } from '@/components/UI'
import { getSource, SOURCE_GROUPS, type Source } from '@/constants/sources'
import ChapterNav from './ChapterNav'
import ShareLinks from './ShareLinks'

interface CityArticleProps {
  city: PageCity
}

const PARAGRAPH_KEYS = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'] as const
const ACTOR_KEYS = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'] as const

const FOOTNOTE_PATTERN = /<fn>([^<]+)<\/fn>/g

function collectSourceIds(texts: string[]): Source['id'][] {
  const knownIds = SOURCE_GROUPS.flatMap(group => group.items).map(source => source.id)
  const ids: Source['id'][] = []
  texts.forEach(text => {
    for (const match of text.matchAll(FOOTNOTE_PATTERN)) {
      const id = knownIds.find(id => id === match[1])
      if (id && !ids.includes(id)) ids.push(id)
    }
  })
  return ids
}

export default function CityArticle({ city }: CityArticleProps) {
  const t = useTranslations('cities')
  const articleKey = <Key extends ArticleKey>(key: Key) =>
    `${city.slug}.${key}` as Extract<Parameters<typeof t>[0], `${PageSlug}.${Key}`>
  const tCities = useTranslations('cities')
  const tShare = useTranslations('common.share')
  const tSources = useTranslations('sources')
  const tCommon = useTranslations('common')
  const [hero, ...rest] = city.images
  const paragraphKeys = PARAGRAPH_KEYS.filter(key => t.has(articleKey(key)))
  const actorKeys = ACTOR_KEYS.filter(key => t.has(articleKey(`actors.${key}.name`)))
  const sources = collectSourceIds([
    ...paragraphKeys.map(key => t.raw(articleKey(key)) as string),
    ...actorKeys.map(key => t.raw(articleKey(`actors.${key}.role`)) as string),
  ]).flatMap(id => getSource(id) ?? [])
  const numberOf = (id: string) => sources.findIndex(source => source.id === id) + 1
  const renderFootnote = (chunks: ReactNode) => {
    const number = numberOf(String(chunks))
    if (!number) return null
    return (
      <sup className="[&+sup]:before:content-[',']">
        <Link
          className={cn(FOCUS_RING)}
          href={`#fn-${number}`}
          aria-label={tCities('footnoteLabel', { number })}
        >
          {number}
        </Link>
      </sup>
    )
  }
  const getAlt = (image: CityImage) => t(articleKey(`images.${image.altKey}`))

  return (
    <article className="motion-safe:animate-fade-in mx-auto max-w-176 px-5 py-16 text-article leading-tight md:m-4 md:h-[calc(100dvh-2rem)] md:max-w-none md:overflow-y-auto md:relative md:z-45 md:rounded-2xl md:bg-surface md:px-12 [&_a]:text-action">
      <header>
        <h1 className="font-normal my-2 text-4xl">{t(articleKey('title'))}</h1>
        <p className="mb-3 text-white/50">
          {tCities('articleContext', {
            country: t(articleKey('country')),
            years: t(articleKey('years')),
          })}
        </p>
        <ShareLinks
          text={t(articleKey('title'))}
          twitterLabel={tShare('twitter')}
          facebookLabel={tShare('facebook')}
        />
      </header>
      <div>
        <SectionHeading className="text-article-heading">{t(articleKey('heading'))}</SectionHeading>
        <div className="space-y-4">
          {paragraphKeys.map(key => (
            <p key={key}>{t.rich(articleKey(key), { fn: renderFootnote })}</p>
          ))}
        </div>
      </div>
      {actorKeys.length > 0 && (
        <section className="mt-8 rounded-2xl bg-black/50 px-4 py-3">
          <SectionHeading className="mt-0 text-article-heading">
            {tCities('actorsTitle')}
          </SectionHeading>
          <dl className="space-y-3">
            {actorKeys.map(key => (
              <div key={key}>
                <dt className="font-semibold">{t(articleKey(`actors.${key}.name`))}</dt>
                <dd className="m-0">
                  {t.rich(articleKey(`actors.${key}.role`), { fn: renderFootnote })}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {hero && (
        <div className="my-8">
          <figure>
            <Image
              src={hero.src}
              alt={getAlt(hero)}
              width={hero.width}
              height={hero.height}
              loading="eager"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="block aspect-3/2 h-auto w-full rounded-md object-cover"
            />
            {hero.credit && (
              <figcaption>
                <PhotoCredit credit={hero.credit} />
              </figcaption>
            )}
          </figure>
        </div>
      )}
      {rest.length > 0 && (
        <div className="mb-8 grid grid-cols-2 gap-x-3 gap-y-6">
          {rest.map(image => (
            <figure key={image.src}>
              <Image
                src={image.src}
                alt={getAlt(image)}
                width={image.width}
                height={image.height}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="block aspect-3/2 h-auto w-full rounded-md object-cover"
              />
              {image.credit && (
                <figcaption>
                  <PhotoCredit credit={image.credit} />
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
      {sources.length > 0 && (
        <section>
          <SectionHeading className="text-article-heading">
            {tCities('footnotesTitle')}
          </SectionHeading>
          <ol className="list-decimal space-y-2 pl-5">
            {sources.map((source, index) => (
              <li key={source.id} id={`fn-${index + 1}`}>
                <ExternalLink href={source.url} newTabLabel={tCommon('opensInNewTab')}>
                  {tSources(`titles.${source.id}`)}
                </ExternalLink>
              </li>
            ))}
          </ol>
        </section>
      )}
      <ChapterNav slug={city.slug} />
    </article>
  )
}
