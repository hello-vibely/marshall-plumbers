'use client'

import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { motionVariants, findMotion } from '@/lib/animations'
import type { HeroProps } from '@/types/section.types'

/**
 * HeroVisual — for visual/aesthetic services (landscaping, painting, design).
 * Split layout: text left, image placeholder right.
 * Design: Clean asymmetric grid, the image area is the star.
 * On mobile: image becomes a top banner, text stacks below.
 */
export function HeroVisual({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  background = 'light',
  alignment = 'left',
  trustBadges,
  imageDirection,
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  const headlineMotion = findMotion(motionConfig, 'headline')
  const subheadlineMotion = findMotion(motionConfig, 'subheadline')
  const ctaMotion = findMotion(motionConfig, 'cta')
  const badgesMotion = findMotion(motionConfig, 'trust-badges') || findMotion(motionConfig, 'trust_badges')

  return (
    <SectionWrapper
      id="hero"
      background={background}
      className={`relative min-h-[80vh] flex items-center ${className ?? ''}`}
      padding="lg"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Text column */}
          <div className="flex flex-col order-2 lg:order-1">

            {/* Trust badges above headline */}
            {trustBadges && trustBadges.length > 0 && (
              <motion.div
                className="flex flex-wrap gap-2 mb-6"
                {...(noMotion ? {} : badgesMotion ? motionVariants(badgesMotion) : { initial: { opacity: 0 }, whileInView: { opacity: 1 }, transition: { duration: 0.4 } })}
                viewport={{ once: true }}
              >
                {trustBadges.map((badge) => (
                  <Badge key={badge} variant="accent" className="text-xs font-semibold">
                    {badge}
                  </Badge>
                ))}
              </motion.div>
            )}

            {/* Headline */}
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-text-primary"
              {...(noMotion ? {} : headlineMotion ? motionVariants(headlineMotion) : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 } })}
              viewport={{ once: true }}
            >
              {headline}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="mt-5 text-lg text-text-muted leading-relaxed max-w-lg"
              {...(noMotion ? {} : subheadlineMotion ? motionVariants(subheadlineMotion) : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.15 } })}
              viewport={{ once: true }}
            >
              {subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              className={`mt-8 flex flex-wrap gap-4 ${mobileLayout === 'stacked' ? 'flex-col sm:flex-row' : 'flex-row'}`}
              {...(noMotion ? {} : ctaMotion ? motionVariants(ctaMotion) : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.3 } })}
              viewport={{ once: true }}
            >
              <Button cta={ctaPrimary} variant="primary" size="lg" />
              {ctaSecondary && (
                <Button cta={ctaSecondary} variant="link" size="lg" className="text-text-muted" />
              )}
            </motion.div>
          </div>

          {/* Image placeholder column */}
          <motion.div
            className="relative order-1 lg:order-2"
            initial={noMotion ? undefined : { opacity: 0, x: 30 }}
            whileInView={noMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative aspect-[4/3] lg:aspect-[3/4] rounded-2xl overflow-hidden bg-surface-warm">
              {/* Placeholder with image direction hint */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-text-muted/40 p-8">
                <Camera size={48} strokeWidth={1} />
                {imageDirection && (
                  <p className="text-sm text-center max-w-xs leading-relaxed">
                    {imageDirection}
                  </p>
                )}
              </div>

              {/* Decorative corner accent */}
              <div className="absolute top-0 left-0 w-16 h-16" aria-hidden="true">
                <div className="absolute top-3 left-3 w-8 h-px bg-accent" />
                <div className="absolute top-3 left-3 w-px h-8 bg-accent" />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  )
}
