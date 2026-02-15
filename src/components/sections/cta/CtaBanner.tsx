'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion, motionVariants } from '@/lib/animations'
import type { CTASectionProps } from '@/types/section.types'

/**
 * CtaBanner — Full-width banner CTA with bold headline + dual CTAs.
 * Design: Strong background color (typically accent or dark), centered text,
 * large headline, and one or two prominent buttons.
 */
export function CtaBanner({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  urgency,
  background = 'accent',
  textColor,
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: CTASectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const headlineMotion = findMotion(motionConfig, 'headline')
  const ctaMotion = findMotion(motionConfig, 'cta')

  return (
    <SectionWrapper
      id="cta"
      background={background}
      textColor={textColor}
      className={className}
      padding="lg"
    >
      <Container narrow>
        <div className="flex flex-col items-center text-center">
          {/* Urgency badge */}
          {urgency && (
            <motion.div
              className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-sm rounded-full text-xs font-semibold"
              initial={noMotion ? undefined : { opacity: 0, scale: 0.9 }}
              whileInView={noMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              {urgency}
            </motion.div>
          )}

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
            {...(noMotion ? {} : headlineMotion ? motionVariants(headlineMotion) : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 } })}
            viewport={{ once: true }}
          >
            {headline}
          </motion.h2>

          {subheadline && (
            <p className="mt-4 text-lg opacity-80 max-w-lg leading-relaxed">
              {subheadline}
            </p>
          )}

          <motion.div
            className={`mt-8 flex flex-wrap justify-center gap-4 ${mobileLayout === 'stacked' ? 'flex-col sm:flex-row items-center' : ''}`}
            {...(noMotion ? {} : ctaMotion ? motionVariants(ctaMotion) : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.2 } })}
            viewport={{ once: true }}
          >
            <Button cta={ctaPrimary} variant="primary" size="lg" />
            {ctaSecondary && (
              <Button cta={ctaSecondary} variant="secondary" size="lg" />
            )}
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  )
}
