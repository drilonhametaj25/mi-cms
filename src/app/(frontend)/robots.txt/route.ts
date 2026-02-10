import { getCachedGlobal } from '@/utilities/getGlobals'
import type { SiteSetting } from '@/payload-types'

export const dynamic = 'force-dynamic'
export const revalidate = 3600 // Revalidate every hour

export async function GET() {
  const siteSettings = (await getCachedGlobal('site-settings', 1)()) as SiteSetting | null

  const SITE_URL =
    process.env.NEXT_PUBLIC_SERVER_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    'https://example.com'

  // Default disallow paths
  const defaultDisallowPaths = ['/admin/*', '/api/*']

  // Get custom disallow paths from settings
  const customDisallowPaths =
    siteSettings?.robotsTxt?.disallowPaths
      ?.map((item) => item.path)
      .filter((path): path is string => Boolean(path)) || []

  // Merge paths (custom paths override defaults if any are set)
  const disallowPaths = customDisallowPaths.length > 0 ? customDisallowPaths : defaultDisallowPaths

  // Get additional rules
  const additionalRules = siteSettings?.robotsTxt?.additionalRules || ''

  // Build robots.txt content
  const robotsTxtLines = [
    '# robots.txt',
    '# Generated dynamically from Site Settings',
    '',
    'User-agent: *',
    ...disallowPaths.map((path) => `Disallow: ${path}`),
    '',
  ]

  // Add additional custom rules if any
  if (additionalRules.trim()) {
    robotsTxtLines.push('# Custom rules', additionalRules.trim(), '')
  }

  // Add host and sitemaps
  robotsTxtLines.push(
    `Host: ${SITE_URL}`,
    '',
    '# Sitemaps',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `Sitemap: ${SITE_URL}/pages-sitemap.xml`,
    `Sitemap: ${SITE_URL}/posts-sitemap.xml`,
    `Sitemap: ${SITE_URL}/products-sitemap.xml`,
  )

  const robotsTxt = robotsTxtLines.join('\n')

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
