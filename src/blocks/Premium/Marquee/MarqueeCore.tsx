'use client'

import React, { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { MarqueeBlock as MarqueeBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const textSizeClasses = {
  small: 'text-2xl md:text-3xl',
  medium: 'text-3xl md:text-4xl',
  large: 'text-4xl md:text-6xl',
  xlarge: 'text-5xl md:text-8xl',
}

const speedValues = {
  slow: 80,
  medium: 50,
  fast: 25,
}

const MarqueeCore: React.FC<MarqueeBlockProps> = (props) => {
  const {
    contentType = 'text',
    textItems,
    images,
    direction = 'left',
    speed = 'medium',
    pauseOnHover = true,
    gap = 48,
    duplicateCount = 2,
    separator = '•',
    textSize = 'large',
    strokeText = false,
    spacing,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const tweenRef = useRef<gsap.core.Tween | null>(null)

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const isHorizontal = direction === 'left' || direction === 'right'
  const isReverse = direction === 'right' || direction === 'down'

  // Create duplicated content for seamless loop
  const duplicates = Array.from({ length: (duplicateCount ?? 3) + 1 })

  useGSAP(
    () => {
      if (reducedMotion || !trackRef.current) return

      const track = trackRef.current
      const items = track.children
      if (items.length === 0) return

      const firstItem = items[0] as HTMLElement
      const itemSize = isHorizontal ? firstItem.offsetWidth : firstItem.offsetHeight

      // Set up the loop animation
      const distance = itemSize
      const duration = (itemSize / 1000) * speedValues[speed as keyof typeof speedValues]

      tweenRef.current = gsap.to(track, {
        [isHorizontal ? 'x' : 'y']: isReverse ? distance : -distance,
        duration: duration,
        ease: 'none',
        repeat: -1,
        modifiers: {
          [isHorizontal ? 'x' : 'y']: gsap.utils.unitize((x) => {
            const val = parseFloat(x)
            return isReverse
              ? ((val % distance) + distance) % distance
              : val % distance
          }),
        },
      })

      return () => {
        tweenRef.current?.kill()
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion, direction, speed] }
  )

  // Pause/resume on hover
  useEffect(() => {
    if (!pauseOnHover || !tweenRef.current) return

    if (isPaused) {
      gsap.to(tweenRef.current, { timeScale: 0, duration: 0.3 })
    } else {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.3 })
    }
  }, [isPaused, pauseOnHover])

  const renderContent = () => {
    if (contentType === 'images') {
      return images?.map((item, index) => {
        const img = item.image as Media | undefined
        if (!img?.url) return null

        return (
          <div
            key={index}
            className="relative h-16 w-32 shrink-0 grayscale transition-all duration-300 hover:grayscale-0"
          >
            <Image
              src={img.url}
              alt={item.alt || img.alt || ''}
              fill
              className="object-contain"
            />
          </div>
        )
      })
    }

    return textItems?.map((item, index) => (
      <React.Fragment key={index}>
        <span
          className={cn(
            'whitespace-nowrap font-heading font-bold transition-colors duration-300',
            textSizeClasses[textSize as keyof typeof textSizeClasses],
            item.highlight ? 'text-primary' : 'text-gray-900 dark:text-white',
            strokeText && !item.highlight && 'text-transparent [-webkit-text-stroke:2px_currentColor]',
          )}
        >
          {item.text}
        </span>
        {separator && (
          <span
            className={cn(
              'text-gray-400',
              textSizeClasses[textSize as keyof typeof textSizeClasses],
            )}
          >
            {separator}
          </span>
        )}
      </React.Fragment>
    ))
  }

  return (
    <section
      ref={sectionRef}
      className={cn(
        'overflow-hidden',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <div
        ref={trackRef}
        className={cn(
          'flex items-center',
          isHorizontal ? 'flex-row' : 'flex-col',
        )}
        style={{ gap: gap ?? 48 }}
      >
        {duplicates.map((_, dupIndex) => (
          <div
            key={dupIndex}
            className={cn(
              'flex shrink-0 items-center',
              isHorizontal ? 'flex-row' : 'flex-col',
            )}
            style={{ gap: gap ?? 48 }}
          >
            {renderContent()}
          </div>
        ))}
      </div>
    </section>
  )
}

export default MarqueeCore
