'use client'

import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { extractPhone } from '@/lib/utils'
import type { FooterProps, SocialLink } from '@/types/section.types'

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  // Simple text-based social indicators (avoids icon dependency bloat)
  const labels: Record<string, string> = {
    facebook: 'FB',
    instagram: 'IG',
    linkedin: 'LI',
    google: 'G',
    twitter: 'X',
  }
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-bold hover:bg-white/20 transition-colors">
      {labels[platform] || platform.charAt(0).toUpperCase()}
    </span>
  )
}

/**
 * FooterStandard — Multi-section footer with columns.
 * Design: Business info left, nav links center, contact right.
 * Good for LAUNCHING tier (3-5 pages).
 */
export function FooterStandard({
  businessName,
  contact,
  phone,
  address,
  hours,
  navLinks,
  social,
  certifications,
  legalLinks,
  copyright,
  className,
}: FooterProps) {
  const displayPhone = contact?.phone || phone
  const displayEmail = contact?.email
  const displayAddress = contact?.address || address
  const year = new Date().getFullYear()

  return (
    <footer className={`bg-gray-900 text-white/80 ${className ?? ''}`}>
      <Container>
        <div className="py-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

          {/* Column 1: Business info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">{businessName}</h3>
            {certifications && certifications.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {certifications.map((cert) => (
                  <span key={cert} className="inline-flex items-center px-2 py-0.5 text-xs bg-white/10 rounded">
                    {cert}
                  </span>
                ))}
              </div>
            )}
            {social && social.length > 0 && (
              <div className="flex gap-2">
                {social.map((s) => (
                  <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.platform}>
                    <SocialIcon platform={s.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Nav links */}
          {navLinks && navLinks.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
                Quick Links
              </h4>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.text}>
                    <a href={link.href} className="text-sm hover:text-white transition-colors">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
              Contact
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              {displayPhone && (
                <li>
                  <a href={`tel:${extractPhone(displayPhone)}`} className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone size={15} />
                    {displayPhone}
                  </a>
                </li>
              )}
              {displayEmail && (
                <li>
                  <a href={`mailto:${displayEmail}`} className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail size={15} />
                    {displayEmail}
                  </a>
                </li>
              )}
              {displayAddress && (
                <li className="flex items-start gap-2">
                  <MapPin size={15} className="mt-0.5 shrink-0" />
                  {displayAddress}
                </li>
              )}
              {hours && (
                <li className="flex items-start gap-2">
                  <Clock size={15} className="mt-0.5 shrink-0" />
                  {hours}
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>{copyright || `\u00A9 ${year} ${businessName}. All rights reserved.`}</span>
          {legalLinks && legalLinks.length > 0 && (
            <div className="flex gap-4">
              {legalLinks.map((link) => (
                <a key={link.text} href={link.href} className="hover:text-white/60 transition-colors">
                  {link.text}
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </footer>
  )
}
