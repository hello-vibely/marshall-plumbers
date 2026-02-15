'use client'

import { motion } from 'framer-motion'
import { Phone, Star } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { motionVariants, findMotion } from '@/lib/animations'
import type { HeroProps } from '@/types/section.types'

/**
 * HeroTrust — trust-first, for businesses with strong review profiles.
 * Design: The phone number and rating are IMPOSSIBLE to miss.
 * Big, warm, personal. A subtle grain texture adds tactile depth.
 * The CTA pulses gently to maintain urgency without being obnoxious.
 */
export function HeroTrust({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  background = 'gradient-dark',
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
  const ctaPulse = findMotion(motionConfig, 'cta_primary')

  return (
    <SectionWrapper
      id="hero"
      background={background}
      className={`relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden ${className ?? ''}`}
      padding="lg"
    >
      {/* Subtle noise texture for depth */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Warm glow behind content area */}
      <div
        className="absolute left-1/4 top-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container>
        <div className={`relative z-10 flex flex-col ${alignment === 'left' ? 'items-start text-left' : alignment === 'center' ? 'items-center text-center mx-auto' : 'items-end text-right ml-auto'} max-w-3xl`}>

          {/* Trust indicator — rating preview */}
          <motion.div
            className="flex items-center gap-2 mb-6"
            initial={noMotion ? undefined : { opacity: 0, y: -8 }}
            whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-sm text-text-on-dark/60 font-medium">
              Trusted by your neighbours
            </span>
          </motion.div>

          {/* Headline — the biggest thing on the page */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tight"
            {...(noMotion ? {} : headlineMotion ? motionVariants(headlineMotion) : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 } })}
            viewport={{ once: true }}
          >
            {headline}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="mt-5 text-lg sm:text-xl max-w-2xl opacity-75 leading-relaxed"
            {...(noMotion ? {} : subheadlineMotion ? motionVariants(subheadlineMotion) : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.15 } })}
            viewport={{ once: true }}
          >
            {subheadline}
          </motion.p>

          {/* CTAs — phone is dominant */}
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
                className="gap-2.5 shadow-lg shadow-accent/20"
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

          {/* Trust badges — the credibility anchors */}
          {trustBadges && trustBadges.length > 0 && (
            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={noMotion ? undefined : { opacity: 0 }}
              whileInView={noMotion ? undefined : { opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              {trustBadges.map((badge) => (
                <Badge key={badge} variant="outline" className="gap-1.5 text-text-on-dark/60 border-text-on-dark/15">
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
