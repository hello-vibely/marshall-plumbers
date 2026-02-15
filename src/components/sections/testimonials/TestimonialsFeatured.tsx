'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { StarRating } from '@/components/ui/StarRating'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { TestimonialsProps } from '@/types/section.types'

/**
 * TestimonialsFeatured — One large hero testimonial, smaller supporting ones below.
 * Design: The first testimonial gets full-width treatment with large text,
 * remaining items display in a compact row beneath.
 */
export function TestimonialsFeatured({
  heading,
  items,
  background = 'light',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: TestimonialsProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  const [featured, ...rest] = items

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

        {/* Featured testimonial */}
        {featured && (
          <motion.blockquote
            className="relative mx-auto max-w-3xl text-center mb-16"
            initial={noMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            {/* Large quote icon */}
            <Quote size={40} className="mx-auto mb-6 text-accent/20" />

            <StarRating rating={featured.rating} size={22} className="justify-center mb-6" />

            <p className="text-xl sm:text-2xl leading-relaxed text-text-primary font-medium">
              {featured.quote}
            </p>

            <footer className="mt-6 flex flex-col items-center gap-1">
              <cite className="not-italic text-base font-semibold text-text-primary">
                {featured.name}
              </cite>
              {featured.role && (
                <span className="text-sm text-text-muted">{featured.role}</span>
              )}
            </footer>

            {/* Decorative line below */}
            <div className="mt-8 mx-auto w-16 h-px bg-accent/30" aria-hidden="true" />
          </motion.blockquote>
        )}

        {/* Supporting testimonials */}
        {rest.length > 0 && (
          <motion.div
            className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            initial={noMotion ? undefined : 'hidden'}
            whileInView={noMotion ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.1 }}
            variants={noMotion ? undefined : {
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {rest.map((item) => (
              <motion.blockquote
                key={item.name}
                className="flex flex-col rounded-lg border border-gray-100 bg-white/80 p-5"
                variants={noMotion ? undefined : {
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                }}
              >
                <StarRating rating={item.rating} size={14} className="mb-2" />
                <p className="text-sm leading-relaxed text-text-muted flex-1">
                  {item.quote}
                </p>
                <cite className="mt-3 not-italic text-xs font-semibold text-text-primary">
                  {item.name}
                </cite>
              </motion.blockquote>
            ))}
          </motion.div>
        )}
      </Container>
    </SectionWrapper>
  )
}
