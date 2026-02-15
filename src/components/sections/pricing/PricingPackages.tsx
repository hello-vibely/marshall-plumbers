'use client'

import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import type { PricingProps } from '@/types/section.types'

/**
 * PricingPackages — Horizontal comparison layout with feature rows.
 * Design: Each package as a vertical column with a shared feature comparison.
 * The highlighted package gets an accent glow effect. Good for 2-3 packages.
 */
export function PricingPackages({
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
  const cardsMotion = findMotion(motionConfig, 'cards')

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
          className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto"
          initial={noMotion ? undefined : 'hidden'}
          whileInView={noMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.1 }}
          variants={noMotion ? undefined : {
            hidden: {},
            visible: {
              transition: {
                staggerChildren: (cardsMotion?.stagger_delay ?? 150) / 1000,
              },
            },
          }}
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl p-6 lg:p-8 ${
                tier.highlighted
                  ? 'bg-accent text-white shadow-xl shadow-accent/20'
                  : 'bg-white border border-gray-200'
              }`}
              variants={noMotion ? undefined : {
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              {/* Package badge */}
              {tier.highlighted && (
                <div className="flex items-center gap-1.5 mb-4 text-white/80">
                  <Sparkles size={14} />
                  <span className="text-xs font-semibold uppercase tracking-wider">Recommended</span>
                </div>
              )}

              <h3 className={`text-xl font-bold ${tier.highlighted ? 'text-white' : 'text-text-primary'}`}>
                {tier.name}
              </h3>

              <div className="mt-3 flex items-baseline gap-1">
                <span className={`text-3xl font-extrabold ${tier.highlighted ? 'text-white' : 'text-text-primary'}`}>
                  {tier.price}
                </span>
                {tier.period && (
                  <span className={`text-sm ${tier.highlighted ? 'text-white/60' : 'text-text-muted'}`}>
                    /{tier.period}
                  </span>
                )}
              </div>

              <ul className="mt-6 flex flex-col gap-2.5 flex-1">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-start gap-2 text-sm ${tier.highlighted ? 'text-white/90' : 'text-text-muted'}`}
                  >
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${tier.highlighted ? 'text-white' : 'text-accent'}`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  cta={tier.cta}
                  variant={tier.highlighted ? 'secondary' : 'primary'}
                  className={`w-full ${tier.highlighted ? 'border-white text-white hover:bg-white/10' : ''}`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
