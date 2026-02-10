import React from 'react'

interface WebSiteJsonLdProps {
  /** Website name */
  name: string
  /** Website URL */
  url: string
  /** Search URL with {search_term_string} placeholder */
  searchUrl?: string
  /** Website description */
  description?: string
  /** Publisher/Organization name */
  publisher?: string
  /** Alternate names */
  alternateName?: string[]
}

/**
 * JSON-LD structured data for WebSite schema
 *
 * @example
 * ```tsx
 * <WebSiteJsonLd
 *   name="My Website"
 *   url="https://example.com"
 *   searchUrl="https://example.com/search"
 *   description="A great website"
 * />
 * ```
 */
export function WebSiteJsonLd({
  name,
  url,
  searchUrl,
  description,
  publisher,
  alternateName,
}: WebSiteJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url,
    ...(description && { description }),
    ...(publisher && { publisher: { '@type': 'Organization', name: publisher } }),
    ...(alternateName && alternateName.length > 0 && { alternateName }),
    ...(searchUrl && {
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${searchUrl}?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    }),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default WebSiteJsonLd
