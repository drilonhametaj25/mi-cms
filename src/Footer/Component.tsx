import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

import type { Footer, Media, Page, Post } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { SocialLinks } from '@/components/layout/SocialLinks'

function getYear(): string {
  return new Date().getFullYear().toString()
}

function formatCopyright(text: string): string {
  return text.replace('{year}', getYear())
}

function getLinkHref(link: { type?: string | null; reference?: { relationTo: string; value: number | Page | Post } | null; url?: string | null }): string {
  if (link.type === 'custom' && link.url) {
    return link.url
  }
  if (link.type === 'reference' && link.reference) {
    const doc = link.reference.value
    if (typeof doc === 'object' && 'slug' in doc && doc.slug) {
      if (link.reference.relationTo === 'posts') {
        return `/blog/${doc.slug}`
      }
      return doc.slug === 'home' ? '/' : `/${doc.slug}`
    }
  }
  return '#'
}

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 2)()

  const columns = footerData?.columns || []
  const navItems = footerData?.navItems || []
  const socialLinks = footerData?.socialLinks || []
  const copyright = footerData?.copyright || '© {year} Company. All rights reserved.'
  const legalLinks = footerData?.legalLinks || []
  const logo = footerData?.logo as Media | null
  const description = footerData?.description

  const formattedSocialLinks = socialLinks.map((link) => ({
    platform: link.platform as 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'youtube' | 'tiktok' | 'github' | 'discord',
    url: link.url,
  }))

  return (
    <footer className="mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link className="flex items-center mb-4" href="/">
              {logo?.url ? (
                <Image
                  src={logo.url}
                  alt={logo.alt || 'Logo'}
                  width={150}
                  height={40}
                  className="h-10 w-auto"
                />
              ) : (
                <Logo />
              )}
            </Link>
            {description && (
              <p className="text-sm text-white/70 mb-4 max-w-xs">
                {description}
              </p>
            )}
            {formattedSocialLinks.length > 0 && (
              <SocialLinks links={formattedSocialLinks} variant="default" />
            )}
          </div>

          {/* Footer Columns */}
          {columns.map((column, index) => (
            <div key={index} className="lg:col-span-2">
              <h3 className="font-semibold text-white mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links?.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={getLinkHref(link.link || {})}
                      target={link.link?.newTab ? '_blank' : undefined}
                      rel={link.link?.newTab ? 'noopener noreferrer' : undefined}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Legacy Nav Items (if no columns) */}
          {columns.length === 0 && navItems.length > 0 && (
            <div className="lg:col-span-4">
              <nav className="flex flex-wrap gap-4">
                {navItems.map(({ link }, i) => (
                  <CMSLink className="text-white/70 hover:text-white text-sm" key={i} {...link} />
                ))}
              </nav>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            {formatCopyright(copyright)}
          </p>

          <div className="flex items-center gap-6">
            {legalLinks.map((link, index) => (
              <Link
                key={index}
                href={getLinkHref(link.link || {})}
                target={link.link?.newTab ? '_blank' : undefined}
                rel={link.link?.newTab ? 'noopener noreferrer' : undefined}
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <ThemeSelector />
          </div>
        </div>
      </div>
    </footer>
  )
}
