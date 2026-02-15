'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { StarRating } from '@/components/ui/StarRating'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import type { TestimonialsProps } from '@/types/section.types'

/**
 * TestimonialsGrid — Multiple testimonials in a masonry-style grid.
 * Design: Cards of varying content length in a responsive grid,
 * stagger-revealed on scroll. Shows social proof through volume.
 */
export function TestimonialsGrid({
  heading,
  items,
  background = 'white',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: TestimonialsProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const cardsMotion = findMotion(motionConfig, 'cards') || findMotion(motionConfig, 'items')

  return (
    <SectionWrapper
      id="testimonials"
      background={background}
      className={className}
      padding="lg"
    >
      <Container>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center text-text-primary mb-12">
          {heading}
        </h2>

        <motion.div
          className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          initial={noMotion ? undefined : 'hidden'}
          whileInView={noMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.1 }}
          variants={noMotion ? undefined : {
            hidden: {},
            visible: {
              transition: {
                staggerChildren: (cardsMotion?.stagger_delay ?? cardsMotion?.stagger ?? 120) / 1000,
              },
            },
          }}
        >
          {items.map((item) => (
            <motion.blockquote
              key={item.name}
              className="relative flex flex-col rounded-xl bg-white p-6 shadow-sm border border-gray-100"
              variants={noMotion ? undefined : {
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0, 0, 0.2, 1] } },
              }}
            >
              <StarRating rating={item.rating} size={16} className="mb-3" />

              <p className="text-sm sm:text-base leading-relaxed text-text-primary flex-1">
                {item.quote}
              </p>

              <footer className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-accent text-xs font-bold">
                  {item.name.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <cite className="not-italic text-sm font-semibold text-text-primary">
                    {item.name}
                  </cite>
                  {item.source && (
                    <span className="text-xs text-text-muted">{item.source}</span>
                  )}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
