'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { StaggeredGridBlock as StaggeredGridBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { CMSLink } from '@/components/Link'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'

const columnClasses = {
  '2': 'grid-cols-1 md:grid-cols-2',
  '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  '4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  '5': 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
}

const hoverClasses = {
  scale: 'hover:scale-[1.03] hover:shadow-xl',
  lift: 'hover:-translate-y-2 hover:shadow-2xl',
  glow: 'hover:shadow-[0_0_30px_rgba(var(--color-primary),0.3)]',
  none: '',
}

const StaggeredGridCore: React.FC<StaggeredGridBlockProps> = (props) => {
  const {
    title,
    subtitle,
    items,
    columns = '3',
    staggerDirection = 'top-left',
    staggerDelay = 0.08,
    itemAnimation = 'fadeIn',
    hoverEffect = 'scale',
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )
  const duration = anim?.duration ?? 0.8

  // Calculate stagger order based on direction
  const getStaggerOrder = (index: number, total: number, cols: number) => {
    const row = Math.floor(index / cols)
    const col = index % cols
    const maxRow = Math.ceil(total / cols) - 1
    const maxCol = cols - 1

    switch (staggerDirection) {
      case 'top-left':
        return row + col
      case 'top-right':
        return row + (maxCol - col)
      case 'bottom-left':
        return (maxRow - row) + col
      case 'bottom-right':
        return (maxRow - row) + (maxCol - col)
      case 'center': {
        const centerRow = maxRow / 2
        const centerCol = maxCol / 2
        return Math.abs(row - centerRow) + Math.abs(col - centerCol)
      }
      case 'random':
        return Math.random() * total
      default:
        return index
    }
  }

  useGSAP(
    () => {
      if (reducedMotion || !gridRef.current) return

      const ctx = gsap.context(() => {
        const cols = parseInt(columns ?? '3')
        const total = items?.length ?? 0

        // Sort items by stagger order
        const orderedItems = itemRefs.current
          .map((ref, i) => ({ ref, order: getStaggerOrder(i, total, cols) }))
          .sort((a, b) => a.order - b.order)

        // Get animation properties based on itemAnimation type
        let fromProps: gsap.TweenVars = { opacity: 0 }

        switch (itemAnimation) {
          case 'scaleIn':
            fromProps = { opacity: 0, scale: 0.8 * intensity }
            break
          case 'slideIn':
            fromProps = { opacity: 0, y: 60 * intensity }
            break
          case 'flipIn':
            fromProps = { opacity: 0, rotateY: 90 * intensity }
            break
          default:
            fromProps = { opacity: 0, y: 40 * intensity }
        }

        orderedItems.forEach(({ ref }, i) => {
          if (!ref) return

          gsap.fromTo(
            ref,
            fromProps,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              rotateY: 0,
              duration: duration,
              ease: 'power3.out',
              delay: i * (staggerDelay ?? 0.08),
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 80%',
              },
            }
          )
        })
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, staggerDirection, itemAnimation, intensity] }
  )

  if (!items || items.length === 0) return null

  return (
    <section
      ref={sectionRef}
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

        <div
          ref={gridRef}
          className={cn('grid gap-6', columnClasses[columns as keyof typeof columnClasses])}
        >
          {items.map((item, index) => {
            const itemImage = item.image as Media | undefined

            return (
              <div
                key={index}
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                className={cn(
                  'group relative overflow-hidden rounded-xl bg-gray-100 opacity-0 transition-all duration-300 dark:bg-gray-800',
                  hoverClasses[hoverEffect as keyof typeof hoverClasses],
                )}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {itemImage?.url && (
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={itemImage.url}
                      alt={itemImage.alt || item.title || ''}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  {item.description && (
                    <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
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

export default StaggeredGridCore
