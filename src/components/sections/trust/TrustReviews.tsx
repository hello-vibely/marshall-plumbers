'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import { Star, ExternalLink } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { StarRating } from '@/components/ui/StarRating'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import { useScrollInView } from '@/hooks/useScrollInView'
import type { TrustReviewsProps } from '@/types/section.types'

export function TrustReviews({
  googleRating,
  googleReviewCount,
  items,
  ctaLink,
  background = 'light',
  motionConfig,
  mobileLayout = 'carousel-swipe',
  className,
}: TrustReviewsProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const [counterRef, counterInView] = useScrollInView<HTMLDivElement>()

  const ratingMotion = findMotion(motionConfig, 'rating')
  const cardsMotion = findMotion(motionConfig, 'review-cards')

  // Animated counter for the rating number
  const motionRating = useMotionValue(0)
  const displayRating = useTransform(motionRating, (v) => v.toFixed(1))

  useEffect(() => {
    if (counterInView && !noMotion && ratingMotion?.animation === 'count-up') {
      animate(motionRating, googleRating, {
        duration: (ratingMotion.duration ?? 800) / 1000,
        ease: 'easeOut',
      })
    } else {
      motionRating.set(googleRating)
    }
  }, [counterInView, googleRating, motionRating, noMotion, ratingMotion])

  return (
    <SectionWrapper
      id="trust"
      background={background}
      className={className}
      padding="lg"
    >
      <Container>
        <div className="flex flex-col items-center text-center">

          {/* Rating stat */}
          <div ref={counterRef} className="flex flex-col items-center gap-3 mb-10">
            <div className="flex items-baseline gap-2">
              <motion.span className="text-5xl sm:text-6xl font-extrabold text-text-primary tabular-nums">
                {displayRating}
              </motion.span>
              <Star size={28} className="text-yellow-400 fill-yellow-400" />
            </div>
            <StarRating rating={googleRating} size={22} />
            <p className="text-sm text-text-muted font-medium">
              from {googleReviewCount} Google reviews
            </p>
          </div>

          {/* Review cards */}
          <motion.div
            className={`grid gap-6 w-full ${mobileLayout === 'carousel-swipe' ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}
            initial={noMotion ? undefined : 'hidden'}
            whileInView={noMotion ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.1 }}
            variants={noMotion ? undefined : {
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: (cardsMotion?.stagger ?? cardsMotion?.stagger_delay ?? 150) / 1000,
                },
              },
            }}
          >
            {items.map((item) => (
              <motion.blockquote
                key={item.reviewer}
                className="relative flex flex-col rounded-xl bg-white p-6 shadow-sm border border-gray-100"
                variants={noMotion ? undefined : {
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0, 0, 0.2, 1] } },
                }}
              >
                {/* Opening quote mark */}
                <span className="absolute -top-3 left-5 text-4xl font-serif text-accent/20 leading-none select-none" aria-hidden="true">
                  &ldquo;
                </span>

                <StarRating rating={item.rating} size={16} className="mb-3" />

                <p className="text-sm sm:text-base leading-relaxed text-text-primary flex-1">
                  {item.quote}
                </p>

                <footer className="mt-4 pt-3 border-t border-gray-100">
                  <cite className="not-italic text-sm font-semibold text-text-primary">
                    {item.reviewer}
                  </cite>
                </footer>
              </motion.blockquote>
            ))}
          </motion.div>

          {/* CTA link to all reviews */}
          {ctaLink && (
            <motion.div
              className="mt-8"
              initial={noMotion ? undefined : { opacity: 0 }}
              whileInView={noMotion ? undefined : { opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Button cta={ctaLink} variant="link" className="gap-1.5 text-text-muted" />
            </motion.div>
          )}
        </div>
      </Container>
    </SectionWrapper>
  )
}
