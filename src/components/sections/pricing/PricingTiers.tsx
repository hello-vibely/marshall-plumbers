'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import type { PricingProps } from '@/types/section.types'

/**
 * PricingTiers — Classic side-by-side pricing columns.
 * Design: 2-4 tier cards, highlighted tier gets accent border + scale bump.
 * Each tier shows price, feature list with check marks, and a CTA.
 */
export function PricingTiers({
  heading,
  subheading,
  currency = 'NZD',
  tiers,
  background = 'light',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: PricingProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const cardsMotion = findMotion(motionConfig, 'cards') || findMotion(motionConfig, 'items')

  const colClass = tiers.length <= 2
    ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
    : tiers.length === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'

  return (
    <SectionWrapper
      id="pricing"
      background={background}
      className={className}
      padding="lg"
    >
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4 text-lg text-text-muted leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        <motion.div
          className={`grid gap-6 lg:gap-8 ${colClass}`}
          initial={noMotion ? undefined : 'hidden'}
          whileInView={noMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.1 }}
          variants={noMotion ? undefined : {
            hidden: {},
            visible: {
              transition: {
                staggerChildren: (cardsMotion?.stagger_delay ?? 120) / 1000,
              },
            },
          }}
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              className={`relative flex flex-col rounded-xl p-6 lg:p-8 ${
                tier.highlighted
                  ? 'border-2 border-accent bg-white shadow-lg scale-[1.02]'
                  : 'border border-gray-200 bg-white'
              }`}
              variants={noMotion ? undefined : {
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0, 0, 0.2, 1] } },
              }}
            >
              {/* Popular badge */}
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              {/* Tier name */}
              <h3 className="text-lg font-semibold text-text-primary">
                {tier.name}
              </h3>

              {/* Price */}
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-text-primary">
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="text-sm text-text-muted">/{tier.period}</span>
                )}
              </div>

              {/* Features */}
              <ul className="mt-6 flex flex-col gap-3 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-text-muted">
                    <Check size={16} className="mt-0.5 text-accent shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8">
                <Button
                  cta={tier.cta}
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  className="w-full"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
