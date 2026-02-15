import { ContactHeader } from './ContactHeader'
import { ContactForm } from './ContactForm'

export const contactComponents = {
  'contact-header': ContactHeader,
  'contact-form': ContactForm,
} as const

export type ContactVariant = keyof typeof contactComponents

export { ContactHeader, ContactForm }
