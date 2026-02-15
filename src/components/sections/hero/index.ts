import { HeroUrgency } from './HeroUrgency'
import { HeroAuthority } from './HeroAuthority'
import { HeroVisual } from './HeroVisual'
import { HeroStandard } from './HeroStandard'
import { HeroTrust } from './HeroTrust'

export const heroComponents = {
  'hero-urgency': HeroUrgency,
  'hero-authority': HeroAuthority,
  'hero-visual': HeroVisual,
  'hero-standard': HeroStandard,
  'hero-trust': HeroTrust,
} as const

export type HeroVariant = keyof typeof heroComponents

export { HeroUrgency, HeroAuthority, HeroVisual, HeroStandard, HeroTrust }
