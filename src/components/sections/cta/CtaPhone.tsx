'use client'

import { motion } from 'framer-motion'
import { Phone, Clock, MapPin } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion, motionVariants } from '@/lib/animations'
import type { CTASectionProps } from '@/types/section.types'

/**
 * CtaPhone — Phone-call focused CTA with business details.
 * Design: Prominent phone number, supporting info (hours, address),
 * and a large call button. Perfect for service businesses
 * where phone is the primary conversion action.
 */
export function CtaPhone({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  address,
  hours,
  background = 'gradient-dark',
  textColor,
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: CTASectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const ctaMotion = findMotion(motionConfig, 'cta')

  return (
    <SectionWrapper
      id="cta-phone"
      background={background}
      textColor={textColor}
      className={className}
      padding="lg"
    >
      <Container narrow>
        <div className="flex flex-col items-center text-center">
          {/* Phone icon with ring effect */}
          <motion.div
            className="relative mb-6"
            initial={noMotion ? undefined : { opacity: 0, scale: 0.8 }}
            whileInView={noMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white">
              <Phone size={28} />
            </div>
            {/* Pulse ring */}
            {!noMotion && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-accent"
                animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                aria-hidden="true"
              />
            )}
          </motion.div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {headline}
          </h2>

          {subheadline && (
            <p className="mt-3 text-lg opacity-80 max-w-lg leading-relaxed">
              {subheadline}
            </p>
          )}

          {/* Business details */}
          {(hours || address) && (
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm opacity-70">
              {hours && (
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{hours}</span>
                </div>
              )}
              {address && (
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{address}</span>
                </div>
              )}
            </div>
          )}

          {/* Call CTA */}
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
