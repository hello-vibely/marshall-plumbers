'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ContactHeaderProps } from '@/types/section.types'

/**
 * ContactHeader — Page header for the contact page.
 * Design: Clean centered headline + subheadline. Sets the tone
 * for the contact form below. Used on LAUNCHING/COMPREHENSIVE tiers.
 */
export function ContactHeader({
  headline,
  subheadline,
  background = 'light',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: ContactHeaderProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  return (
    <SectionWrapper
      id="contact-header"
      background={background}
      className={className}
      padding="lg"
    >
      <Container narrow>
        <motion.div
          className="text-center"
          initial={noMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
            {headline}
          </h1>
          {subheadline && (
            <p className="mt-4 text-lg text-text-muted leading-relaxed max-w-lg mx-auto">
              {subheadline}
            </p>
          )}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
