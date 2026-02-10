'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { HorizontalScrollBlock as HorizontalScrollBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'

const HorizontalScrollCore = dynamic(() => import('./HorizontalScrollCore'), {
  ssr: false,
})

// Static fallback (vertical stack)
const HorizontalScrollFallback: React.FC<HorizontalScrollBlockProps> = (props) => {
  const { panels, spacing } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'

  if (!panels || panels.length === 0) return null

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {panels.map((panel, index) => {
        const img = panel.image as Media | undefined
        const textColorClass = panel.textColor === 'dark' ? 'text-gray-900' : 'text-white'

        return (
          <div
            key={index}
            className={cn('relative min-h-[60vh] flex items-center', textColorClass)}
            style={{ backgroundColor: panel.backgroundColor ?? '#1a1a1a' }}
          >
            {img?.url && (
              <div className="absolute inset-0">
                <Image
                  src={img.url}
                  alt={img.alt || ''}
                  fill
                  className="object-cover opacity-50"
                />
              </div>
            )}
            <div className="container relative z-10 mx-auto px-8 py-16">
              {panel.title && (
                <h3 className="mb-6 font-heading text-3xl font-bold md:text-4xl">
                  {panel.title}
                </h3>
              )}
              {panel.content && (
                <div className="max-w-xl">
                  <RichText data={panel.content} />
                </div>
              )}
              {panel.cta?.[0]?.link?.url && (
                <div className="mt-8">
                  <CMSLink {...panel.cta[0].link} />
                </div>
              )}
            </div>
          </div>
        )
      })}
    </section>
  )
}

export const HorizontalScrollBlock: React.FC<HorizontalScrollBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <HorizontalScrollFallback {...props} />
  }

  return <HorizontalScrollCore {...props} />
}
