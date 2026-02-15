'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Icon } from '@/components/ui/Icon'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import type { FeaturesProps } from '@/types/section.types'

/**
 * FeaturesGrid — Classic grid layout for service/feature showcases.
 * Design: Equal-weight cards in 2/3/4-column grid with icon + title + description.
 * Each card has a subtle hover lift. Stagger-reveal on scroll.
 */
export function FeaturesGrid({
  heading,
  subheading,
  columns = 3,
  items,
  cardStyle,
  background = 'white',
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

        {/* Grid */}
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
              className="group relative flex flex-col rounded-xl border border-gray-100 bg-white p-6 lg:p-8 transition-shadow hover:shadow-lg"
              style={{
                borderRadius: cardStyle?.borderRadius ? `${cardStyle.borderRadius}px` : undefined,
              }}
              variants={noMotion ? undefined : {
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0, 0, 0.2, 1] } },
              }}
              whileHover={noMotion ? undefined : { y: -4 }}
            >
              {/* Icon */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon name={item.icon} size={24} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-text-primary">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm leading-relaxed text-text-muted flex-1">
                {item.description}
              </p>

              {/* Subtle corner accent on hover */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                <div className="absolute -top-6 -right-6 w-12 h-12 rotate-45 bg-accent/10" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
