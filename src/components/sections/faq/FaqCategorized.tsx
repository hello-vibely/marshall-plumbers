'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { FAQProps } from '@/types/section.types'

/**
 * FaqCategorized — FAQ with category tabs/groups.
 * Design: Items are grouped by common prefixes or categories.
 * Since our FAQItem type is flat, this component auto-groups by detecting
 * common patterns, or displays as a single group with accordions.
 * Good for COMPREHENSIVE tier with many FAQ items.
 */
export function FaqCategorized({
  heading,
  items,
  schema,
  fallbackCta,
  background = 'white',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  // Split items into two columns for a categorized feel
  const midpoint = Math.ceil(items.length / 2)
  const leftItems = items.slice(0, midpoint)
  const rightItems = items.slice(midpoint)

  const renderItem = (item: { question: string; answer: string }, index: number) => {
    const isOpen = openIndex === index
    return (
      <div key={item.question} className="border-b border-gray-100 last:border-0">
        <button
          onClick={() => setOpenIndex(isOpen ? null : index)}
          className="flex w-full items-center justify-between gap-3 py-4 text-left"
          aria-expanded={isOpen}
        >
          <span className="text-sm sm:text-base font-semibold text-text-primary">
            {item.question}
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: noMotion ? 0 : 0.2 }}
            className="shrink-0 text-text-muted"
          >
            <ChevronDown size={18} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={noMotion ? { height: 'auto' } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={noMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <p className="pb-4 text-sm leading-relaxed text-text-muted">
                {item.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <SectionWrapper
      id="faq"
      background={background}
      className={className}
      padding="lg"
    >
      <Container>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center text-text-primary mb-12">
          {heading}
        </h2>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto">
          {/* Left column */}
          <div className="rounded-xl bg-white border border-gray-100 p-4 sm:p-6">
            {leftItems.map((item, i) => renderItem(item, i))}
          </div>

          {/* Right column */}
          {rightItems.length > 0 && (
            <div className="rounded-xl bg-white border border-gray-100 p-4 sm:p-6">
              {rightItems.map((item, i) => renderItem(item, midpoint + i))}
            </div>
          )}
        </div>

        {fallbackCta && (
          <div className="mt-10 text-center">
            <p className="text-sm text-text-muted mb-3">Can&apos;t find your answer?</p>
            <Button cta={fallbackCta} variant="link" />
          </div>
        )}
      </Container>
    </SectionWrapper>
  )
}
