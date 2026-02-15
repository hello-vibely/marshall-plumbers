'use client'

import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { motionVariants, findMotion } from '@/lib/animations'
import type { HeroProps } from '@/types/section.types'

/**
 * HeroAuthority — for professional services (legal, dental, accounting).
 * Design: Refined, structured, with a subtle vertical rule accent.
 * Typography-led with quiet confidence. Certifications displayed as a row
 * of distinguished badges. Dark, editorial feel.
 */
export function HeroAuthority({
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

  return (
    <SectionWrapper
      id="hero"
      background={background}
      className={`relative min-h-[80vh] flex items-center overflow-hidden ${className ?? ''}`}
      padding="lg"
    >
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 80px),
                           repeating-linear-gradient(0deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 80px)`,
        }}
        aria-hidden="true"
      />

      <Container>
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">

          {/* Authority marker */}
          <motion.div
            className="flex items-center gap-2.5 mb-8"
            initial={noMotion ? undefined : { opacity: 0, y: -10 }}
            whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <ShieldCheck size={18} className="text-accent" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-text-on-dark/60">
              Licensed &amp; Certified
            </span>
          </motion.div>

          {/* Headline with decorative rule */}
          <motion.div
            className="relative"
            {...(noMotion ? {} : headlineMotion ? motionVariants(headlineMotion) : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 } })}
            viewport={{ once: true }}
          >
            <div className="absolute -left-6 top-0 bottom-0 w-px bg-accent/40 hidden lg:block" aria-hidden="true" />
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
              {headline}
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            className="mt-6 text-lg sm:text-xl max-w-2xl opacity-70 leading-relaxed"
            {...(noMotion ? {} : subheadlineMotion ? motionVariants(subheadlineMotion) : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.15 } })}
            viewport={{ once: true }}
          >
            {subheadline}
          </motion.p>

          {/* Trust badges as distinguished row */}
          {trustBadges && trustBadges.length > 0 && (
            <motion.div
              className="mt-8 flex flex-wrap justify-center gap-6"
              initial={noMotion ? undefined : { opacity: 0 }}
              whileInView={noMotion ? undefined : { opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {trustBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-sm text-text-on-dark/60">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {badge}
                </div>
              ))}
            </motion.div>
          )}

          {/* CTAs */}
          <motion.div
            className={`mt-10 flex flex-wrap justify-center gap-4 ${mobileLayout === 'stacked' ? 'flex-col sm:flex-row items-center' : 'flex-row'}`}
            {...(noMotion ? {} : ctaMotion ? motionVariants(ctaMotion) : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.35 } })}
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
