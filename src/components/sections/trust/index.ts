import { TrustReviews } from './TrustReviews'
import { TrustBadges } from './TrustBadges'

export const trustComponents = {
  'trust-reviews': TrustReviews,
  'trust-badges': TrustBadges,
} as const

export type TrustVariant = keyof typeof trustComponents

export { TrustReviews, TrustBadges }
