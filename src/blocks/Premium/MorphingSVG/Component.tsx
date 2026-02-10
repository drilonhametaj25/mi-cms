'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import { cn } from '@/utilities/ui'
import type { MorphingSVGBlock as MorphingSVGBlockProps } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const MorphingSVGCore = dynamic(() => import('./MorphingSVGCore'), {
  ssr: false,
})

const sizeClasses = {
  small: 'w-[200px] h-[200px]',
  medium: 'w-[300px] h-[300px]',
  large: 'w-[400px] h-[400px]',
  xlarge: 'w-[500px] h-[500px]',
  full: 'w-full max-w-[600px] aspect-square',
}

// Static fallback (first shape only)
const MorphingSVGFallback: React.FC<MorphingSVGBlockProps> = (props) => {
  const {
    title,
    description,
    shapes,
    presetShapes = 'custom',
    viewBox = '0 0 200 200',
    svgSize = 'large',
    strokeOnly = false,
    strokeWidth = 2,
    backgroundColor,
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  // Get first shape or preset
  const getFirstShape = () => {
    if (presetShapes !== 'custom') {
      const presets: Record<string, { path: string; color: string }> = {
        geometric: { path: 'M100,10 A90,90 0 1,1 99.9,10 Z', color: '#3b82f6' },
        blob: { path: 'M100,20 Q150,20 160,60 Q170,100 150,140 Q130,180 100,180 Q70,180 50,140 Q30,100 40,60 Q50,20 100,20 Z', color: '#8b5cf6' },
        icons: { path: 'M100,20 L120,70 L180,70 L130,100 L150,160 L100,120 L50,160 L70,100 L20,70 L80,70 Z', color: '#f59e0b' },
        waves: { path: 'M20,100 Q50,50 100,100 Q150,150 180,100', color: '#10b981' },
      }
      return presets[presetShapes ?? 'geometric'] || presets.geometric
    }

    if (shapes && shapes.length > 0) {
      return { path: shapes[0].svgPath || '', color: shapes[0].color || '#3b82f6' }
    }

    return null
  }

  const firstShape = getFirstShape()
  if (!firstShape) return null

  return (
    <section
      className={cn(
        'flex flex-col items-center justify-center',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
      style={{ backgroundColor: backgroundColor ?? undefined }}
    >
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

      <div className={cn('mx-auto', sizeClasses[svgSize as keyof typeof sizeClasses])}>
        <svg viewBox={viewBox ?? '0 0 200 200'} className="h-full w-full">
          <path
            d={firstShape.path}
            fill={strokeOnly ? 'none' : firstShape.color}
            stroke={strokeOnly ? firstShape.color : 'none'}
            strokeWidth={strokeOnly ? (strokeWidth ?? 2) : 0}
          />
        </svg>
      </div>
    </section>
  )
}

export const MorphingSVGBlock: React.FC<MorphingSVGBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <MorphingSVGFallback {...props} />
  }

  return <MorphingSVGCore {...props} />
}
