import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: 'security',
  },
  trailingSlash: true,
}

export default withNextIntl(nextConfig)
