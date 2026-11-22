import type { MessageKeys, Messages, NestedKeyOf } from 'next-intl'

export type CitySlug = keyof Messages['cities']['names']
export type PageSlug = {
  [Key in keyof Messages['cities']]: Messages['cities'][Key] extends { title: string } ? Key : never
}[keyof Messages['cities']]
type Articles = Messages['cities'][PageSlug]
export type ArticleKey = MessageKeys<Articles, NestedKeyOf<Articles>>
export type ImageKey = {
  [Slug in PageSlug]: keyof Messages['cities'][Slug]['images']
}[PageSlug]
export type RegionId = keyof Messages['mapTest']['countries']
export type PoiId = keyof Messages['map']['drawer']['images']
export type StoryId = keyof Messages['map']['drawer']['stories']

export function isStoryId(value: string | null): value is StoryId {
  return (
    value !== null &&
    ['damascus', 'lampedusa', 'rome', 'budapest', 'prag', 'warsaw', 'evros', 'drina'].includes(
      value
    )
  )
}
