'use client'

import { motion } from 'framer-motion'
import { Phone, Clock, Zap } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { motionVariants, findMotion } from '@/lib/animations'
import type { HeroProps } from '@/types/section.types'

/**
 * HeroUrgency — for emergency services, time-sensitive CTAs.
 * Bold, high-contrast, with a pulsing phone CTA that demands action.
 * Design: Dark backdrop, oversized headline, alert-orange accents.
 */
export function HeroUrgency({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  background = 'gradient-dark',
  alignment = 'left',
  trustBadges,
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  const headlineMotion = findMotion(motionConfig, 'headline')
  const subheadlineMotion = findMotion(motionConfig, 'subheadline')
  const ctaMotion = findMotion(motionConfig, 'cta')
  const ctaPulse = findMotion(motionConfig, 'cta_primary')

  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }

  return (
    <SectionWrapper
      id="hero"
      background={background}
      className={`relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden ${className ?? ''}`}
      padding="lg"
    >
      {/* Urgent diagonal accent stripe */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full bg-accent/8 -skew-x-12 origin-top-right pointer-events-none"
        aria-hidden="true"
      />

      {/* Pulsing urgency dot */}
      <div className="absolute top-6 right-6 sm:top-10 sm:right-10" aria-hidden="true">
        <span className="relative flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-accent" />
        </span>
      </div>

      <Container>
        <div className={`relative z-10 flex flex-col ${alignClasses[alignment]} max-w-3xl ${alignment === 'center' ? 'mx-auto' : ''}`}>

          {/* Urgency indicator */}
          <motion.div
            className="flex items-center gap-2 mb-6"
            initial={noMotion ? undefined : { opacity: 0, x: -10 }}
            whileInView={noMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <Zap size={16} className="text-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Available Now
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tight"
            {...(noMotion ? {} : headlineMotion ? motionVariants(headlineMotion) : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 } })}
            viewport={{ once: true }}
          >
            {headline}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="mt-5 text-lg sm:text-xl max-w-2xl opacity-80 leading-relaxed"
            {...(noMotion ? {} : subheadlineMotion ? motionVariants(subheadlineMotion) : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.15 } })}
            viewport={{ once: true }}
          >
            {subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className={`mt-8 flex flex-wrap gap-4 ${mobileLayout === 'stacked' ? 'flex-col sm:flex-row' : 'flex-row'}`}
            {...(noMotion ? {} : ctaMotion ? motionVariants(ctaMotion) : { initial: { opacity: 0, y: 20, scale: 0.95 }, whileInView: { opacity: 1, y: 0, scale: 1 }, transition: { delay: 0.3 } })}
            viewport={{ once: true }}
          >
            <motion.div
              {...(noMotion || !ctaPulse ? {} : {
                animate: { scale: [1, 1.04, 1] },
                transition: {
                  duration: 0.6,
                  delay: (ctaPulse.delay ?? 8000) / 1000,
                  repeat: Infinity,
                  repeatDelay: (ctaPulse.interval ?? 8000) / 1000,
                },
              })}
            >
              <Button
                cta={ctaPrimary}
                variant="primary"
                size="lg"
                className="gap-2 shadow-lg shadow-accent/25"
              />
            </motion.div>

            {ctaSecondary && (
              <Button
                cta={ctaSecondary}
                variant="secondary"
                size="lg"
              />
            )}
          </motion.div>

          {/* Trust badges */}
          {trustBadges && trustBadges.length > 0 && (
            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={noMotion ? undefined : { opacity: 0 }}
              whileInView={noMotion ? undefined : { opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              {trustBadges.map((badge) => (
                <Badge key={badge} variant="outline" className="gap-1.5 text-text-on-dark/70 border-text-on-dark/20">
                  {badge}
                </Badge>
              ))}
            </motion.div>
          )}
        </div>
      </Container>
    </SectionWrapper>
  )
}
