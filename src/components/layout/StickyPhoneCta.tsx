'use client'

import { useState, useEffect } from 'react'
import { Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { extractPhone, cn } from '@/lib/utils'
import { useMobile } from '@/hooks/useMobile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface StickyPhoneCtaProps {
  text: string
  className?: string
}

export function StickyPhoneCta({ text, className }: StickyPhoneCtaProps) {
  const [isVisible, setIsVisible] = useState(false)
  const isMobile = useMobile()
  const prefersReducedMotion = useReducedMotion()
  const phone = extractPhone(text)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight * 0.5)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isMobile) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { y: 80, opacity: 0 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={cn(
            'fixed bottom-0 left-0 right-0 z-50 p-3 bg-accent/95 backdrop-blur-sm',
            className
          )}
        >
          <a
            href={`tel:${phone}`}
            className="flex items-center justify-center gap-2 w-full py-3 text-white font-semibold text-lg rounded-lg"
          >
            <Phone size={20} />
            {text}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
