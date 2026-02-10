'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { TiltCardBlock as TiltCardBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { CMSLink } from '@/components/Link'

const TiltCardCore = dynamic(() => import('./TiltCardCore'), {
  ssr: false,
})

const columnClasses = {
  '2': 'grid-cols-1 sm:grid-cols-2',
  '3': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  '4': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

const cardStyleClasses = {
  elevated: 'bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl',
  flat: 'bg-gray-100 dark:bg-gray-800',
  outlined: 'border-2 border-gray-200 dark:border-gray-700 bg-transparent',
  glass: 'bg-white/10 backdrop-blur-md border border-white/20',
}

// Static fallback
const TiltCardFallback: React.FC<TiltCardBlockProps> = (props) => {
  const {
    title,
    subtitle,
    cards,
    columns = '3',
    cardStyle = 'elevated',
    imagePosition = 'top',
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  if (!cards || cards.length === 0) return null

  return (
    <section
      className={cn(
        'container mx-auto px-4',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {(title || subtitle) && (
        <div className="mb-12 text-center">
          {title && (
            <h2 className="font-heading text-3xl font-bold md:text-4xl">{title}</h2>
          )}
          {subtitle && (
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{subtitle}</p>
          )}
        </div>
      )}

      <div className={cn('grid gap-6', columnClasses[columns as keyof typeof columnClasses])}>
        {cards.map((card, index) => {
          const img = card.image as Media | undefined

          const cardContent = (
            <div
              className={cn(
                'group overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02]',
                cardStyleClasses[cardStyle as keyof typeof cardStyleClasses],
                imagePosition === 'left' && 'flex flex-row',
              )}
            >
              {img?.url && imagePosition !== 'background' && (
                <div
                  className={cn(
                    'relative overflow-hidden',
                    imagePosition === 'top' && 'aspect-[4/3]',
                    imagePosition === 'left' && 'w-1/3 shrink-0',
                  )}
                >
                  <Image
                    src={img.url}
                    alt={img.alt || card.title || ''}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div
                className={cn(
                  'relative p-6',
                  imagePosition === 'background' && 'min-h-[200px] flex flex-col justify-end',
                )}
              >
                {imagePosition === 'background' && img?.url && (
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={img.url}
                      alt={img.alt || card.title || ''}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  </div>
                )}
                <div className={cn('relative z-10', imagePosition === 'background' && 'text-white')}>
                  <h3 className="mb-2 font-heading text-xl font-semibold">{card.title}</h3>
                  {card.description && (
                    <p className={cn(
                      'text-sm',
                      imagePosition === 'background'
                        ? 'text-gray-200'
                        : 'text-gray-600 dark:text-gray-400',
                    )}>
                      {card.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )

          return (
            <div key={index}>
              {card.link?.[0]?.link?.url ? (
                <CMSLink {...card.link[0].link} className="block">
                  {cardContent}
                </CMSLink>
              ) : (
                cardContent
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export const TiltCardBlock: React.FC<TiltCardBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <TiltCardFallback {...props} />
  }

  return <TiltCardCore {...props} />
}
