import React from 'react'
import type { Post, User, Media, Category } from '@/payload-types'

interface BlogJsonLdProps {
  post: Post
  url: string
}

/**
 * JSON-LD structured data for blog posts
 * Implements BlogPosting schema from schema.org
 */
export function BlogJsonLd({ post, url }: BlogJsonLdProps) {
  const author = post.populatedAuthors?.[0] || (post.authors?.[0] as User | undefined)
  const heroImage = post.heroImage as Media | undefined
  const metaImage = post.meta?.image as Media | undefined
  const image = heroImage || metaImage
  const categories = post.categories as Category[] | undefined

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.meta?.description || '',
    image: image?.url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: author
      ? {
          '@type': 'Person',
          name: author.name || 'Unknown',
        }
      : undefined,
    publisher: {
      '@type': 'Organization',
      name: process.env.NEXT_PUBLIC_SITE_NAME || 'Blog',
      logo: process.env.NEXT_PUBLIC_SERVER_URL
        ? {
            '@type': 'ImageObject',
            url: `${process.env.NEXT_PUBLIC_SERVER_URL}/logo.png`,
          }
        : undefined,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    wordCount: post.readTime ? post.readTime * 200 : undefined,
    articleSection: categories?.[0]?.title,
    keywords: post.tags
      ? (post.tags as Array<{ name?: string }>)
          .map((tag) => (typeof tag === 'object' ? tag.name : ''))
          .filter(Boolean)
          .join(', ')
      : undefined,
  }

  // Remove undefined values
  const cleanJsonLd = JSON.parse(JSON.stringify(jsonLd))

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(cleanJsonLd) }}
    />
  )
}

interface BlogBreadcrumbJsonLdProps {
  post: Post
  baseUrl: string
}

/**
 * JSON-LD breadcrumb for blog posts
 */
export function BlogBreadcrumbJsonLd({ post, baseUrl }: BlogBreadcrumbJsonLdProps) {
  const categories = post.categories as Category[] | undefined
  const firstCategory = categories?.[0]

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
      name: 'Blog',
      item: `${baseUrl}/blog`,
    },
  ]

  if (firstCategory) {
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: firstCategory.title,
      item: `${baseUrl}/blog/category/${firstCategory.slug}`,
    })
    items.push({
      '@type': 'ListItem',
      position: 4,
      name: post.title,
      item: `${baseUrl}/blog/${post.slug}`,
    })
  } else {
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: post.title,
      item: `${baseUrl}/blog/${post.slug}`,
    })
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default BlogJsonLd
