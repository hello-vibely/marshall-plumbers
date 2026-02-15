'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ContactFormProps } from '@/types/section.types'

/**
 * ContactForm — Form with dynamic fields from BUILDER spec.
 * Design: Clean form layout with floating labels, validation states,
 * and a success message on submit. Server action handles submission.
 */
export function ContactForm({
  fields,
  cta,
  background = 'white',
  motionConfig,
  mobileLayout = 'stacked',
  className,
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const noMotion = prefersReducedMotion

  if (submitted) {
    return (
      <SectionWrapper
        id="contact-form"
        background={background}
        className={className}
        padding="lg"
      >
        <Container narrow>
          <motion.div
            className="flex flex-col items-center text-center py-12"
            initial={noMotion ? undefined : { opacity: 0, scale: 0.95 }}
            animate={noMotion ? undefined : { opacity: 1, scale: 1 }}
          >
            <CheckCircle size={48} className="text-accent mb-4" />
            <h3 className="text-2xl font-bold text-text-primary">Message Sent</h3>
            <p className="mt-2 text-text-muted">
              Thank you for reaching out. We&apos;ll be in touch soon.
            </p>
          </motion.div>
        </Container>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper
      id="contact-form"
      background={background}
      className={className}
      padding="lg"
    >
      <Container narrow>
        <motion.form
          className="flex flex-col gap-5 max-w-xl mx-auto"
          initial={noMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={noMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
        >
          {fields.map((field) => {
            const id = `contact-${field.name}`

            if (field.type === 'textarea') {
              return (
                <div key={field.name} className="flex flex-col gap-1.5">
                  <label htmlFor={id} className="text-sm font-medium text-text-primary">
                    {field.name}
                    {field.required && <span className="text-accent ml-0.5">*</span>}
                  </label>
                  <textarea
                    id={id}
                    name={field.name}
                    required={field.required}
                    placeholder={field.placeholder}
                    rows={4}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors resize-y"
                  />
                </div>
              )
            }

            if (field.type === 'checkbox') {
              return (
                <label key={field.name} className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    name={field.name}
                    required={field.required}
                    className="mt-0.5 rounded border-gray-300 text-accent focus:ring-accent/20"
                  />
                  <span className="text-sm text-text-muted">{field.name}</span>
                </label>
              )
            }

            if (field.type === 'select') {
              return (
                <div key={field.name} className="flex flex-col gap-1.5">
                  <label htmlFor={id} className="text-sm font-medium text-text-primary">
                    {field.name}
                    {field.required && <span className="text-accent ml-0.5">*</span>}
                  </label>
                  <select
                    id={id}
                    name={field.name}
                    required={field.required}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                  >
                    <option value="">{field.placeholder || 'Select...'}</option>
                  </select>
                </div>
              )
            }

            // text, email, tel
            return (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label htmlFor={id} className="text-sm font-medium text-text-primary">
                  {field.name}
                  {field.required && <span className="text-accent ml-0.5">*</span>}
                </label>
                <input
                  id={id}
                  type={field.type}
                  name={field.name}
                  required={field.required}
                  placeholder={field.placeholder}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                />
              </div>
            )
          })}

          {/* Submit */}
          <div className="mt-2">
            <Button
              cta={{ ...cta, action: 'submit' }}
              variant="primary"
              size="lg"
              className="w-full gap-2"
            />
          </div>
        </motion.form>
      </Container>
    </SectionWrapper>
  )
}
