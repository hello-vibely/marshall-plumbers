'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Icon } from '@/components/ui/Icon'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import type { FeaturesProps } from '@/types/section.types'

/**
 * FeaturesCards — Elevated card design with a prominent icon area and optional link.
 * Design: Cards with a colored top border accent, large icon, and a learn-more arrow.
 * More visual weight than FeaturesGrid — good for services that need to stand out.
 */
export function FeaturesCards({
  heading,
  subheading,
  columns = 3,
  items,
  cardStyle,
  background = 'light',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: FeaturesProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const itemsMotion = findMotion(motionConfig, 'items') || findMotion(motionConfig, 'cards')

  const colClasses = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }

  return (
    <SectionWrapper
      id="features"
      background={background}
      className={className}
      padding="lg"
    >
      <Container>
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4 text-lg text-text-muted leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        {/* Cards */}
        <motion.div
          className={`grid gap-6 lg:gap-8 ${colClasses[columns]}`}
          initial={noMotion ? undefined : 'hidden'}
          whileInView={noMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.1 }}
          variants={noMotion ? undefined : {
            hidden: {},
            visible: {
              transition: {
                staggerChildren: (itemsMotion?.stagger_delay ?? 120) / 1000,
              },
            },
          }}
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
              className="group relative flex flex-col rounded-xl bg-white shadow-sm overflow-hidden"
              style={{
                borderRadius: cardStyle?.borderRadius ? `${cardStyle.borderRadius}px` : undefined,
              }}
              variants={noMotion ? undefined : {
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0, 0, 0.2, 1] } },
              }}
              whileHover={noMotion ? undefined : { y: -6 }}
            >
              {/* Top accent bar */}
              <div className="h-1 bg-accent" aria-hidden="true" />

              <div className="p-6 lg:p-8 flex flex-col flex-1">
                {/* Large icon */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/8 text-accent">
                  <Icon name={item.icon} size={28} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-text-primary">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-text-muted flex-1">
                  {item.description}
                </p>

                {/* Learn more arrow */}
                {item.link && (
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-accent">
                    <span>Learn more</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
