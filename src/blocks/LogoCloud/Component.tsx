'use client'

import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { LogoCloudBlock as LogoCloudBlockProps, Media } from '@/payload-types'
import { FadeIn, StaggerChildren } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const columnClasses = {
  '3': 'grid-cols-2 md:grid-cols-3',
  '4': 'grid-cols-2 md:grid-cols-4',
  '5': 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
  '6': 'grid-cols-3 md:grid-cols-6',
}

export const LogoCloudBlock: React.FC<LogoCloudBlockProps> = (props) => {
  const {
    title,
    subtitle,
    logos,
    style = 'grid',
    grayscale = true,
    columns = '4',
    spacing,
    animationConfig,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!logos || logos.length === 0) return null

  const renderLogo = (item: (typeof logos)[0], index: number) => {
    const logoMedia = item.logo as Media | undefined
    if (!logoMedia?.url) return null

    const logoElement = (
      <div
        className={cn(
          'flex items-center justify-center p-4 transition-all duration-300',
          grayscale && 'grayscale hover:grayscale-0',
        )}
      >
        <Image
          src={logoMedia.url}
          alt={item.name || 'Partner logo'}
          width={logoMedia.width || 160}
          height={logoMedia.height || 80}
          className="max-h-12 w-auto object-contain md:max-h-16"
        />
      </div>
    )

    if (item.url) {
      return (
        <a
          key={index}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          aria-label={`Visit ${item.name}`}
        >
          {logoElement}
        </a>
      )
    }

    return <div key={index}>{logoElement}</div>
  }

  const renderLogos = () => {
    if (style === 'marquee') {
      return (
        <div className="relative overflow-hidden">
          <div className="animate-marquee flex gap-8">
            {logos.map((item, index) => renderLogo(item, index))}
            {logos.map((item, index) => renderLogo(item, index + logos.length))}
          </div>
        </div>
      )
    }

    if (style === 'inline') {
      return (
        <div className="flex flex-wrap items-center justify-center gap-8">
          {logos.map((item, index) => renderLogo(item, index))}
        </div>
      )
    }

    // Grid style
    return (
      <div className={cn('grid gap-8', columnClasses[columns as keyof typeof columnClasses])}>
        {logos.map((item, index) => renderLogo(item, index))}
      </div>
    )
  }

  const content = (
    <div className="container mx-auto px-4">
      {(title || subtitle) && (
        <div className="mb-10 text-center">
          {title && <h2 className="font-heading text-2xl font-bold md:text-3xl">{title}</h2>}
          {subtitle && <p className="mt-2 text-gray-600 dark:text-gray-400">{subtitle}</p>}
        </div>
      )}
      {isAnimationEnabled && style === 'grid' ? (
        <StaggerChildren>{renderLogos()}</StaggerChildren>
      ) : (
        renderLogos()
      )}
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
