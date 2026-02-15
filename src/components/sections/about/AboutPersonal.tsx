'use client'

import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { AboutProps } from '@/types/section.types'

/**
 * AboutPersonal — Personal/founder story section.
 * Design: Split layout — photo placeholder on one side, personal narrative
 * on the other. Warm, approachable feel. Good for owner-operator businesses.
 */
export function AboutPersonal({
  headline,
  content,
  imageDirection,
  background = 'light',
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Photo placeholder */}
          <motion.div
            className="relative aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden bg-surface-warm order-1"
            initial={noMotion ? undefined : { opacity: 0, x: -20 }}
            whileInView={noMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-text-muted/30 p-8">
              <Camera size={40} strokeWidth={1} />
              {imageDirection && (
                <p className="text-sm text-center max-w-xs leading-relaxed">
                  {imageDirection}
                </p>
              )}
            </div>

            {/* Decorative corner bracket */}
            <div className="absolute bottom-4 right-4" aria-hidden="true">
              <div className="w-8 h-px bg-accent/40" />
              <div className="w-px h-8 bg-accent/40 ml-auto" />
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            className="flex flex-col order-2"
            initial={noMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {/* Small label */}
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              Our Story
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
              {headline}
            </h2>

            <div className="mt-5 text-base leading-relaxed text-text-muted whitespace-pre-line">
              {content}
            </div>

            {/* Decorative rule */}
            <div className="mt-8 w-12 h-0.5 bg-accent/30 rounded-full" aria-hidden="true" />
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  )
}
