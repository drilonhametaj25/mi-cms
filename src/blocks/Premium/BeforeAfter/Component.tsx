'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { BeforeAfterBlock as BeforeAfterBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const BeforeAfterCore = dynamic(() => import('./BeforeAfterCore'), {
  ssr: false,
})

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '3:2': 'aspect-[3/2]',
}

const maxWidthClasses = {
  full: 'w-full',
  large: 'max-w-[1000px]',
  medium: 'max-w-[700px]',
}

// Static fallback (side by side)
const BeforeAfterFallback: React.FC<BeforeAfterBlockProps> = (props) => {
  const {
    title,
    description,
    beforeImage,
    afterImage,
    beforeLabel = 'Before',
    afterLabel = 'After',
    aspectRatio = '16:9',
    maxWidth = 'large',
    showLabels = true,
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const beforeImg = beforeImage as Media | undefined
  const afterImg = afterImage as Media | undefined

  if (!beforeImg?.url || !afterImg?.url) return null

  return (
    <section
      className={cn(
        'container mx-auto px-4',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <div className={cn('mx-auto', maxWidthClasses[maxWidth as keyof typeof maxWidthClasses])}>
        {(title || description) && (
          <div className="mb-8 text-center">
            {title && (
              <h2 className="font-heading text-3xl font-bold md:text-4xl">{title}</h2>
            )}
            {description && (
              <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{description}</p>
            )}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <div className="relative">
            <div
              className={cn(
                'relative overflow-hidden rounded-lg',
                aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
              )}
            >
              <Image
                src={beforeImg.url}
                alt={beforeImg.alt || beforeLabel || ''}
                fill
                className="object-cover"
              />
            </div>
            {showLabels && (
              <span className="absolute bottom-4 left-4 rounded bg-black/70 px-3 py-1 text-sm font-medium text-white">
                {beforeLabel}
              </span>
            )}
          </div>
          <div className="relative">
            <div
              className={cn(
                'relative overflow-hidden rounded-lg',
                aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
              )}
            >
              <Image
                src={afterImg.url}
                alt={afterImg.alt || afterLabel || ''}
                fill
                className="object-cover"
              />
            </div>
            {showLabels && (
              <span className="absolute bottom-4 right-4 rounded bg-black/70 px-3 py-1 text-sm font-medium text-white">
                {afterLabel}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export const BeforeAfterBlock: React.FC<BeforeAfterBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <BeforeAfterFallback {...props} />
  }

  return <BeforeAfterCore {...props} />
}
