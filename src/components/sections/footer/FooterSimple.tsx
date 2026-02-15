'use client'

import { Phone, Mail, MapPin } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { extractPhone } from '@/lib/utils'
import type { FooterProps } from '@/types/section.types'

/**
 * FooterSimple — Minimal one-line footer.
 * Design: Business name, basic contact, copyright. Minimal and clean.
 * Perfect for LANDING tier single-page sites.
 */
export function FooterSimple({
  businessName,
  contact,
  phone,
  address,
  copyright,
  legalLinks,
  className,
}: FooterProps) {
  const displayPhone = contact?.phone || phone
  const displayEmail = contact?.email
  const displayAddress = contact?.address || address
  const year = new Date().getFullYear()

  return (
    <footer className={`bg-gray-900 text-white/80 ${className ?? ''}`}>
      <Container>
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Business name + contact */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="font-semibold text-white">{businessName}</span>

            {displayPhone && (
              <a
                href={`tel:${extractPhone(displayPhone)}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone size={14} />
                {displayPhone}
              </a>
            )}

            {displayEmail && (
              <a
                href={`mailto:${displayEmail}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail size={14} />
                {displayEmail}
              </a>
            )}

            {displayAddress && (
              <span className="flex items-center gap-1.5">
                <MapPin size={14} />
                {displayAddress}
              </span>
            )}
          </div>

          {/* Copyright + legal */}
          <div className="flex items-center gap-4 text-xs text-white/50">
            {legalLinks?.map((link) => (
              <a key={link.text} href={link.href} className="hover:text-white/80 transition-colors">
                {link.text}
              </a>
            ))}
            <span>{copyright || `\u00A9 ${year} ${businessName}`}</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
