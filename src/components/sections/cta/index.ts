import { CtaBanner } from './CtaBanner'
import { CtaSplit } from './CtaSplit'
import { CtaFloating } from './CtaFloating'
import { CtaFinal } from './CtaFinal'
import { CtaPhone } from './CtaPhone'

export const ctaComponents = {
  'cta-banner': CtaBanner,
  'cta-split': CtaSplit,
  'cta-floating': CtaFloating,
  'cta-final': CtaFinal,
  'cta-phone': CtaPhone,
} as const

export type CtaVariant = keyof typeof ctaComponents

export { CtaBanner, CtaSplit, CtaFloating, CtaFinal, CtaPhone }
