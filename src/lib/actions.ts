'use server'

interface FormResult {
  success?: boolean
  error?: string
}

export async function submitContactForm(formData: FormData): Promise<FormResult> {
  const data = Object.fromEntries(formData)

  // Log submission (replace with email service in production)
  console.log('[Contact Form Submission]', data)

  return { success: true }
}
