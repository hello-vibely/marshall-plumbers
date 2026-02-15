'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Icon } from '@/components/ui/Icon'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { FeaturesProps } from '@/types/section.types'

/**
 * FeaturesTabs — Tabbed interface for feature categories.
 * Design: Horizontal tab row (scrollable on mobile), each tab reveals
 * a feature panel with icon, title, and detailed description.
 * Good for businesses with distinct service categories.
 */
export function FeaturesTabs({
  heading,
  subheading,
  items,
  background = 'white',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: FeaturesProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  const activeItem = items[activeIndex]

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

        {/* Tab row */}
        <div className="flex overflow-x-auto gap-1 p-1 rounded-xl bg-gray-100 mb-8 scrollbar-hide">
          {items.map((item, index) => (
            <button
              key={item.title}
              onClick={() => setActiveIndex(index)}
              className={`relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap rounded-lg transition-colors ${
                index === activeIndex
                  ? 'text-text-primary'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {index === activeIndex && (
                <motion.div
                  layoutId={noMotion ? undefined : 'feature-tab-bg'}
                  className="absolute inset-0 bg-white rounded-lg shadow-sm"
                  transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon name={item.icon} size={16} />
                {item.title}
              </span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeItem && (
            <motion.div
              key={activeIndex}
              initial={noMotion ? undefined : { opacity: 0, y: 8 }}
              animate={noMotion ? undefined : { opacity: 1, y: 0 }}
              exit={noMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start"
            >
              {/* Icon + title area */}
              <div className="lg:col-span-2 flex flex-col items-start">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-4">
                  <Icon name={activeItem.icon} size={32} />
                </div>
                <h3 className="text-2xl font-bold text-text-primary">
                  {activeItem.title}
                </h3>
              </div>

              {/* Description area */}
              <div className="lg:col-span-3">
                <p className="text-base leading-relaxed text-text-muted">
                  {activeItem.description}
                </p>

                {/* Progress dots */}
                <div className="flex gap-1.5 mt-6" aria-hidden="true">
                  {items.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? 'w-8 bg-accent'
                          : 'w-2 bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </SectionWrapper>
  )
}
