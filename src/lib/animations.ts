import type { Variants, Transition } from 'framer-motion'
import type { MotionSpec } from '@/types/builder.types'

/** Convert BUILDER easing string to Framer Motion easing */
function toEasing(easing?: string): [number, number, number, number] {
  switch (easing) {
    case 'ease-in': return [0.4, 0, 1, 1]
    case 'ease-in-out': return [0.4, 0, 0.2, 1]
    case 'ease-out':
    default: return [0, 0, 0.2, 1]
  }
}

/** Convert milliseconds to seconds */
function ms(value?: number, fallback = 300): number {
  return (value ?? fallback) / 1000
}

/** Generate Framer Motion variants from a BUILDER motion spec */
export function motionVariants(spec: MotionSpec): {
  initial: Record<string, number>
  animate: Record<string, number | number[]>
  transition: Transition
} {
  switch (spec.animation) {
    case 'fade-up':
      return {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: {
          duration: ms(spec.duration),
          delay: ms(spec.delay, 0),
          ease: toEasing(spec.easing),
        },
      }

    case 'fade-in':
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: {
          duration: ms(spec.duration),
          delay: ms(spec.delay, 0),
          ease: toEasing(spec.easing),
        },
      }

    case 'fade-up-scale':
      return {
        initial: { opacity: 0, y: 20, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: {
          duration: ms(spec.duration),
          delay: ms(spec.delay, 0),
          ease: toEasing(spec.easing),
        },
      }

    case 'slide-in-left':
      return {
        initial: { opacity: 0, x: -40 },
        animate: { opacity: 1, x: 0 },
        transition: {
          duration: ms(spec.duration, 400),
          delay: ms(spec.delay, 0),
          ease: toEasing(spec.easing),
        },
      }

    case 'fade-in-right':
      return {
        initial: { opacity: 0, x: 40 },
        animate: { opacity: 1, x: 0 },
        transition: {
          duration: ms(spec.duration, 400),
          delay: ms(spec.delay, 0),
          ease: toEasing(spec.easing),
        },
      }

    case 'pulse':
      return {
        initial: { scale: 1 },
        animate: { scale: [1, 1.05, 1] },
        transition: {
          duration: ms(spec.duration, 600),
          delay: ms(spec.delay, 0),
          repeat: Infinity,
          repeatDelay: ms(spec.interval, 8000),
        },
      }

    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.3 },
      }
  }
}

/** Generate stagger container variants */
export function staggerContainer(staggerDelay = 100): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay / 1000,
      },
    },
  }
}

/** Generate stagger child variants */
export function staggerChild(): Variants {
  return {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0, 0, 0.2, 1] },
    },
  }
}

/** Lift animation for hover effects */
export const liftOnHover = {
  whileHover: { y: -4, boxShadow: '0 8px 25px rgba(0,0,0,0.1)' },
  transition: { duration: 0.2, ease: 'easeOut' },
}

/** Find a specific motion spec by element name */
export function findMotion(specs: MotionSpec[] | undefined, element: string): MotionSpec | undefined {
  return specs?.find(s => s.element === element)
}
