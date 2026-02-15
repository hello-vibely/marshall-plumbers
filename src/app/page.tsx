import { HeroTrust } from '@/components/sections/hero'
import { TrustReviews } from '@/components/sections/trust'
import { FeaturesCards } from '@/components/sections/features'
import { AboutPersonal } from '@/components/sections/about'
import { CtaPhone } from '@/components/sections/cta'
import { FaqAccordion } from '@/components/sections/faq'
import { FooterStandard } from '@/components/sections/footer'
import { generateLocalBusiness, generateFAQPage, serializeJsonLd } from '@/lib/schema'

const faqItems = [
  {
    question: 'What areas do you cover?',
    answer: "We're based in Point Chevalier and service across Auckland.",
  },
  {
    question: 'Do you handle emergencies?',
    answer: "Yes — if you've got a burst pipe or major leak, call us and we'll get to you as quickly as possible.",
  },
  {
    question: 'How much do you charge?',
    answer: "We charge fair, competitive rates. We'll always talk you through the costs before we start any work — no surprises.",
  },
  {
    question: 'Are you licensed?',
    answer: "Yes, we're fully licensed and qualified plumbers. Your home is in safe hands.",
  },
]

const localBusinessSchema = generateLocalBusiness({
  name: 'Marshall Plumbers',
  phone: '0274 806 262',
  address: '15 Smale Street, Point Chevalier, Auckland 1022',
  areaServed: 'Auckland',
  description: "Auckland's trusted family plumber. From emergency leaks to bathroom installations.",
  subType: 'Plumber',
  aggregateRating: { ratingValue: 4.6, reviewCount: 58 },
})

const faqSchema = generateFAQPage({ items: faqItems })

export default function HomePage() {
  return (
    <main id="main-content">
      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">{serializeJsonLd(localBusinessSchema)}</script>
      <script type="application/ld+json">{serializeJsonLd(faqSchema)}</script>

      {/* 1. Hero */}
      <HeroTrust
        headline="Auckland's Trusted Family Plumber"
        subheadline="From emergency leaks to full bathroom installations — Josh and his team have been looking after Auckland homes for years."
        ctaPrimary={{ text: 'Call Now — 0274 806 262', action: 'tel' }}
        ctaSecondary={{ text: 'See Our Services', action: 'scroll-to-services' }}
        background="gradient-dark"
        trustBadges={['Licensed & Insured', '20+ Years Experience', '4.6\u2605 Google Rating']}
        motionConfig={[
          { element: 'headline', animation: 'fade-up', delay: 0, duration: 300, easing: 'ease-out' },
          { element: 'subheadline', animation: 'fade-up', delay: 150, duration: 300, easing: 'ease-out' },
          { element: 'cta', animation: 'fade-up-scale', delay: 300, duration: 300, easing: 'ease-out' },
          { element: 'cta_primary', animation: 'pulse', delay: 8000, duration: 600, interval: 8000 },
        ]}
        mobileLayout="stacked"
      />

      {/* 2. Trust / Social Proof */}
      <TrustReviews
        googleRating={4.6}
        googleReviewCount={58}
        items={[
          {
            reviewer: 'Suzanne Marshall',
            quote: 'Josh and his team are the best... always prompt to answer your call and will risk life and limb to solve your problem.',
            rating: 5,
          },
          {
            reviewer: 'Maxine Pivac',
            quote: 'Excellent, prompt and reliable service... charges are not unreasonable.',
            rating: 5,
          },
          {
            reviewer: 'Wesley Leaga-Mini',
            quote: 'Josh Marshall has been our plumber to go to for everything since 2019.',
            rating: 5,
          },
        ]}
        ctaLink={{
          text: 'Read all 58 reviews on Google',
          action: 'external-link',
        }}
        background="light"
        motionConfig={[
          { element: 'rating', animation: 'count-up', duration: 800 },
          { element: 'review-cards', animation: 'fade-up', stagger_delay: 150 },
        ]}
        mobileLayout="carousel-swipe"
      />

      {/* 3. Services */}
      <FeaturesCards
        heading="What We Do"
        columns={3}
        items={[
          { title: 'General Plumbing', description: "Taps, toilets, pipes — whatever the job, we'll get it sorted quickly and properly.", icon: 'wrench' },
          { title: 'Hot Water Cylinders', description: "Repairs, replacements and new installations. We'll find the right solution for your home.", icon: 'flame' },
          { title: 'Roof Leak Repairs', description: "Leaking roof? We'll track down the source and fix it before it causes more damage.", icon: 'droplet' },
          { title: 'Bathroom Installations', description: 'Toilets, vanities, showers — complete bathroom plumbing for renovations and new builds.', icon: 'bath' },
          { title: 'Drain Unblocking', description: "Blocked drains cleared fast. We'll diagnose the problem and get things flowing again.", icon: 'arrow-down-circle' },
          { title: 'Emergency Plumbing', description: "Burst pipe? Major leak? Call us — we'll get to you as quickly as we can.", icon: 'alert-triangle' },
        ]}
        background="light"
        motionConfig={[
          { element: 'cards', animation: 'fade-up', stagger_delay: 100 },
        ]}
        mobileLayout="stacked"
      />

      {/* 4. About */}
      <AboutPersonal
        headline="Meet Josh & the Team"
        content={"Marshall Plumbers is a family business run by Josh Marshall, based in Point Chevalier, Auckland. We've been looking after Auckland homes for years \u2014 and many of our customers have been with us from the start. We believe in doing the job right the first time, charging fairly, and being there when you need us. That's not a tagline \u2014 it's how we run our business."}
        imageDirection="Photo of Josh Marshall or the team at work — real, not stock. Alternatively, branded van or worksite photo"
        background="light"
        motionConfig={[
          { element: 'text', animation: 'slide-in-left', duration: 400, easing: 'ease-out' },
          { element: 'image', animation: 'fade-in-right', duration: 400, easing: 'ease-out' },
        ]}
        mobileLayout="stacked"
      />

      {/* 5. CTA */}
      <CtaPhone
        headline="Need a Plumber? Give Josh a Call."
        subheadline={"Whether it's an emergency or a job you've been putting off \u2014 we're here to help."}
        ctaPrimary={{ text: 'Call 0274 806 262', action: 'tel' }}
        address="15 Smale Street, Point Chevalier, Auckland 1022"
        hours="Open from 8am"
        background="gradient-dark"
        motionConfig={[
          { element: 'section', animation: 'fade-up', duration: 300 },
          { element: 'cta_primary', animation: 'pulse', delay: 8000, duration: 600, interval: 8000 },
        ]}
        mobileLayout="stacked"
      />

      {/* 6. FAQ */}
      <FaqAccordion
        heading="Common Questions"
        items={faqItems}
        schema
        background="light"
        motionConfig={[
          { element: 'items', animation: 'fade-up', stagger_delay: 100 },
        ]}
        mobileLayout="stacked"
      />

      {/* 7. Footer */}
      <FooterStandard
        businessName="Marshall Plumbers"
        phone="0274 806 262"
        address="15 Smale Street, Point Chevalier, Auckland 1022"
        hours="Open from 8am"
        googleMapsPlusCode="4PM4+3G Auckland"
      />
    </main>
  )
}
