'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { ImageRevealBlock as ImageRevealBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { CMSLink } from '@/components/Link'

const ImageRevealCore = dynamic(() => import('./ImageRevealCore'), {
  ssr: false,
})

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '21:9': 'aspect-[21/9]',
  '3:2': 'aspect-[3/2]',
  auto: '',
}

const maxWidthClasses = {
  full: 'w-full',
  large: 'max-w-[1200px]',
  medium: 'max-w-[800px]',
  small: 'max-w-[600px]',
}

// Static fallback
const ImageRevealFallback: React.FC<ImageRevealBlockProps> = (props) => {
  const { image, aspectRatio = '16:9', maxWidth = 'full', caption, link, spacing } = props

  const img = image as Media | undefined
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  if (!img?.url) return null

  const content = (
    <figure
      className={cn(
        'mx-auto',
        maxWidthClasses[maxWidth as keyof typeof maxWidthClasses],
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden',
          aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
        )}
      >
        <Image
          src={img.url}
          alt={img.alt || ''}
          fill
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  )

  return (
    <section
      className={cn(
        'container mx-auto px-4',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {link?.[0]?.link?.url ? (
        <CMSLink {...link[0].link} className="block">
          {content}
        </CMSLink>
      ) : (
        content
      )}
    </section>
  )
}

export const ImageRevealBlock: React.FC<ImageRevealBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <ImageRevealFallback {...props} />
  }

  return <ImageRevealCore {...props} />
}
