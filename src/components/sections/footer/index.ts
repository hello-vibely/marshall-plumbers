import { FooterSimple } from './FooterSimple'
import { FooterStandard } from './FooterStandard'
import { FooterComprehensive } from './FooterComprehensive'

export const footerComponents = {
  'footer-simple': FooterSimple,
  'footer-standard': FooterStandard,
  'footer-comprehensive': FooterComprehensive,
} as const

export type FooterVariant = keyof typeof footerComponents

export { FooterSimple, FooterStandard, FooterComprehensive }
