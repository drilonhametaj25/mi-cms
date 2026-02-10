'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { InteractiveSliderBlock as InteractiveSliderBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { CMSLink } from '@/components/Link'

const InteractiveSliderCore = dynamic(() => import('./InteractiveSliderCore'), {
  ssr: false,
})

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '21:9': 'aspect-[21/9]',
  '4:3': 'aspect-[4/3]',
  full: 'min-h-screen',
}

// Static fallback (first slide only)
const InteractiveSliderFallback: React.FC<InteractiveSliderBlockProps> = (props) => {
  const { slides, aspectRatio = '16:9', overlayStyle = 'gradient', contentPosition = 'center', spacing } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'

  if (!slides || slides.length === 0) return null

  const firstSlide = slides[0]
  const img = firstSlide.image as Media | undefined
  const textColorClass = firstSlide.textColor === 'dark' ? 'text-gray-900' : 'text-white'

  const contentPositionClasses = {
    center: 'items-center justify-center text-center',
    'bottom-left': 'items-end justify-start text-left pb-12 pl-8',
    'bottom-center': 'items-end justify-center text-center pb-12',
    'bottom-right': 'items-end justify-end text-right pb-12 pr-8',
  }

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <div
        className={cn(
          'relative flex overflow-hidden',
          aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
          contentPositionClasses[contentPosition as keyof typeof contentPositionClasses],
          textColorClass,
        )}
      >
        {img?.url && (
          <div className="absolute inset-0">
            <Image src={img.url} alt={img.alt || ''} fill className="object-cover" />
            {overlayStyle === 'gradient' && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            )}
            {overlayStyle === 'dark' && <div className="absolute inset-0 bg-black/40" />}
          </div>
        )}
        <div className="relative z-10 max-w-2xl px-4">
          {firstSlide.subtitle && (
            <p className="mb-2 text-sm font-medium uppercase tracking-wider opacity-80">
              {firstSlide.subtitle}
            </p>
          )}
          {firstSlide.title && (
            <h2 className="mb-4 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
              {firstSlide.title}
            </h2>
          )}
          {firstSlide.description && (
            <p className="mb-6 text-lg opacity-90">{firstSlide.description}</p>
          )}
          {firstSlide.cta?.[0]?.link?.url && <CMSLink {...firstSlide.cta[0].link} />}
        </div>
      </div>
    </section>
  )
}

export const InteractiveSliderBlock: React.FC<InteractiveSliderBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <InteractiveSliderFallback {...props} />
  }

  return <InteractiveSliderCore {...props} />
}
