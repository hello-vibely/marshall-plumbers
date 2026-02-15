'use client'

import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Icon } from '@/components/ui/Icon'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import type { FeaturesProps } from '@/types/section.types'

/**
 * FeaturesAlternating — Zig-zag layout alternating image left/right per row.
 * Design: Each feature gets a full row — image on one side, text on the other,
 * flipping each row. Great for storytelling and visual services.
 */
export function FeaturesAlternating({
  heading,
  subheading,
  items,
  background = 'light',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: FeaturesProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const itemsMotion = findMotion(motionConfig, 'items')

  return (
    <SectionWrapper
      id="features"
      background={background}
      className={className}
      padding="lg"
    >
      <Container>
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4 text-lg text-text-muted leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        {/* Alternating rows */}
        <div className="flex flex-col gap-16 lg:gap-24">
          {items.map((item, index) => {
            const isEven = index % 2 === 0
            return (
              <motion.div
                key={item.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center`}
                initial={noMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (itemsMotion?.stagger_delay ?? 0) / 1000 * index,
                  ease: [0, 0, 0.2, 1],
                }}
              >
                {/* Image placeholder */}
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface-warm ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-text-muted/30">
                    <Camera size={36} strokeWidth={1} />
                    <span className="text-xs">Feature image</span>
                  </div>
                </div>

                {/* Text */}
                <div className={`flex flex-col ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent mb-5">
                    <Icon name={item.icon} size={22} />
                  </div>
                  <h3 className="text-2xl font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-text-muted">
                    {item.description}
                  </p>

                  {/* Decorative line */}
                  <div className="mt-6 w-12 h-0.5 bg-accent/30 rounded-full" aria-hidden="true" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </SectionWrapper>
  )
}
