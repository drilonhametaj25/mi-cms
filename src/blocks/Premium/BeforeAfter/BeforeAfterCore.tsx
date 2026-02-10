'use client'

import React, { useRef, useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { BeforeAfterBlock as BeforeAfterBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '3:2': 'aspect-[3/2]',
}

const maxWidthClasses = {
  full: 'w-full',
  large: 'max-w-[1000px]',
  medium: 'max-w-[700px]',
}

const BeforeAfterCore: React.FC<BeforeAfterBlockProps> = (props) => {
  const {
    title,
    description,
    beforeImage,
    afterImage,
    beforeLabel = 'Before',
    afterLabel = 'After',
    orientation = 'horizontal',
    initialPosition = 50,
    sliderStyle = 'handle',
    sliderColor = '#ffffff',
    aspectRatio = '16:9',
    maxWidth = 'large',
    showLabels = true,
    autoAnimate = false,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)
  const beforeRef = useRef<HTMLDivElement>(null)

  const [position, setPosition] = useState(initialPosition)
  const [isDragging, setIsDragging] = useState(false)

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const beforeImg = beforeImage as Media | undefined
  const afterImg = afterImage as Media | undefined

  const isHorizontal = orientation === 'horizontal'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )

  const updatePosition = useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      let newPosition: number

      if (isHorizontal) {
        newPosition = ((clientX - rect.left) / rect.width) * 100
      } else {
        newPosition = ((clientY - rect.top) / rect.height) * 100
      }

      setPosition(Math.max(0, Math.min(100, newPosition)))
    },
    [isHorizontal]
  )

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return
      updatePosition(e.clientX, e.clientY)
    },
    [isDragging, updatePosition]
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true)
  }, [])

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging) return
      const touch = e.touches[0]
      updatePosition(touch.clientX, touch.clientY)
    },
    [isDragging, updatePosition]
  )

  const handleContainerClick = useCallback(
    (e: React.MouseEvent) => {
      updatePosition(e.clientX, e.clientY)
    },
    [updatePosition]
  )

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      const ctx = gsap.context(() => {
        // Entrance animation
        gsap.fromTo(
          containerRef.current,
          { y: 40 * intensity, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
          }
        )

        // Auto animate slider
        if (autoAnimate) {
          gsap.fromTo(
            { value: initialPosition },
            { value: initialPosition },
            {
              value: 70,
              duration: 1.5,
              delay: 0.5,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 60%',
              },
              onUpdate: function () {
                setPosition(this.targets()[0].value)
              },
              onComplete: function () {
                gsap.to(this.targets()[0], {
                  value: 30,
                  duration: 1.5,
                  ease: 'power2.inOut',
                  yoyo: true,
                  repeat: 1,
                  onUpdate: function () {
                    setPosition(this.targets()[0].value)
                  },
                  onComplete: () => {
                    setPosition(initialPosition)
                  },
                })
              },
            }
          )
        }
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, autoAnimate, initialPosition, intensity] }
  )

  if (!beforeImg?.url || !afterImg?.url) return null

  const renderSliderHandle = () => {
    const baseStyles = {
      backgroundColor: sliderColor ?? '#ffffff',
    }

    switch (sliderStyle) {
      case 'line':
        return null
      case 'handle':
        return (
          <div
            className={cn(
              'absolute flex items-center justify-center',
              isHorizontal
                ? 'left-1/2 top-1/2 h-12 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full'
                : 'left-1/2 top-1/2 h-6 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full',
            )}
            style={baseStyles}
          >
            <div className={cn('flex gap-0.5', !isHorizontal && 'rotate-90')}>
              <div className="h-4 w-0.5 rounded-full bg-gray-400" />
              <div className="h-4 w-0.5 rounded-full bg-gray-400" />
            </div>
          </div>
        )
      case 'circle':
        return (
          <div
            className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg"
            style={baseStyles}
          >
            <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
            </svg>
          </div>
        )
      case 'arrows':
        return (
          <div
            className={cn(
              'absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 rounded-full px-3 py-2 shadow-lg',
              isHorizontal ? 'flex-row' : 'flex-col',
            )}
            style={baseStyles}
          >
            <svg className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <svg className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <section
      ref={sectionRef}
      className={cn(
        'container mx-auto px-4',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <div className={cn('mx-auto', maxWidthClasses[maxWidth as keyof typeof maxWidthClasses])}>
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

        <div
          ref={containerRef}
          className={cn(
            'relative cursor-ew-resize select-none overflow-hidden rounded-xl opacity-0',
            aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
            !isHorizontal && 'cursor-ns-resize',
          )}
          onClick={handleContainerClick}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
        >
          {/* After image (background) */}
          <div className="absolute inset-0">
            <Image
              src={afterImg.url}
              alt={afterImg.alt || afterLabel || ''}
              fill
              className="object-cover"
              draggable={false}
            />
          </div>

          {/* Before image (clipped) */}
          <div
            ref={beforeRef}
            className="absolute inset-0"
            style={{
              clipPath: isHorizontal
                ? `inset(0 ${100 - (position ?? 50)}% 0 0)`
                : `inset(0 0 ${100 - (position ?? 50)}% 0)`,
            }}
          >
            <Image
              src={beforeImg.url}
              alt={beforeImg.alt || beforeLabel || ''}
              fill
              className="object-cover"
              draggable={false}
            />
          </div>

          {/* Slider line */}
          <div
            ref={sliderRef}
            className={cn(
              'absolute z-10',
              isHorizontal ? 'top-0 h-full w-0.5' : 'left-0 h-0.5 w-full',
              isDragging && 'scale-110',
            )}
            style={{
              backgroundColor: sliderColor ?? '#ffffff',
              [isHorizontal ? 'left' : 'top']: `${position ?? 50}%`,
              transform: isHorizontal ? 'translateX(-50%)' : 'translateY(-50%)',
              transition: isDragging ? 'none' : 'transform 0.1s',
            }}
            onMouseDown={handleMouseDown}
          >
            {renderSliderHandle()}
          </div>

          {/* Labels */}
          {showLabels && (
            <>
              <span
                className={cn(
                  'absolute z-20 rounded bg-black/70 px-3 py-1 text-sm font-medium text-white transition-opacity',
                  isHorizontal ? 'bottom-4 left-4' : 'left-4 top-4',
                  (position ?? 50) < 15 && 'opacity-0',
                )}
              >
                {beforeLabel}
              </span>
              <span
                className={cn(
                  'absolute z-20 rounded bg-black/70 px-3 py-1 text-sm font-medium text-white transition-opacity',
                  isHorizontal ? 'bottom-4 right-4' : 'bottom-4 right-4',
                  (position ?? 50) > 85 && 'opacity-0',
                )}
              >
                {afterLabel}
              </span>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default BeforeAfterCore
