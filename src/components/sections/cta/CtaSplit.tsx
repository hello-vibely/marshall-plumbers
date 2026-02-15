'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { CTASectionProps } from '@/types/section.types'

/**
 * CtaSplit — Two-column CTA: text on one side, CTA buttons on the other.
 * Design: Horizontal layout that breaks the visual rhythm of stacked sections.
 * Good for mid-page conversion points.
 */
export function CtaSplit({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  background = 'light',
  textColor,
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: CTASectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  return (
    <SectionWrapper
      id="cta"
      background={background}
      textColor={textColor}
      className={className}
      padding="md"
    >
      <Container>
        <motion.div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-12 rounded-2xl bg-white/80 border border-gray-100 p-8 lg:p-12"
          initial={noMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {/* Text side */}
          <div className="flex-1">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
              {headline}
            </h2>
            {subheadline && (
              <p className="mt-3 text-base text-text-muted leading-relaxed max-w-lg">
                {subheadline}
              </p>
            )}
          </div>

          {/* CTA side */}
          <div className={`flex shrink-0 gap-3 ${mobileLayout === 'stacked' ? 'flex-col sm:flex-row' : 'flex-row'}`}>
            <Button cta={ctaPrimary} variant="primary" size="lg" />
            {ctaSecondary && (
              <Button cta={ctaSecondary} variant="secondary" size="lg" />
            )}
          </div>
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
