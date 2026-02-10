'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import type { SocialLinksBlock as SocialLinksBlockProps } from '@/payload-types'
import { FadeIn } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const platformLabels: Record<string, string> = {
  facebook: 'Facebook',
  twitter: 'Twitter',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  github: 'GitHub',
  discord: 'Discord',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
  email: 'Email',
  website: 'Website',
}

const platformIcons: Record<string, string> = {
  facebook: 'f',
  twitter: '𝕏',
  instagram: '📷',
  linkedin: 'in',
  youtube: '▶',
  tiktok: '♪',
  github: '⌂',
  discord: '💬',
  telegram: '✈',
  whatsapp: '📱',
  email: '✉',
  website: '🌐',
}

const sizeClasses = {
  small: 'h-8 w-8 text-sm',
  medium: 'h-10 w-10 text-base',
  large: 'h-12 w-12 text-lg',
}

const alignmentClasses = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
}

export const SocialLinksBlock: React.FC<SocialLinksBlockProps> = (props) => {
  const {
    title,
    subtitle,
    links,
    style = 'icons',
    size = 'medium',
    alignment = 'center',
    spacing,
    animationConfig,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!links || links.length === 0) return null

  const renderLink = (link: (typeof links)[0], index: number) => {
    const label = link.label || platformLabels[link.platform] || link.platform
    const icon = platformIcons[link.platform] || '🔗'

    if (style === 'buttons') {
      return (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 font-medium transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
          aria-label={label}
        >
          <span>{icon}</span>
          <span>{label}</span>
        </a>
      )
    }

    if (style === 'icons-labels') {
      return (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-2 transition-colors hover:text-primary"
          aria-label={label}
        >
          <span
            className={cn(
              'flex items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-primary hover:text-white dark:bg-gray-800',
              sizeClasses[size as keyof typeof sizeClasses],
            )}
          >
            {icon}
          </span>
          <span className="text-sm">{label}</span>
        </a>
      )
    }

    // Icons only
    return (
      <a
        key={index}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'flex items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-primary hover:text-white dark:bg-gray-800',
          sizeClasses[size as keyof typeof sizeClasses],
        )}
        aria-label={label}
      >
        {icon}
      </a>
    )
  }

  const content = (
    <div className="container mx-auto px-4">
      {(title || subtitle) && (
        <div className="mb-8 text-center">
          {title && <h2 className="font-heading text-2xl font-bold md:text-3xl">{title}</h2>}
          {subtitle && (
            <p className="mt-2 text-gray-600 dark:text-gray-400">{subtitle}</p>
          )}
        </div>
      )}

      <div
        className={cn(
          'flex flex-wrap gap-4',
          alignmentClasses[alignment as keyof typeof alignmentClasses],
        )}
      >
        {links.map((link, index) => renderLink(link, index))}
      </div>
    </div>
  )

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {isAnimationEnabled ? <FadeIn direction="up">{content}</FadeIn> : content}
    </section>
  )
}
