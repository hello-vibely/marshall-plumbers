'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { motionVariants, findMotion } from '@/lib/animations'
import type { HeroProps } from '@/types/section.types'

/**
 * HeroStandard — the flexible default.
 * Clean, balanced, works with any alignment or background.
 * Design: No gimmicks — strong typography, generous space,
 * clear visual hierarchy. The Swiss Army knife of heroes.
 */
export function HeroStandard({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  background = 'gradient-dark',
  alignment = 'center',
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

  const alignContainer = {
    left: 'items-start text-left',
    center: 'items-center text-center mx-auto',
    right: 'items-end text-right ml-auto',
  }

  return (
    <SectionWrapper
      id="hero"
      background={background}
      className={`relative min-h-[75vh] sm:min-h-[80vh] flex items-center ${className ?? ''}`}
      padding="lg"
    >
      <Container>
        <div className={`relative z-10 flex flex-col max-w-3xl ${alignContainer[alignment]}`}>

          {/* Headline */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight"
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
            className={`mt-8 flex flex-wrap gap-4 ${alignment === 'center' ? 'justify-center' : ''} ${mobileLayout === 'stacked' ? 'flex-col sm:flex-row' : 'flex-row'}`}
            {...(noMotion ? {} : ctaMotion ? motionVariants(ctaMotion) : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.3 } })}
            viewport={{ once: true }}
          >
            <Button cta={ctaPrimary} variant="primary" size="lg" />
            {ctaSecondary && (
              <Button cta={ctaSecondary} variant="secondary" size="lg" />
            )}
          </motion.div>

          {/* Trust badges */}
          {trustBadges && trustBadges.length > 0 && (
            <motion.div
              className={`mt-10 flex flex-wrap gap-3 ${alignment === 'center' ? 'justify-center' : ''}`}
              initial={noMotion ? undefined : { opacity: 0 }}
              whileInView={noMotion ? undefined : { opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.4 }}
            >
              {trustBadges.map((badge) => (
                <Badge key={badge} variant="outline" className="border-current/15 text-current/60">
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
