'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { StaggeredGridBlock as StaggeredGridBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { CMSLink } from '@/components/Link'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const StaggeredGridCore = dynamic(() => import('./StaggeredGridCore'), {
  ssr: false,
})

const columnClasses = {
  '2': 'grid-cols-1 md:grid-cols-2',
  '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  '4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  '5': 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
}

// Static fallback
const StaggeredGridFallback: React.FC<StaggeredGridBlockProps> = (props) => {
  const { title, subtitle, items, columns = '3', spacing } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  if (!items || items.length === 0) return null

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <div className="container mx-auto px-4">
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
          {items.map((item, index) => {
            const itemImage = item.image as Media | undefined

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800"
              >
                {itemImage?.url && (
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={itemImage.url}
                      alt={itemImage.alt || item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  {item.description && (
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                  {item.link?.url && (
                    <CMSLink {...item.link} className="mt-3 text-primary hover:underline" />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export const StaggeredGridBlock: React.FC<StaggeredGridBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <StaggeredGridFallback {...props} />
  }

  return <StaggeredGridCore {...props} />
}
