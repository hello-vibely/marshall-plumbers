'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useMobile } from '@/hooks/useMobile'

interface NavItem {
  text: string
  href: string
}

interface HeaderProps {
  businessName: string
  navItems: NavItem[]
  phone?: string
  className?: string
}

export function Header({ businessName, navItems, phone, className }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isMobile = useMobile()

  return (
    <header className={cn('sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100', className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-bold text-primary">
            {businessName}
          </Link>

          {/* Desktop nav */}
          {!isMobile && (
            <nav className="flex items-center gap-8">
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-text-muted hover:text-text-primary transition-colors"
                >
                  {item.text}
                </Link>
              ))}
              {phone && (
                <a
                  href={`tel:${phone.replace(/\D/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors text-sm font-semibold"
                >
                  <Phone size={16} />
                  {phone}
                </a>
              )}
            </nav>
          )}

          {/* Mobile menu toggle */}
          {isMobile && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-text-primary"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {isMobile && menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-4 py-4">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-3 text-base font-medium text-text-primary"
              onClick={() => setMenuOpen(false)}
            >
              {item.text}
            </Link>
          ))}
          {phone && (
            <a
              href={`tel:${phone.replace(/\D/g, '')}`}
              className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-accent text-white rounded-lg font-semibold"
            >
              <Phone size={18} />
              Call {phone}
            </a>
          )}
        </nav>
      )}
    </header>
  )
}
