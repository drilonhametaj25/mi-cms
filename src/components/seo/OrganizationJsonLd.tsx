import React from 'react'

interface ContactPoint {
  type: 'customer service' | 'technical support' | 'sales' | 'billing support'
  telephone: string
  email?: string
  areaServed?: string | string[]
  availableLanguage?: string | string[]
}

interface OrganizationJsonLdProps {
  /** Organization name */
  name: string
  /** Organization website URL */
  url: string
  /** Logo URL */
  logo?: string
  /** Social profile URLs (sameAs) */
  sameAs?: string[]
  /** Contact points */
  contactPoint?: ContactPoint[]
  /** Organization description */
  description?: string
  /** Email address */
  email?: string
  /** Phone number */
  telephone?: string
  /** Physical address */
  address?: {
    streetAddress?: string
    addressLocality?: string
    addressRegion?: string
    postalCode?: string
    addressCountry?: string
  }
  /** Founding date */
  foundingDate?: string
  /** Number of employees */
  numberOfEmployees?: string
}

/**
 * JSON-LD structured data for Organization schema
 *
 * @example
 * ```tsx
 * <OrganizationJsonLd
 *   name="My Company"
 *   url="https://example.com"
 *   logo="https://example.com/logo.png"
 *   sameAs={['https://twitter.com/mycompany', 'https://linkedin.com/company/mycompany']}
 * />
 * ```
 */
export function OrganizationJsonLd({
  name,
  url,
  logo,
  sameAs,
  contactPoint,
  description,
  email,
  telephone,
  address,
  foundingDate,
  numberOfEmployees,
}: OrganizationJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    ...(logo && { logo }),
    ...(description && { description }),
    ...(email && { email }),
    ...(telephone && { telephone }),
    ...(foundingDate && { foundingDate }),
    ...(numberOfEmployees && {
      numberOfEmployees: {
        '@type': 'QuantitativeValue',
        value: numberOfEmployees,
      },
    }),
    ...(sameAs && sameAs.length > 0 && { sameAs }),
    ...(address && {
      address: {
        '@type': 'PostalAddress',
        ...address,
      },
    }),
    ...(contactPoint &&
      contactPoint.length > 0 && {
        contactPoint: contactPoint.map((cp) => ({
          '@type': 'ContactPoint',
          contactType: cp.type,
          telephone: cp.telephone,
          ...(cp.email && { email: cp.email }),
          ...(cp.areaServed && { areaServed: cp.areaServed }),
          ...(cp.availableLanguage && { availableLanguage: cp.availableLanguage }),
        })),
      }),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default OrganizationJsonLd
