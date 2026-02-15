'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import type { FAQProps } from '@/types/section.types'

/**
 * FaqTwoColumn — Side-by-side Q&A pairs in a two-column grid.
 * Design: All answers visible at once (no accordion). Clean, scannable.
 * Good for shorter FAQ lists where hiding answers isn't needed.
 */
export function FaqTwoColumn({
  heading,
  items,
  schema,
  fallbackCta,
  background = 'light',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: FAQProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const itemsMotion = findMotion(motionConfig, 'items')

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

        <motion.div
          className="grid gap-8 grid-cols-1 md:grid-cols-2"
          initial={noMotion ? undefined : 'hidden'}
          whileInView={noMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.1 }}
          variants={noMotion ? undefined : {
            hidden: {},
            visible: {
              transition: {
                staggerChildren: (itemsMotion?.stagger_delay ?? 80) / 1000,
              },
            },
          }}
        >
          {items.map((item) => (
            <motion.div
              key={item.question}
              className="flex flex-col"
              variants={noMotion ? undefined : {
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
              }}
            >
              <h3 className="text-base font-semibold text-text-primary">
                {item.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {item.answer}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {fallbackCta && (
          <div className="mt-10 text-center">
            <p className="text-sm text-text-muted mb-3">Need more help?</p>
            <Button cta={fallbackCta} variant="link" />
          </div>
        )}
      </Container>
    </SectionWrapper>
  )
}
