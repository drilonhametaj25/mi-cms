'use client'

import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { HeroBlock as HeroBlockProps, Media } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { FadeIn } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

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

export const HeroBlock: React.FC<HeroBlockProps> = (props) => {
  const {
    title,
    subtitle,
    alignment = 'center',
    height = 'auto',
    buttons,
    backgroundType = 'color',
    backgroundColor,
    backgroundImage,
    backgroundVideo,
    overlay = true,
    overlayOpacity = 50,
    textColor = 'light',
    spacing,
    animationConfig,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  const bgImage = backgroundImage as Media | undefined

  return (
    <section
      className={cn(
        'relative flex flex-col justify-center overflow-hidden',
        heightClasses[height as keyof typeof heightClasses] ?? heightClasses.auto,
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
        textColor === 'light' ? 'text-white' : 'text-gray-900',
        backgroundType === 'color' && backgroundColor ? backgroundColor : '',
        backgroundType === 'color' && !backgroundColor ? 'bg-slate-900' : '',
      )}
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
          {isAnimationEnabled ? (
            <FadeIn direction="up" duration={animationConfig?.duration ?? 0.8}>
              <h1 className="font-heading text-4xl font-bold leading-tight md:text-5xl lg:text-6xl xl:text-7xl">
                {title}
              </h1>
            </FadeIn>
          ) : (
            <h1 className="font-heading text-4xl font-bold leading-tight md:text-5xl lg:text-6xl xl:text-7xl">
              {title}
            </h1>
          )}

          {subtitle && (
            <>
              {isAnimationEnabled ? (
                <FadeIn
                  direction="up"
                  duration={animationConfig?.duration ?? 0.8}
                  delay={(animationConfig?.delay ?? 0) + 0.1}
                >
                  <p className="text-lg opacity-90 md:text-xl lg:text-2xl">{subtitle}</p>
                </FadeIn>
              ) : (
                <p className="text-lg opacity-90 md:text-xl lg:text-2xl">{subtitle}</p>
              )}
            </>
          )}

          {buttons && buttons.length > 0 && (
            <>
              {isAnimationEnabled ? (
                <FadeIn
                  direction="up"
                  duration={animationConfig?.duration ?? 0.8}
                  delay={(animationConfig?.delay ?? 0) + 0.2}
                >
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
                </FadeIn>
              ) : (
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
            </>
          )}
        </div>
      </div>
    </section>
  )
}
