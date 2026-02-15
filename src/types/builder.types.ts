/** CTA action types from BUILDER blocks */
export type CTAAction =
  | 'tel'
  | 'scroll'
  | 'scroll-to-form'
  | 'scroll-to-services'
  | 'link'
  | 'booking'
  | 'external-link'
  | 'submit'

/** CTA configuration */
export interface CTAConfig {
  text: string
  action: CTAAction
  value?: string
  target?: string
}

/** Motion animation spec from BUILDER blocks */
export interface MotionSpec {
  element: string
  animation:
    | 'fade-up'
    | 'fade-in'
    | 'fade-up-scale'
    | 'fade-up-stagger'
    | 'stagger-fade-up'
    | 'slide-in-left'
    | 'fade-in-right'
    | 'pulse'
    | 'count-up'
    | 'lift'
    | 'height-transition'
  delay?: number
  duration?: number
  easing?: 'ease-out' | 'ease-in' | 'ease-in-out'
  stagger?: number
  stagger_delay?: number
  repeat?: 'infinite' | number
  interval?: number
  from?: number
  to?: number
  translateY?: string
  shadow?: 'soft' | 'medium' | 'hard'
}

/** Mobile layout options */
export type MobileLayout =
  | 'stacked'
  | 'single-column'
  | 'carousel'
  | 'carousel-swipe'
  | 'simplified'
  | 'centered'
  | 'full-width'

/** Background token */
export type BackgroundToken =
  | 'gradient-dark'
  | 'gradient-accent'
  | 'light'
  | 'dark'
  | 'warm-grey'
  | 'warm-tint'
  | 'image'
  | string // solid-{color} or custom

/** Base fields present on all BUILDER:SECTION blocks */
export interface BuilderSectionBase {
  type: string
  page: string
  order: number
  layout?: string
  background?: BackgroundToken
  alignment?: 'left' | 'center' | 'right'
  mobile_layout?: MobileLayout
  text_color?: 'white' | 'dark' | 'auto'
  motion?: MotionSpec[]
}

/** BUILDER:CONFIG block */
export interface BuilderConfig {
  framework: 'nextjs' | 'vite-react'
  version?: string
  router?: 'app' | 'pages'
  styling: 'tailwindcss' | 'tailwindcss-compiled'
  language: 'typescript' | 'javascript'
  deployment: 'vercel' | 'netlify' | 'existing'
  analytics: 'none' | 'google' | 'segment'
  output?: 'static-export' | 'ssr'
  schema_types?: string[]
  integrations?: Array<{ type: string; config: string }>
  update_mode?: boolean
  scope?: string
}

/** BUILDER:TASK block (UPDATE_SITE mode) */
export interface BuilderTask {
  id: string
  type: 'build-config' | 'component-fix' | 'seo' | 'performance' | 'content-update' | 'section-add' | 'section-remove' | 'section-reorder'
  priority: 'P0' | 'P1' | 'P2'
  action: string
  details: Record<string, unknown>
}

/** Parsed PRD output */
export interface ParsedPRD {
  metadata: {
    client: string
    clientSlug: string
    industry: string
    tier: 'LANDING' | 'LAUNCHING' | 'COMPREHENSIVE'
    mode: 'NEW_SITE' | 'UPDATE_SITE'
    date: string
    stack: string
  }
  config: BuilderConfig
  sections: BuilderSectionBase[]
  tasks: BuilderTask[]
  pages: string[]
  seo: {
    title: string
    description: string
    schemaTypes: string[]
    ogImage?: string
  }
  unknowns: string[]
}
