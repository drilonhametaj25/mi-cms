import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { AnimationProvider } from '@/components/animations'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { clashDisplay, satoshi, cabinetGrotesk, generalSans } from '../fonts'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { WebSiteJsonLd, OrganizationJsonLd } from '@/components/seo'
import type { SiteSetting, Media } from '@/payload-types'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()
  const siteSettings = (await getCachedGlobal('site-settings', 1)()) as SiteSetting | null
  const serverUrl = getServerSideURL()

  // Get organization logo URL
  const orgLogo = siteSettings?.organization?.logo as Media | undefined
  const orgLogoUrl = orgLogo?.url
    ? orgLogo.url.startsWith('http')
      ? orgLogo.url
      : `${serverUrl}${orgLogo.url}`
    : undefined

  // Get social profile URLs for sameAs
  const sameAs =
    siteSettings?.socialLinks?.map((link) => link.url).filter((url): url is string => !!url) || []

  // Add organization sameAs URLs if defined
  const orgSameAs = siteSettings?.organization?.sameAs
    ?.map((item) => item.url)
    .filter((url): url is string => !!url)
  if (orgSameAs && orgSameAs.length > 0) {
    sameAs.push(...orgSameAs)
  }

  return (
    <html
      className={cn(
        clashDisplay.variable,
        satoshi.variable,
        cabinetGrotesk.variable,
        generalSans.variable,
        GeistMono.variable,
      )}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        {/* JSON-LD Structured Data */}
        <WebSiteJsonLd
          name={siteSettings?.siteName || 'Website'}
          url={serverUrl}
          searchUrl={`${serverUrl}/search`}
          description={siteSettings?.tagline || siteSettings?.defaultMeta?.description || undefined}
        />
        <OrganizationJsonLd
          name={siteSettings?.organization?.name || siteSettings?.siteName || 'Organization'}
          url={serverUrl}
          logo={orgLogoUrl}
          sameAs={sameAs.length > 0 ? sameAs : undefined}
          email={siteSettings?.email || undefined}
          telephone={siteSettings?.phone || undefined}
        />
      </head>
      <body>
        <Providers>
          <AnimationProvider>
            <AdminBar
              adminBarProps={{
                preview: isEnabled,
              }}
            />
            <Header />
            {children}
            <Footer />
          </AnimationProvider>
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@payloadcms',
  },
}
