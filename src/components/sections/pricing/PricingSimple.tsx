'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { PricingProps } from '@/types/section.types'

/**
 * PricingSimple — Single-price or "from" price with a CTA.
 * Design: Centered, minimal layout. One bold price, brief description,
 * and a strong CTA. Perfect for services with a single pricing model.
 */
export function PricingSimple({
  heading,
  subheading,
  currency = 'NZD',
  tiers,
  background = 'white',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: PricingProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const tier = tiers[0]

  if (!tier) return null

  return (
    <SectionWrapper
      id="pricing"
      background={background}
      className={className}
      padding="lg"
    >
      <Container narrow>
        <motion.div
          className="flex flex-col items-center text-center"
          initial={noMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4 text-lg text-text-muted leading-relaxed max-w-lg">
              {subheading}
            </p>
          )}

          {/* Price card */}
          <div className="mt-10 w-full max-w-md rounded-2xl border-2 border-accent bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
              {tier.name}
            </p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-5xl sm:text-6xl font-extrabold text-text-primary">
                {tier.price}
              </span>
              {tier.period && (
                <span className="text-lg text-text-muted">/{tier.period}</span>
              )}
            </div>

            {tier.features.length > 0 && (
              <p className="mt-4 text-sm text-text-muted">
                {tier.features.join(' · ')}
              </p>
            )}

            <div className="mt-6">
              <Button cta={tier.cta} variant="primary" size="lg" className="w-full" />
            </div>
          </div>
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
