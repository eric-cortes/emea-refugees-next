import type common from './messages/en/common.json'
import type map from './messages/en/map.json'
import type cities from './messages/en/cities.json'
import type mapTest from './messages/en/mapTest.json'
import type impressum from './messages/en/impressum.json'
import type sources from './messages/en/sources.json'

declare module 'next-intl' {
  interface AppConfig {
    Locale: 'en' | 'de'
    Messages: {
      common: typeof common
      map: typeof map
      cities: typeof cities
      mapTest: typeof mapTest
      impressum: typeof impressum
      sources: typeof sources
    }
  }
}
