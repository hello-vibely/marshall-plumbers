'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { CTASectionProps } from '@/types/section.types'

/**
 * CtaFinal — Final page CTA before footer. Last conversion opportunity.
 * Design: Full-width dark or accent background, large centered text,
 * supporting text, and a single dominant CTA. Feels conclusive.
 */
export function CtaFinal({
  headline,
  subheadline,
  supportingText,
  ctaPrimary,
  background = 'gradient-dark',
  textColor,
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: CTASectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  return (
    <SectionWrapper
      id="cta-final"
      background={background}
      textColor={textColor}
      className={className}
      padding="lg"
    >
      <Container narrow>
        <motion.div
          className="flex flex-col items-center text-center"
          initial={noMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            {headline}
          </h2>

          {subheadline && (
            <p className="mt-5 text-lg opacity-80 max-w-xl leading-relaxed">
              {subheadline}
            </p>
          )}

          {supportingText && (
            <p className="mt-3 text-sm opacity-60 max-w-md">
              {supportingText}
            </p>
          )}

          <motion.div
            className="mt-8"
            initial={noMotion ? undefined : { opacity: 0, y: 12 }}
            whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.3 }}
          >
            <Button cta={ctaPrimary} variant="primary" size="lg" className="group" />
          </motion.div>

          {/* Decorative arrow pointing down to CTA */}
          <div className="mt-6 opacity-30" aria-hidden="true">
            <ArrowRight size={18} className="rotate-90" />
          </div>
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
