import { FaqAccordion } from './FaqAccordion'
import { FaqTwoColumn } from './FaqTwoColumn'
import { FaqCategorized } from './FaqCategorized'

export const faqComponents = {
  'faq-accordion': FaqAccordion,
  'faq-two-column': FaqTwoColumn,
  'faq-categorized': FaqCategorized,
} as const

export type FaqVariant = keyof typeof faqComponents

export { FaqAccordion, FaqTwoColumn, FaqCategorized }
