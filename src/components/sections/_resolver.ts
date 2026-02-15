/**
 * Master section resolver — maps BUILDER:SECTION `type` strings to React components.
 *
 * Usage:
 *   const Component = resolveSection('hero-urgency')
 *   if (Component) return <Component {...props} />
 *
 * Fallback logic:
 *   1. Exact match: 'hero-urgency' → HeroUrgency
 *   2. Family default: 'hero' → HeroStandard (first in family)
 *   3. null (unknown type)
 */

import { heroComponents } from './hero'
import { trustComponents } from './trust'
import { featuresComponents } from './features'
import { testimonialsComponents } from './testimonials'
import { pricingComponents } from './pricing'
import { ctaComponents } from './cta'
import { faqComponents } from './faq'
import { footerComponents } from './footer'
import { contactComponents } from './contact'
import { aboutComponents } from './about'

/** All registered section components */
export const sectionRegistry = {
  ...heroComponents,
  ...trustComponents,
  ...featuresComponents,
  ...testimonialsComponents,
  ...pricingComponents,
  ...ctaComponents,
  ...faqComponents,
  ...footerComponents,
  ...contactComponents,
  ...aboutComponents,
} as const

export type SectionType = keyof typeof sectionRegistry

/** Family defaults — when only a family name is provided (e.g., 'hero' instead of 'hero-urgency') */
const familyDefaults: Record<string, SectionType> = {
  hero: 'hero-standard',
  trust: 'trust-reviews',
  features: 'features-grid',
  testimonials: 'testimonials-grid',
  pricing: 'pricing-tiers',
  cta: 'cta-banner',
  faq: 'faq-accordion',
  footer: 'footer-standard',
  contact: 'contact-form',
  about: 'about-personal',
}

/**
 * Resolve a BUILDER section type string to its React component.
 * Returns null if the type is not recognized.
 */
export function resolveSection(type: string) {
  // 1. Exact match
  if (type in sectionRegistry) {
    return sectionRegistry[type as SectionType]
  }

  // 2. Family default fallback
  if (type in familyDefaults) {
    return sectionRegistry[familyDefaults[type]]
  }

  // 3. Unknown
  return null
}

/** Get all registered section type keys */
export function getRegisteredTypes(): SectionType[] {
  return Object.keys(sectionRegistry) as SectionType[]
}

/** Check if a section type is registered */
export function isSectionRegistered(type: string): type is SectionType {
  return type in sectionRegistry || type in familyDefaults
}
