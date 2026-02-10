import type { Metadata } from 'next'
import { getCachedGlobal } from './getGlobals'
import { getServerSideURL } from './getURL'
import type { SiteSetting, Media } from '@/payload-types'

export interface GenerateSiteMetadataOptions {
  /** Page title (suffix will be added automatically) */
  title?: string
  /** Meta description */
  description?: string
  /** OG image URL or Media object */
  image?: string | Media | null
  /** Prevent indexing */
  noIndex?: boolean
  /** Canonical URL (full URL) */
  canonical?: string
  /** Open Graph type */
  type?: 'website' | 'article'
  /** Published date for articles */
  publishedTime?: string
  /** Modified date for articles */
  modifiedTime?: string
  /** Additional keywords */
  keywords?: string[]
}

/**
 * Generate metadata with fallbacks from SiteSettings
 *
 * @example
 * ```ts
 * export async function generateMetadata({ params }) {
 *   const page = await getPage(params.slug)
 *   return generateSiteMetadata({
 *     title: page.meta?.title || page.title,
 *     description: page.meta?.description,
 *     image: page.meta?.image,
 *     canonical: `${getServerSideURL()}/${page.slug}`,
 *   })
 * }
 * ```
 */
export async function generateSiteMetadata(
  options: GenerateSiteMetadataOptions = {},
): Promise<Metadata> {
  const siteSettings = (await getCachedGlobal('site-settings', 1)()) as SiteSetting | null
  const serverUrl = getServerSideURL()

  const defaults = siteSettings?.defaultMeta
  const siteName = siteSettings?.siteName || 'Website'
  const titleSuffix = defaults?.titleSuffix || ''

  // Build title
  const title = options.title ? `${options.title}${titleSuffix}` : defaults?.title || siteName

  // Build description
  const description = options.description || defaults?.description || ''

  // Resolve image URL
  let ogImageUrl: string = `${serverUrl}/website-template-OG.webp`
  if (options.image) {
    if (typeof options.image === 'string') {
      ogImageUrl = options.image.startsWith('http') ? options.image : `${serverUrl}${options.image}`
    } else if (options.image.url) {
      ogImageUrl = options.image.url.startsWith('http')
        ? options.image.url
        : `${serverUrl}${options.image.url}`
    }
  } else if (defaults?.ogImage && typeof defaults.ogImage === 'object' && defaults.ogImage.url) {
    ogImageUrl = defaults.ogImage.url.startsWith('http')
      ? defaults.ogImage.url
      : `${serverUrl}${defaults.ogImage.url}`
  }

  // Build metadata object
  const metadata: Metadata = {
    title,
    description,
    keywords: options.keywords,
    robots: options.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: options.canonical
      ? {
          canonical: options.canonical,
        }
      : undefined,
    openGraph: {
      title,
      description,
      type: options.type || 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      siteName,
      ...(options.publishedTime && { publishedTime: options.publishedTime }),
      ...(options.modifiedTime && { modifiedTime: options.modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  }

  return metadata
}

/**
 * Generate metadata for article/blog posts
 */
export async function generateArticleMetadata(
  options: GenerateSiteMetadataOptions & {
    author?: string
    section?: string
    tags?: string[]
  },
): Promise<Metadata> {
  const baseMetadata = await generateSiteMetadata({
    ...options,
    type: 'article',
  })

  return {
    ...baseMetadata,
    openGraph: {
      ...baseMetadata.openGraph,
      type: 'article',
      authors: options.author ? [options.author] : undefined,
      section: options.section,
      tags: options.tags,
    },
  }
}

/**
 * Generate metadata for products
 */
export async function generateProductMetadata(
  options: GenerateSiteMetadataOptions & {
    price?: number
    currency?: string
    availability?: 'in_stock' | 'out_of_stock' | 'preorder'
  },
): Promise<Metadata> {
  const baseMetadata = await generateSiteMetadata({
    ...options,
    type: 'website', // Products use website type for OG
  })

  return {
    ...baseMetadata,
    other: {
      ...(options.price && { 'product:price:amount': options.price.toString() }),
      ...(options.currency && { 'product:price:currency': options.currency }),
      ...(options.availability && { 'product:availability': options.availability }),
    },
  }
}
