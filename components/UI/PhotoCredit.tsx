import { useTranslations } from 'next-intl'
import type { PhotoCredit as PhotoCreditData } from '@/constants/cities'
import { cn } from '@/lib/cn'
import ExternalLink from './ExternalLink'

export interface PhotoCreditProps {
  credit: PhotoCreditData
  className?: string
}

export default function PhotoCredit({ credit, className }: PhotoCreditProps) {
  const t = useTranslations('common')
  const newTabLabel = t('opensInNewTab')
  const { authorKey, licenseKey, licenseUrl, source } = credit

  return (
    <p className={cn('mt-1 text-xs text-white/50', className)}>
      {t('photoCredit.label')}{' '}
      <ExternalLink href={source} newTabLabel={newTabLabel}>
        {t(`photoCredit.authors.${authorKey}`)}
      </ExternalLink>
      {t('photoCredit.separator')}
      {!licenseKey && t('photoCredit.publicDomain')}
      {licenseKey && licenseUrl && (
        <ExternalLink href={licenseUrl} newTabLabel={newTabLabel}>
          {t(`photoCredit.licenses.${licenseKey}`)}
        </ExternalLink>
      )}
      {licenseKey && !licenseUrl && t(`photoCredit.licenses.${licenseKey}`)}
    </p>
  )
}
