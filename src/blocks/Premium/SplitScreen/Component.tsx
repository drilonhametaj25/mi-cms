'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { SplitScreenBlock as SplitScreenBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'

const SplitScreenCore = dynamic(() => import('./SplitScreenCore'), {
  ssr: false,
})

const splitRatioClasses = {
  '50-50': { left: 'w-1/2', right: 'w-1/2' },
  '40-60': { left: 'w-2/5', right: 'w-3/5' },
  '60-40': { left: 'w-3/5', right: 'w-2/5' },
  '33-67': { left: 'w-1/3', right: 'w-2/3' },
  '67-33': { left: 'w-2/3', right: 'w-1/3' },
}

interface SideProps {
  side: SplitScreenBlockProps['left']
  className?: string
}

const SideContent: React.FC<SideProps> = ({ side, className }) => {
  if (!side) return null

  const img = side.image as Media | undefined
  const textColorClass = side.textColor === 'light' ? 'text-white' : 'text-gray-900'

  return (
    <div
      className={cn('relative flex items-center justify-center p-8', textColorClass, className)}
      style={{ backgroundColor: side.backgroundColor ?? undefined }}
    >
      {side.contentType === 'image' && img?.url && (
        <div className="absolute inset-0">
          <Image src={img.url} alt={img.alt || ''} fill className="object-cover" />
        </div>
      )}

      {side.contentType === 'text' && (
        <div className="relative z-10 max-w-md">
          {img?.url && (
            <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-lg">
              <Image src={img.url} alt={img.alt || ''} fill className="object-cover" />
            </div>
          )}
          {side.title && (
            <h3 className="mb-4 font-heading text-3xl font-bold md:text-4xl">{side.title}</h3>
          )}
          {side.content && (
            <div className="mb-6">
              <RichText data={side.content} />
            </div>
          )}
          {side.cta?.[0]?.link?.url && <CMSLink {...side.cta[0].link} />}
        </div>
      )}

      {side.contentType === 'video' && side.videoUrl && (
        <div className="relative aspect-video w-full">
          <iframe
            src={side.videoUrl}
            className="absolute inset-0 h-full w-full"
            allowFullScreen
          />
        </div>
      )}
    </div>
  )
}

// Static fallback
const SplitScreenFallback: React.FC<SplitScreenBlockProps> = (props) => {
  const {
    left,
    right,
    splitDirection = 'horizontal',
    splitRatio = '50-50',
    height = '100vh',
    gap = 0,
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'
  const ratioClasses = splitRatioClasses[splitRatio as keyof typeof splitRatioClasses]

  const isVertical = splitDirection === 'vertical'

  return (
    <section
      className={cn(
        'overflow-hidden',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
      style={{ height: height === 'auto' ? 'auto' : (height ?? '100vh') }}
    >
      <div
        className={cn(
          'flex h-full',
          isVertical ? 'flex-col' : 'flex-row',
          splitDirection === 'diagonal' && 'flex-row',
        )}
        style={{ gap: gap ?? 0 }}
      >
        <SideContent
          side={left}
          className={cn(
            isVertical ? 'h-1/2 w-full' : ratioClasses.left,
            'min-h-[300px]',
          )}
        />
        <SideContent
          side={right}
          className={cn(
            isVertical ? 'h-1/2 w-full' : ratioClasses.right,
            'min-h-[300px]',
          )}
        />
      </div>
    </section>
  )
}

export const SplitScreenBlock: React.FC<SplitScreenBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <SplitScreenFallback {...props} />
  }

  return <SplitScreenCore {...props} />
}
