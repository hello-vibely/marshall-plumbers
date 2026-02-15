/** Merge class names, filtering out falsy values */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}

/** Extract phone digits from text containing a phone number */
export function extractPhone(text: string): string {
  return text.replace(/[^\d+]/g, '')
}

/** Format NZ phone number for display */
export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 10 && digits.startsWith('0')) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
  }
  if (digits.length === 11 && digits.startsWith('02')) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
  }
  return phone
}

/** Convert a section type string to a valid HTML ID */
export function sectionId(type: string, order: number): string {
  const base = type.split('-')[0]
  return `${base}-${order}`
}

/** Resolve scroll target from CTA action string */
export function resolveScrollTarget(action: string): string {
  if (action === 'scroll-to-form') return 'contact-form'
  if (action === 'scroll-to-services') return 'services'
  if (action.startsWith('scroll-to-')) return action.replace('scroll-to-', '')
  return 'main-content'
}

/** Background token → CSS class mapping */
export function backgroundClass(token?: string): string {
  if (!token) return ''

  const map: Record<string, string> = {
    'gradient-dark': 'bg-[image:var(--gradient-dark)]',
    'gradient-accent': 'bg-[image:var(--gradient-accent)]',
    'light': 'bg-surface-light',
    'dark': 'bg-surface-dark',
    'warm-grey': 'bg-surface-warm',
    'warm-tint': 'bg-surface-warm',
    'image': '',
  }

  if (token in map) return map[token]

  // solid-{color} tokens
  if (token.startsWith('solid-')) {
    const color = token.replace('solid-', '')
    return `bg-${color}`
  }

  return ''
}

/** Text color based on background */
export function textColorClass(textColor?: string, background?: string): string {
  if (textColor === 'white') return 'text-text-on-dark'
  if (textColor === 'dark') return 'text-text-primary'

  // Auto-detect from background
  const darkBackgrounds = ['gradient-dark', 'dark', 'gradient-accent']
  if (background && darkBackgrounds.includes(background)) {
    return 'text-text-on-dark'
  }
  if (background?.startsWith('solid-') && (background.includes('dark') || background.includes('green') || background.includes('forest'))) {
    return 'text-text-on-dark'
  }

  return 'text-text-primary'
}
