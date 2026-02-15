'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { StarRating } from '@/components/ui/StarRating'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { TestimonialsProps } from '@/types/section.types'

/**
 * TestimonialsCarousel — Single-testimonial focus with prev/next navigation.
 * Design: Large quote in center, subtle navigation arrows, dot indicators.
 * Great for featured quotes that deserve individual attention.
 */
export function TestimonialsCarousel({
  heading,
  items,
  background = 'light',
  motionConfig,
  starColor,
  mobileLayout = 'stacked',
  className,
}: TestimonialsProps) {
  const [current, setCurrent] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  const goTo = useCallback((index: number) => {
    setCurrent((index + items.length) % items.length)
  }, [items.length])

  const item = items[current]

  return (
    <SectionWrapper
      id="testimonials"
      background={background}
      className={className}
      padding="lg"
    >
      <Container narrow>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center text-text-primary mb-12">
          {heading}
        </h2>

        <div className="relative">
          {/* Prev / Next arrows */}
          {items.length > 1 && (
            <>
              <button
                onClick={() => goTo(current - 1)}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md border border-gray-100 text-text-muted hover:text-text-primary transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => goTo(current + 1)}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md border border-gray-100 text-text-muted hover:text-text-primary transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* Quote */}
          <AnimatePresence mode="wait">
            {item && (
              <motion.blockquote
                key={current}
                className="flex flex-col items-center text-center px-4"
                initial={noMotion ? undefined : { opacity: 0, x: 30 }}
                animate={noMotion ? undefined : { opacity: 1, x: 0 }}
                exit={noMotion ? undefined : { opacity: 0, x: -30 }}
                transition={{ duration: 0.25 }}
              >
                {/* Opening quote mark */}
                <span className="text-6xl font-serif text-accent/20 leading-none select-none mb-4" aria-hidden="true">
                  &ldquo;
                </span>

                <StarRating rating={item.rating} size={18} className="mb-4" />

                <p className="text-lg sm:text-xl leading-relaxed text-text-primary max-w-2xl">
                  {item.quote}
                </p>

                <footer className="mt-6 flex flex-col items-center gap-1">
                  <cite className="not-italic text-base font-semibold text-text-primary">
                    {item.name}
                  </cite>
                  {item.role && (
                    <span className="text-sm text-text-muted">{item.role}</span>
                  )}
                  {item.source && (
                    <span className="text-xs text-text-muted/60 uppercase tracking-wider mt-1">
                      via {item.source}
                    </span>
                  )}
                </footer>
              </motion.blockquote>
            )}
          </AnimatePresence>

          {/* Dot indicators */}
          {items.length > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-accent' : 'w-2 bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </SectionWrapper>
  )
}
