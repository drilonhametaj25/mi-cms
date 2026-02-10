'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import { cn } from '@/utilities/ui'
import type { KineticTypographyBlock as KineticTypographyBlockProps } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const KineticTypographyCore = dynamic(() => import('./KineticTypographyCore'), {
  ssr: false,
})

const textSizeClasses = {
  medium: 'text-2xl md:text-3xl lg:text-4xl',
  large: 'text-3xl md:text-4xl lg:text-5xl',
  xlarge: 'text-4xl md:text-6xl lg:text-7xl',
  display: 'text-5xl md:text-7xl lg:text-9xl',
}

const textAlignClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

// Static fallback
const KineticTypographyFallback: React.FC<KineticTypographyBlockProps> = (props) => {
  const {
    text,
    textSize = 'xlarge',
    textAlign = 'center',
    textColor,
    highlightWords,
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  if (!text) return null

  // Highlight words in text
  const renderTextWithHighlights = () => {
    if (!highlightWords || highlightWords.length === 0) {
      return text
    }

    const highlightSet = new Set(highlightWords.map((h) => h.word?.toLowerCase()))
    const words = text.split(' ')

    return words.map((word, index) => {
      const isHighlighted = highlightSet.has(word.toLowerCase().replace(/[^a-z0-9]/gi, ''))

      return (
        <React.Fragment key={index}>
          {index > 0 && ' '}
          <span className={isHighlighted ? 'text-primary' : undefined}>{word}</span>
        </React.Fragment>
      )
    })
  }

  return (
    <section
      className={cn(
        'container mx-auto px-4',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <p
        className={cn(
          'font-heading font-bold leading-tight',
          textSizeClasses[textSize as keyof typeof textSizeClasses],
          textAlignClasses[textAlign as keyof typeof textAlignClasses],
        )}
        style={textColor ? { color: textColor } : undefined}
      >
        {renderTextWithHighlights()}
      </p>
    </section>
  )
}

export const KineticTypographyBlock: React.FC<KineticTypographyBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <KineticTypographyFallback {...props} />
  }

  return <KineticTypographyCore {...props} />
}
