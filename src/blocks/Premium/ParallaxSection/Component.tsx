'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { ParallaxSectionBlock as ParallaxSectionBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import RichText from '@/components/RichText'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const ParallaxSectionCore = dynamic(() => import('./ParallaxSectionCore'), {
  ssr: false,
})

const heightClasses = {
  viewport: 'min-h-screen',
  '150vh': 'min-h-[150vh]',
  '200vh': 'min-h-[200vh]',
}

const contentPositionClasses = {
  top: 'items-start pt-20',
  center: 'items-center',
  bottom: 'items-end pb-20',
}

// Static fallback
const ParallaxSectionFallback: React.FC<ParallaxSectionBlockProps> = (props) => {
  const {
    layers,
    content,
    contentPosition = 'center',
    height = 'viewport',
    overlay,
    overlayOpacity = 30,
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'

  // Get background layer (highest z-index or first)
  const sortedLayers = [...(layers || [])].sort((a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0))
  const bgLayer = sortedLayers[0]
  const bgImage = bgLayer?.image as Media | undefined

  return (
    <section
      className={cn(
        'relative flex flex-col justify-center overflow-hidden',
        heightClasses[height as keyof typeof heightClasses] ?? heightClasses.viewport,
        contentPositionClasses[contentPosition as keyof typeof contentPositionClasses],
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {/* Background */}
      {bgImage?.url && (
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImage.url}
            alt={bgImage.alt || ''}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
      )}

      {/* Overlay */}
      {overlay && (
        <div
          className="absolute inset-0 z-10 bg-black"
          style={{ opacity: (overlayOpacity ?? 30) / 100 }}
        />
      )}

      {/* Content */}
      {content && (
        <div className="container relative z-20 mx-auto px-4 text-center text-white">
          <RichText data={content} />
        </div>
      )}
    </section>
  )
}

export const ParallaxSectionBlock: React.FC<ParallaxSectionBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <ParallaxSectionFallback {...props} />
  }

  return <ParallaxSectionCore {...props} />
}
