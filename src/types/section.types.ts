import type { CTAConfig, MotionSpec, MobileLayout, BackgroundToken } from './builder.types'

/** Common props shared by most section components */
export interface SectionBaseProps {
  background?: BackgroundToken
  mobileLayout?: MobileLayout
  motionConfig?: MotionSpec[]
  className?: string
}

/** Hero section props */
export interface HeroProps extends SectionBaseProps {
  headline: string
  subheadline: string
  ctaPrimary: CTAConfig
  ctaSecondary?: CTAConfig
  alignment?: 'left' | 'center' | 'right'
  trustBadges?: string[]
  imageDirection?: string
}

/** Trust reviews props */
export interface TrustReviewsProps extends SectionBaseProps {
  googleRating: number
  googleReviewCount: number
  items: Array<{
    reviewer: string
    quote: string
    rating: number
  }>
  ctaLink?: CTAConfig
}

/** Trust badges props */
export interface TrustBadgesProps extends SectionBaseProps {
  heading: string
  items: Array<{
    label: string
    value: string
    detail: string
  }>
}

/** Feature item */
export interface FeatureItem {
  title: string
  description: string
  icon: string
  link?: string
}

/** Features section props */
export interface FeaturesProps extends SectionBaseProps {
  heading: string
  subheading?: string
  columns?: 2 | 3 | 4
  items: FeatureItem[]
  cardStyle?: {
    border?: string
    borderRadius?: number
    hoverTransform?: string
    hoverTransition?: string
  }
}

/** Testimonial item */
export interface TestimonialItem {
  quote: string
  name: string
  role?: string
  rating: number
  photo?: string
  source?: 'google' | 'facebook' | 'direct'
}

/** Testimonials section props */
export interface TestimonialsProps extends SectionBaseProps {
  heading: string
  items: TestimonialItem[]
  autoPlay?: boolean
  autoPlayInterval?: number
  starColor?: string
  textColor?: 'white' | 'dark' | 'auto'
}

/** Pricing tier */
export interface PricingTier {
  name: string
  price: string
  period?: string
  features: string[]
  cta: CTAConfig
  highlighted?: boolean
}

/** Pricing section props */
export interface PricingProps extends SectionBaseProps {
  heading: string
  subheading?: string
  currency?: string
  tiers: PricingTier[]
}

/** CTA section props */
export interface CTASectionProps extends SectionBaseProps {
  headline: string
  subheadline?: string
  supportingText?: string
  ctaPrimary: CTAConfig
  ctaSecondary?: CTAConfig
  urgency?: string
  address?: string
  hours?: string
  textColor?: 'white' | 'dark' | 'auto'
}

/** FAQ item */
export interface FAQItem {
  question: string
  answer: string
}

/** FAQ section props */
export interface FAQProps extends SectionBaseProps {
  heading: string
  items: FAQItem[]
  schema?: boolean
  fallbackCta?: CTAConfig
}

/** Social link */
export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'linkedin' | 'google' | 'twitter'
  url: string
}

/** Footer section props */
export interface FooterProps extends SectionBaseProps {
  businessName: string
  contact?: {
    phone?: string
    email?: string
    address?: string
  }
  phone?: string
  address?: string
  hours?: string
  navLinks?: Array<{ text: string; href: string }>
  social?: SocialLink[]
  certifications?: string[]
  legalLinks?: Array<{ text: string; href: string }>
  copyright?: string
  googleMapsPlusCode?: string
  map?: string
}

/** Contact header props */
export interface ContactHeaderProps extends SectionBaseProps {
  headline: string
  subheadline?: string
}

/** Contact form field */
export interface ContactFormField {
  name: string
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox'
  required: boolean
  placeholder?: string
}

/** Contact form props */
export interface ContactFormProps extends SectionBaseProps {
  fields: ContactFormField[]
  cta: CTAConfig
}

/** About section props */
export interface AboutProps extends SectionBaseProps {
  headline: string
  content: string
  imageDirection?: string
}
