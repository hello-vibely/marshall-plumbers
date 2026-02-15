'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn, backgroundClass, textColorClass } from '@/lib/utils'

interface SectionWrapperProps {
  id?: string
  background?: string
  textColor?: 'white' | 'dark' | 'auto'
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
}

export function SectionWrapper({
  id,
  background,
  textColor,
  children,
  className,
  padding = 'lg',
}: SectionWrapperProps) {
  const prefersReducedMotion = useReducedMotion()
  const bgClass = backgroundClass(background)
  const txtClass = textColorClass(textColor, background)

  const paddingClasses = {
    sm: 'py-8 sm:py-12',
    md: 'py-12 sm:py-16',
    lg: 'py-16 sm:py-24',
  }

  return (
    <motion.section
      id={id}
      className={cn(bgClass, txtClass, paddingClasses[padding], className)}
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
    >
      {children}
    </motion.section>
  )
}
