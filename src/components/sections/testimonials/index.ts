import { TestimonialsCarousel } from './TestimonialsCarousel'
import { TestimonialsGrid } from './TestimonialsGrid'
import { TestimonialsFeatured } from './TestimonialsFeatured'

export const testimonialsComponents = {
  'testimonials-carousel': TestimonialsCarousel,
  'testimonials-grid': TestimonialsGrid,
  'testimonials-featured': TestimonialsFeatured,
} as const

export type TestimonialsVariant = keyof typeof testimonialsComponents

export { TestimonialsCarousel, TestimonialsGrid, TestimonialsFeatured }
