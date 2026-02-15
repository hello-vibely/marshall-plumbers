import { z } from 'zod'
import type { ContactFormField } from '@/types/section.types'

/** Build a Zod schema dynamically from BUILDER contact form fields */
export function buildContactSchema(fields: ContactFormField[]) {
  const shape: Record<string, z.ZodTypeAny> = {}

  for (const field of fields) {
    let validator: z.ZodTypeAny

    switch (field.type) {
      case 'email':
        validator = z.string().email('Please enter a valid email address')
        break
      case 'tel':
        validator = z.string().min(7, 'Please enter a valid phone number')
        break
      case 'textarea':
        validator = z.string().min(10, 'Please provide more detail')
        break
      case 'checkbox':
        validator = z.boolean()
        break
      default:
        validator = z.string().min(1, `${field.name} is required`)
    }

    if (!field.required && field.type !== 'checkbox') {
      validator = validator.optional().or(z.literal(''))
    }

    shape[field.name] = validator
  }

  return z.object(shape)
}
