import React from 'react'
import type { Product, Media } from '@/payload-types'

interface ProductJsonLdProps {
  product: Product
  url: string
}

/**
 * Generates JSON-LD structured data for a product
 * Following Schema.org Product specification
 */
export function ProductJsonLd({ product, url }: ProductJsonLdProps) {
  // Get image URLs
  const images = product.images
    ?.map((img) => {
      const media = img.image as Media | undefined
      return media?.url
    })
    .filter(Boolean) as string[]

  // Determine price and availability
  const price = product.salePrice ?? product.price
  const isOnSale = product.salePrice && product.salePrice < product.price
  const inStock = !(product.trackInventory ?? false) || (product.stock ?? 0) > 0

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription || product.meta?.description || '',
    image: images,
    sku: product.sku || undefined,
    url,
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: product.currency || 'EUR',
      price: price.toFixed(2),
      availability: inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      ...(isOnSale && product.compareAtPrice
        ? {
            priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
              .toISOString()
              .split('T')[0], // 30 days from now
          }
        : {}),
    },
    // Add category if available
    ...(product.categories && product.categories.length > 0
      ? {
          category:
            typeof product.categories[0] === 'object'
              ? product.categories[0].name
              : undefined,
        }
      : {}),
    // Add brand if available (could be extended in the future)
    // brand: {
    //   '@type': 'Brand',
    //   name: 'Your Brand',
    // },
  }

  // Remove undefined values
  const cleanJsonLd = JSON.parse(JSON.stringify(jsonLd))

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(cleanJsonLd, null, 2) }}
    />
  )
}

/**
 * Generates BreadcrumbList JSON-LD for product pages
 */
export function ProductBreadcrumbJsonLd({
  product,
  baseUrl,
}: {
  product: Product
  baseUrl: string
}) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: baseUrl,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Shop',
      item: `${baseUrl}/shop`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: product.name,
      item: `${baseUrl}/shop/${product.slug}`,
    },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 2) }}
    />
  )
}
