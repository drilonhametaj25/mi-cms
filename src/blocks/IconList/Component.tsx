'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import type { IconListBlock as IconListBlockProps } from '@/payload-types'
import { FadeIn, StaggerChildren } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const layoutClasses = {
  list: 'flex flex-col gap-6',
  'grid-2': 'grid gap-6 md:grid-cols-2',
  'grid-3': 'grid gap-6 md:grid-cols-2 lg:grid-cols-3',
  'grid-4': 'grid gap-6 md:grid-cols-2 lg:grid-cols-4',
}

const iconColorClasses = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
  error: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  gray: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
}

const iconShapeClasses = {
  circle: 'rounded-full',
  square: 'rounded-lg',
  none: '',
}

export const IconListBlock: React.FC<IconListBlockProps> = (props) => {
  const {
    title,
    subtitle,
    items,
    layout = 'list',
    iconStyle = 'circle',
    iconColor = 'primary',
    spacing,
    animationConfig,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!items || items.length === 0) return null

  const renderIcon = (icon: string) => {
    // Check if it's an emoji (simple heuristic)
    const isEmoji = /\p{Emoji}/u.test(icon)

    if (isEmoji) {
      return <span className="text-2xl">{icon}</span>
    }

    // Fallback: render as text (for heroicon names, would need icon library)
    return <span className="text-lg font-bold uppercase">{icon.charAt(0)}</span>
  }

  const content = (
    <div className="container mx-auto px-4">
      {(title || subtitle) && (
        <div className="mb-10 text-center">
          {title && <h2 className="font-heading text-3xl font-bold md:text-4xl">{title}</h2>}
          {subtitle && (
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{subtitle}</p>
          )}
        </div>
      )}

      <div className={layoutClasses[layout as keyof typeof layoutClasses]}>
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <div
              className={cn(
                'flex h-12 w-12 shrink-0 items-center justify-center',
                iconStyle !== 'none' && iconColorClasses[iconColor as keyof typeof iconColorClasses],
                iconShapeClasses[iconStyle as keyof typeof iconShapeClasses],
              )}
            >
              {renderIcon(item.icon)}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              {item.description && (
                <p className="mt-1 text-gray-600 dark:text-gray-400">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {isAnimationEnabled ? (
        <FadeIn direction="up">
          <StaggerChildren>{content}</StaggerChildren>
        </FadeIn>
      ) : (
        content
      )}
    </section>
  )
}
