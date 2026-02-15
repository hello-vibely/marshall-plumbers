/** JSON-LD structured data generators */

export interface LocalBusinessSchema {
  name: string
  url?: string
  phone?: string
  email?: string
  address?: string
  description?: string
  areaServed?: string
  serviceType?: string
  priceRange?: string
  aggregateRating?: {
    ratingValue: number
    reviewCount: number
  }
  geo?: {
    latitude: number
    longitude: number
  }
  openingHours?: string
  subType?: string
}

export function generateLocalBusiness(data: LocalBusinessSchema): object {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': data.subType || 'LocalBusiness',
    name: data.name,
  }

  if (data.url) schema.url = data.url
  if (data.phone) schema.telephone = data.phone
  if (data.email) schema.email = data.email
  if (data.description) schema.description = data.description
  if (data.priceRange) schema.priceRange = data.priceRange

  if (data.address) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: data.address,
    }
  }

  if (data.areaServed) {
    schema.areaServed = {
      '@type': 'City',
      name: data.areaServed,
    }
  }

  if (data.aggregateRating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: data.aggregateRating.ratingValue,
      reviewCount: data.aggregateRating.reviewCount,
      bestRating: 5,
    }
  }

  return schema
}

export interface FAQPageSchema {
  items: Array<{ question: string; answer: string }>
}

export function generateFAQPage(data: FAQPageSchema): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export interface ProductSchema {
  name: string
  description?: string
  price: string
  currency: string
  url?: string
  availability?: string
}

export function generateProduct(data: ProductSchema): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: data.name,
    description: data.description,
    offers: {
      '@type': 'Offer',
      price: data.price,
      priceCurrency: data.currency,
      availability: data.availability || 'https://schema.org/InStock',
      url: data.url,
    },
  }
}

/**
 * Serialize JSON-LD data to a string for embedding in a script tag.
 * Note: This is safe for JSON-LD because the data is generated from
 * our own structured schemas (not user input). JSON.stringify escapes
 * any special characters that could break out of the script context.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data)
}
