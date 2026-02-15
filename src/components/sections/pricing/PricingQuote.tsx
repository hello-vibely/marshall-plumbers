'use client'

import { motion } from 'framer-motion'
import { MessageSquare } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { PricingProps } from '@/types/section.types'

/**
 * PricingQuote — "Get a quote" style for custom/variable pricing.
 * Design: Inviting message explaining that pricing is custom,
 * with a prominent CTA to request a quote. Lists what affects pricing.
 */
export function PricingQuote({
  heading,
  subheading,
  tiers,
  background = 'light',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: PricingProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const tier = tiers[0]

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
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-6">
            <MessageSquare size={28} />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4 text-lg text-text-muted leading-relaxed max-w-lg">
              {subheading}
            </p>
          )}

          {/* What affects pricing */}
          {tier && tier.features.length > 0 && (
            <div className="mt-8 w-full max-w-md rounded-xl bg-white border border-gray-100 p-6">
              <p className="text-sm font-semibold text-text-primary mb-3">
                Pricing depends on:
              </p>
              <ul className="flex flex-col gap-2">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-text-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tier && (
            <div className="mt-8">
              <Button cta={tier.cta} variant="primary" size="lg" />
            </div>
          )}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
