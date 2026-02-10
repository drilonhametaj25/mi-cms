import React from 'react'

interface FAQItem {
  /** The question */
  question: string
  /** The answer (can include HTML) */
  answer: string
}

interface FAQJsonLdProps {
  /** Array of FAQ items */
  items: FAQItem[]
}

/**
 * JSON-LD structured data for FAQPage schema
 *
 * @example
 * ```tsx
 * <FAQJsonLd
 *   items={[
 *     { question: 'What is your return policy?', answer: 'We offer 30-day returns.' },
 *     { question: 'How do I contact support?', answer: 'Email us at support@example.com' },
 *   ]}
 * />
 * ```
 */
export function FAQJsonLd({ items }: FAQJsonLdProps) {
  if (!items || items.length === 0) return null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default FAQJsonLd
