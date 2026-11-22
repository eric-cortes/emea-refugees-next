import type { PageCity } from '@/constants/cities'
import CityArticle from './CityArticle'
import CityMap from './CityMap'

interface CityViewProps {
  city: PageCity
}

export default function CityView({ city }: CityViewProps) {
  return (
    <CityMap city={city}>
      <CityArticle city={city} />
    </CityMap>
  )
}
