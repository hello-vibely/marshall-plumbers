import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  maxStars?: number
  size?: number
  color?: string
  className?: string
}

export function StarRating({
  rating,
  maxStars = 5,
  size = 20,
  color = 'text-yellow-400',
  className,
}: StarRatingProps) {
  return (
    <div className={cn('flex items-center gap-0.5', className)} aria-label={`${rating} out of ${maxStars} stars`}>
      {Array.from({ length: maxStars }, (_, i) => {
        const filled = i < Math.floor(rating)
        const halfFilled = !filled && i < rating

        return (
          <Star
            key={i}
            size={size}
            className={cn(
              filled ? `${color} fill-current` : halfFilled ? `${color} fill-current opacity-50` : 'text-gray-300'
            )}
          />
        )
      })}
    </div>
  )
}
