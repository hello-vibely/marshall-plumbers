'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { findMotion } from '@/lib/animations'
import type { TrustBadgesProps } from '@/types/section.types'

export function TrustBadges({
  heading,
  items,
  background = 'light',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: TrustBadgesProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion
  const itemsMotion = findMotion(motionConfig, 'items')

  return (
    <SectionWrapper
      id="trust-badges"
      background={background}
      className={className}
      padding="md"
    >
      <Container>
        <h2 className="text-center text-xl sm:text-2xl font-bold mb-8">
          {heading}
        </h2>

        <motion.div
          className={`grid gap-6 ${mobileLayout === 'stacked' ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-3'}`}
          initial={noMotion ? undefined : 'hidden'}
          whileInView={noMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.2 }}
          variants={noMotion ? undefined : {
            hidden: {},
            visible: {
              transition: {
                staggerChildren: (itemsMotion?.stagger_delay ?? 150) / 1000,
              },
            },
          }}
        >
          {items.map((item) => (
            <motion.div
              key={item.label}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-white/60 border border-gray-100"
              variants={noMotion ? undefined : {
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
              }}
            >
              <span className="text-3xl sm:text-4xl font-extrabold text-primary">
                {item.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-text-primary">
                {item.label}
              </span>
              <span className="mt-1 text-xs text-text-muted">
                {item.detail}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}
