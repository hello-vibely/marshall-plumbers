'use client'

import { cn, extractPhone, resolveScrollTarget } from '@/lib/utils'
import type { CTAConfig } from '@/types/builder.types'

interface ButtonProps {
  cta: CTAConfig
  variant?: 'primary' | 'secondary' | 'link'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Button({ cta, variant = 'primary', size = 'md', className }: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent'

  const variantClasses = {
    primary: 'bg-accent text-white hover:bg-accent-hover',
    secondary: 'border-2 border-current hover:bg-white/10',
    link: 'underline underline-offset-4 hover:no-underline',
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    variant !== 'link' && sizeClasses[size],
    className
  )

  // Phone CTA
  if (cta.action === 'tel') {
    const phone = extractPhone(cta.text)
    return (
      <a href={`tel:${phone}`} className={classes}>
        {cta.text}
      </a>
    )
  }

  // External link
  if (cta.action === 'external-link' || cta.action === 'link') {
    const isExternal = cta.value?.startsWith('http')
    return (
      <a
        href={cta.value || '#'}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {cta.text}
      </a>
    )
  }

  // Scroll actions
  if (cta.action === 'scroll' || cta.action === 'scroll-to-form' || cta.action === 'scroll-to-services') {
    const target = resolveScrollTarget(cta.action)
    return (
      <button
        className={classes}
        onClick={() => {
          document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        {cta.text}
      </button>
    )
  }

  // Submit
  if (cta.action === 'submit') {
    return (
      <button type="submit" className={classes}>
        {cta.text}
      </button>
    )
  }

  // Fallback
  return (
    <button className={classes}>
      {cta.text}
    </button>
  )
}
