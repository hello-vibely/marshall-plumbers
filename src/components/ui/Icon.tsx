import { icons, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface IconProps {
  name: string
  size?: number
  className?: string
}

/** Resolve a Lucide icon by name string. Falls back to Circle if not found. */
export function Icon({ name, size = 24, className }: IconProps) {
  // Convert kebab-case or lowercase to PascalCase for Lucide lookup
  const pascalName = name
    .split(/[-_\s]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('') as keyof typeof icons

  const LucideIcon: LucideIcon = icons[pascalName] || icons['Circle']

  return <LucideIcon size={size} className={cn(className)} />
}
