import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Post, Media, User } from '@/payload-types'

const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Blog'
const SITE_DESCRIPTION = process.env.NEXT_PUBLIC_SITE_DESCRIPTION || 'Latest articles and updates'

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function formatRFC822Date(dateString: string): string {
  const date = new Date(dateString)
  return date.toUTCString()
}

function generateRSSXML(posts: Post[]): string {
  const items = posts
    .map((post) => {
      const heroImage = post.heroImage as Media | undefined
      const author = post.populatedAuthors?.[0] || (post.authors?.[0] as User | undefined)
      const pubDate = post.publishedAt || post.createdAt

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <description>${escapeXml(post.meta?.description || '')}</description>
      <pubDate>${formatRFC822Date(pubDate)}</pubDate>
      ${author?.name ? `<author>${escapeXml(author.name)}</author>` : ''}
      ${heroImage?.url ? `<enclosure url="${escapeXml(heroImage.url)}" type="${heroImage.mimeType || 'image/jpeg'}" />` : ''}
    </item>`
    })
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
    <lastBuildDate>${formatRFC822Date(new Date().toISOString())}</lastBuildDate>
    <atom:link href="${SITE_URL}/api/rss" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`
}

export async function GET() {
  try {
    const payload = await getPayload({ config: configPromise })

    const { docs: posts } = await payload.find({
      collection: 'posts',
      where: {
        _status: { equals: 'published' },
      },
      sort: '-publishedAt',
      limit: 20,
      depth: 1,
    })

    const xml = generateRSSXML(posts)

    return new Response(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    })
  } catch (error) {
    console.error('[RSS] Error generating feed:', error)
    return new Response('Error generating RSS feed', { status: 500 })
  }
}
