'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { AnimatedHeroBlock as AnimatedHeroBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { CMSLink } from '@/components/Link'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

// Lazy load the animated core component
const AnimatedHeroCore = dynamic(() => import('./AnimatedHeroCore'), {
  ssr: false,
})

const heightClasses = {
  auto: 'min-h-[60vh]',
  screen: 'min-h-screen',
  half: 'min-h-[50vh]',
  threequarters: 'min-h-[75vh]',
}

const alignmentClasses = {
  left: 'text-left items-start',
  center: 'text-center items-center',
  right: 'text-right items-end',
}

// Static fallback component for reduced motion
const AnimatedHeroFallback: React.FC<AnimatedHeroBlockProps> = (props) => {
  const {
    title,
    subtitle,
    buttons,
    backgroundType = 'image',
    backgroundImage,
    backgroundVideo,
    backgroundColor,
    overlay = true,
    overlayOpacity = 50,
    alignment = 'center',
    height = 'screen',
    textColor = 'light',
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'
  const bgImage = backgroundImage as Media | undefined

  return (
    <section
      className={cn(
        'relative flex flex-col justify-center overflow-hidden',
        heightClasses[height as keyof typeof heightClasses] ?? heightClasses.screen,
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
        textColor === 'light' ? 'text-white' : 'text-gray-900',
      )}
      style={backgroundType === 'color' ? { backgroundColor: backgroundColor ?? '#0f172a' } : undefined}
    >
      {/* Background Image */}
      {backgroundType === 'image' && bgImage?.url && (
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

      {/* Background Video */}
      {backgroundType === 'video' && backgroundVideo && (
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        </div>
      )}

      {/* Overlay */}
      {overlay && (backgroundType === 'image' || backgroundType === 'video') && (
        <div
          className="absolute inset-0 z-10 bg-black"
          style={{ opacity: (overlayOpacity ?? 50) / 100 }}
        />
      )}

      {/* Content */}
      <div className="container relative z-20 mx-auto px-4">
        <div
          className={cn(
            'flex max-w-4xl flex-col gap-6',
            alignmentClasses[alignment as keyof typeof alignmentClasses] ?? alignmentClasses.center,
            alignment === 'center' && 'mx-auto',
            alignment === 'right' && 'ml-auto',
          )}
        >
          <h1 className="font-heading text-4xl font-bold leading-tight md:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>

          {subtitle && (
            <p className="text-lg opacity-90 md:text-xl lg:text-2xl">{subtitle}</p>
          )}

          {buttons && buttons.length > 0 && (
            <div
              className={cn(
                'flex flex-wrap gap-4',
                alignment === 'center' && 'justify-center',
                alignment === 'right' && 'justify-end',
              )}
            >
              {buttons.map((button, index) => (
                <CMSLink
                  key={index}
                  {...button.link}
                  className={cn(
                    'inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all',
                    button.link?.appearance === 'outline'
                      ? 'border-2 border-current bg-transparent hover:bg-white/10'
                      : 'bg-white text-gray-900 hover:bg-gray-100',
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export const AnimatedHeroBlock: React.FC<AnimatedHeroBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  // Use static fallback for reduced motion or when animation is disabled
  if (reducedMotion || !isAnimationEnabled) {
    return <AnimatedHeroFallback {...props} />
  }

  return <AnimatedHeroCore {...props} />
}
