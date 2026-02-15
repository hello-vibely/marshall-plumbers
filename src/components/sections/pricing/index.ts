import { PricingTiers } from './PricingTiers'
import { PricingSimple } from './PricingSimple'
import { PricingQuote } from './PricingQuote'
import { PricingPackages } from './PricingPackages'

export const pricingComponents = {
  'pricing-tiers': PricingTiers,
  'pricing-simple': PricingSimple,
  'pricing-quote': PricingQuote,
  'pricing-packages': PricingPackages,
} as const

export type PricingVariant = keyof typeof pricingComponents

export { PricingTiers, PricingSimple, PricingQuote, PricingPackages }
