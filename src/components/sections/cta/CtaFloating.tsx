'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { CTASectionProps } from '@/types/section.types'

/**
 * CtaFloating — Fixed-position floating CTA (typically a phone button).
 * Design: Small pill that sticks to the bottom-right of the viewport.
 * Always visible after scrolling past the hero. Mobile-friendly.
 * Note: This is rendered as a fixed-position element, not a page section.
 */
export function CtaFloating({
  headline,
  ctaPrimary,
  className,
}: CTASectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  return (
    <motion.div
      className={`fixed bottom-6 right-6 z-50 ${className ?? ''}`}
      initial={noMotion ? undefined : { opacity: 0, scale: 0.8, y: 20 }}
      animate={noMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.3 }}
    >
      <div className="flex items-center gap-2 rounded-full bg-accent text-white shadow-lg shadow-accent/30 pl-4 pr-1.5 py-1.5">
        <Phone size={16} className="shrink-0" />
        <span className="text-sm font-semibold whitespace-nowrap hidden sm:inline">
          {headline || ctaPrimary.text}
        </span>
        <Button
          cta={ctaPrimary}
          variant="primary"
          size="sm"
          className="rounded-full bg-white text-accent hover:bg-white/90 shadow-none"
        />
      </div>
    </motion.div>
  )
}
