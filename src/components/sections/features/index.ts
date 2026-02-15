import { FeaturesGrid } from './FeaturesGrid'
import { FeaturesAlternating } from './FeaturesAlternating'
import { FeaturesCards } from './FeaturesCards'
import { FeaturesTabs } from './FeaturesTabs'

export const featuresComponents = {
  'features-grid': FeaturesGrid,
  'features-alternating': FeaturesAlternating,
  'features-cards': FeaturesCards,
  'features-tabs': FeaturesTabs,
} as const

export type FeaturesVariant = keyof typeof featuresComponents

export { FeaturesGrid, FeaturesAlternating, FeaturesCards, FeaturesTabs }
