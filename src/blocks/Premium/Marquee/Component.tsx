'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { MarqueeBlock as MarqueeBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const MarqueeCore = dynamic(() => import('./MarqueeCore'), {
  ssr: false,
})

const textSizeClasses = {
  small: 'text-2xl md:text-3xl',
  medium: 'text-3xl md:text-4xl',
  large: 'text-4xl md:text-6xl',
  xlarge: 'text-5xl md:text-8xl',
}

// Static fallback (shows items without animation)
const MarqueeFallback: React.FC<MarqueeBlockProps> = (props) => {
  const {
    contentType = 'text',
    textItems,
    images,
    direction = 'left',
    gap = 48,
    separator = '•',
    textSize = 'large',
    strokeText = false,
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isHorizontal = direction === 'left' || direction === 'right'

  return (
    <section
      className={cn(
        'overflow-hidden',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <div
        className={cn(
          'flex items-center',
          isHorizontal ? 'flex-row flex-wrap justify-center' : 'flex-col',
        )}
        style={{ gap: gap ?? 48 }}
      >
        {contentType === 'text' || contentType === 'mixed' ? (
          textItems?.map((item, index) => (
            <React.Fragment key={index}>
              <span
                className={cn(
                  'whitespace-nowrap font-heading font-bold',
                  textSizeClasses[textSize as keyof typeof textSizeClasses],
                  item.highlight && 'text-primary',
                  strokeText && 'text-transparent [-webkit-text-stroke:2px_currentColor]',
                )}
              >
                {item.text}
              </span>
              {index < (textItems?.length ?? 0) - 1 && (
                <span className="text-gray-400">{separator}</span>
              )}
            </React.Fragment>
          ))
        ) : (
          images?.map((item, index) => {
            const img = item.image as Media | undefined
            if (!img?.url) return null

            return (
              <div key={index} className="relative h-16 w-32 shrink-0">
                <Image
                  src={img.url}
                  alt={item.alt || img.alt || ''}
                  fill
                  className="object-contain"
                />
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}

export const MarqueeBlock: React.FC<MarqueeBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <MarqueeFallback {...props} />
  }

  return <MarqueeCore {...props} />
}
