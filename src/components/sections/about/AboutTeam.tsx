'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { AboutProps } from '@/types/section.types'

/**
 * AboutTeam — Team/company overview section.
 * Design: Full-width text block with large headline and narrative content.
 * Clean, editorial feel. Good for professional services.
 */
export function AboutTeam({
  headline,
  content,
  background = 'white',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: AboutProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  return (
    <SectionWrapper
      id="about"
      background={background}
      className={className}
      padding="lg"
    >
      <Container>
        <motion.div
          className="max-w-3xl mx-auto"
          initial={noMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              About Us
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary text-center">
            {headline}
          </h2>

          <div className="mt-6 text-base sm:text-lg leading-relaxed text-text-muted whitespace-pre-line text-center">
            {content}
          </div>

          {/* Decorative divider */}
          <div className="mt-10 flex items-center justify-center gap-3" aria-hidden="true">
            <div className="w-8 h-px bg-accent/30" />
            <div className="w-2 h-2 rounded-full bg-accent/20" />
            <div className="w-8 h-px bg-accent/30" />
          </div>
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
