'use client'

import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { extractPhone } from '@/lib/utils'
import type { FooterProps, SocialLink } from '@/types/section.types'

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  const labels: Record<string, string> = {
    facebook: 'FB',
    instagram: 'IG',
    linkedin: 'LI',
    google: 'G',
    twitter: 'X',
  }
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold hover:bg-accent hover:text-white transition-colors">
      {labels[platform] || platform.charAt(0).toUpperCase()}
    </span>
  )
}

/**
 * FooterComprehensive — Full-featured footer for larger sites.
 * Design: 4-column grid: about/certifications, services/nav, contact, map embed.
 * Has social links, legal row, and optional Google Maps embed.
 * For COMPREHENSIVE tier (6+ pages).
 */
export function FooterComprehensive({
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
  googleMapsPlusCode,
  map,
  className,
}: FooterProps) {
  const displayPhone = contact?.phone || phone
  const displayEmail = contact?.email
  const displayAddress = contact?.address || address
  const year = new Date().getFullYear()

  return (
    <footer className={`bg-gray-900 text-white/80 ${className ?? ''}`}>
      <Container>
        <div className="py-14 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

          {/* Column 1: Business + certifications */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-white mb-4">{businessName}</h3>
            {certifications && certifications.length > 0 && (
              <div className="flex flex-col gap-2 mb-5">
                {certifications.map((cert) => (
                  <span key={cert} className="inline-flex items-center gap-1.5 text-xs text-white/60">
                    <div className="w-1 h-1 rounded-full bg-accent shrink-0" />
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

          {/* Column 2: Navigation */}
          {navLinks && navLinks.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
                Pages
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

          {/* Column 3: Contact details */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
              Get in Touch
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
                  <span>{displayAddress}</span>
                </li>
              )}
              {hours && (
                <li className="flex items-start gap-2">
                  <Clock size={15} className="mt-0.5 shrink-0" />
                  <span>{hours}</span>
                </li>
              )}
              {googleMapsPlusCode && (
                <li>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(googleMapsPlusCode)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-accent hover:underline"
                  >
                    <ExternalLink size={12} />
                    View on Google Maps
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Map placeholder */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
              Location
            </h4>
            <div className="aspect-square rounded-xl bg-white/5 flex items-center justify-center text-white/20 text-xs">
              <div className="flex flex-col items-center gap-2">
                <MapPin size={24} />
                <span>Map embed</span>
              </div>
            </div>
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
