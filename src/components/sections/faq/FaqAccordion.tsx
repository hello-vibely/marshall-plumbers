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
 * FaqAccordion — Classic expandable accordion FAQ.
 * Design: Clean stacked rows, one open at a time by default.
 * Chevron rotates on expand. Smooth height animation.
 */
export function FaqAccordion({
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

  return (
    <SectionWrapper
      id="faq"
      background={background}
      className={className}
      padding="lg"
    >
      <Container narrow>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center text-text-primary mb-10">
          {heading}
        </h2>

        <div className="flex flex-col divide-y divide-gray-200">
          {items.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.question} className="py-4">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-semibold text-text-primary">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: noMotion ? 0 : 0.2 }}
                    className="shrink-0 text-text-muted"
                  >
                    <ChevronDown size={20} />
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
                      <p className="pt-3 text-sm sm:text-base leading-relaxed text-text-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Fallback CTA */}
        {fallbackCta && (
          <div className="mt-10 text-center">
            <p className="text-sm text-text-muted mb-3">Still have questions?</p>
            <Button cta={fallbackCta} variant="link" />
          </div>
        )}
      </Container>
    </SectionWrapper>
  )
}
