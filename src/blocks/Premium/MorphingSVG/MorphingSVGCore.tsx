'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import { cn } from '@/utilities/ui'
import type { MorphingSVGBlock as MorphingSVGBlockProps } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'

const sizeClasses = {
  small: 'w-[200px] h-[200px]',
  medium: 'w-[300px] h-[300px]',
  large: 'w-[400px] h-[400px]',
  xlarge: 'w-[500px] h-[500px]',
  full: 'w-full max-w-[600px] aspect-square',
}

// Preset shape paths
const presetPaths: Record<string, Array<{ path: string; color: string; label: string }>> = {
  geometric: [
    { path: 'M100,10 A90,90 0 1,1 99.9,10 Z', color: '#3b82f6', label: 'Circle' },
    { path: 'M20,20 L180,20 L180,180 L20,180 Z', color: '#ef4444', label: 'Square' },
    { path: 'M100,10 L180,180 L20,180 Z', color: '#22c55e', label: 'Triangle' },
  ],
  blob: [
    { path: 'M100,20 Q150,20 160,60 Q170,100 150,140 Q130,180 100,180 Q70,180 50,140 Q30,100 40,60 Q50,20 100,20 Z', color: '#8b5cf6', label: 'Blob 1' },
    { path: 'M100,30 Q170,40 170,100 Q170,160 100,170 Q30,160 30,100 Q30,40 100,30 Z', color: '#ec4899', label: 'Blob 2' },
    { path: 'M100,20 Q140,30 160,70 Q180,110 150,150 Q120,190 80,160 Q40,130 30,90 Q20,50 60,30 Q100,10 100,20 Z', color: '#06b6d4', label: 'Blob 3' },
  ],
  icons: [
    { path: 'M100,20 L120,70 L180,70 L130,100 L150,160 L100,120 L50,160 L70,100 L20,70 L80,70 Z', color: '#f59e0b', label: 'Star' },
    { path: 'M100,30 C60,30 30,60 30,100 C30,150 70,180 100,200 C130,180 170,150 170,100 C170,60 140,30 100,30 Z', color: '#ef4444', label: 'Heart' },
    { path: 'M100,20 L150,100 L100,180 L50,100 Z', color: '#3b82f6', label: 'Diamond' },
  ],
  waves: [
    { path: 'M0,100 Q25,50 50,100 T100,100 T150,100 T200,100 L200,200 L0,200 Z', color: '#06b6d4', label: 'Wave 1' },
    { path: 'M0,120 Q25,80 50,120 T100,120 T150,120 T200,120 L200,200 L0,200 Z', color: '#0ea5e9', label: 'Wave 2' },
    { path: 'M0,80 Q25,120 50,80 T100,80 T150,80 T200,80 L200,200 L0,200 Z', color: '#14b8a6', label: 'Wave 3' },
  ],
}

const MorphingSVGCore: React.FC<MorphingSVGBlockProps> = (props) => {
  const {
    title,
    description,
    shapes,
    presetShapes = 'custom',
    morphTrigger = 'scroll',
    morphDuration = 1,
    intervalDelay = 3,
    viewBox = '0 0 200 200',
    svgSize = 'large',
    strokeOnly = false,
    strokeWidth = 2,
    backgroundColor,
    showLabels = false,
    showProgress = false,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentColor, setCurrentColor] = useState('#3b82f6')
  const [currentLabel, setCurrentLabel] = useState('')

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )

  // Get shapes array
  const getShapesArray = useCallback(() => {
    if (presetShapes !== 'custom' && presetShapes && presetPaths[presetShapes]) {
      return presetPaths[presetShapes]
    }

    if (shapes && shapes.length > 0) {
      return shapes.map((s) => ({
        path: s.svgPath || '',
        color: s.color || '#3b82f6',
        label: s.label || '',
      }))
    }

    return presetPaths.geometric
  }, [presetShapes, shapes])

  const shapesArray = getShapesArray()
  const shapeCount = shapesArray.length

  const morphToShape = useCallback(
    (index: number) => {
      if (!pathRef.current) return

      const shape = shapesArray[index]

      gsap.to(pathRef.current, {
        attr: { d: shape.path },
        fill: strokeOnly ? 'none' : shape.color,
        stroke: strokeOnly ? shape.color : 'none',
        duration: (morphDuration ?? 0.6) * intensity,
        ease: 'power2.inOut',
        onComplete: () => {
          setCurrentColor(shape.color)
          setCurrentLabel(shape.label)
        },
      })

      setCurrentIndex(index)
    },
    [shapesArray, morphDuration, intensity, strokeOnly]
  )

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !pathRef.current) return

      const ctx = gsap.context(() => {
        // Initialize with first shape
        const firstShape = shapesArray[0]
        gsap.set(pathRef.current, {
          attr: { d: firstShape.path },
          fill: strokeOnly ? 'none' : firstShape.color,
          stroke: strokeOnly ? firstShape.color : 'none',
        })
        setCurrentColor(firstShape.color)
        setCurrentLabel(firstShape.label)

        if (morphTrigger === 'scroll') {
          // Scroll-scrubbed morphing
          const totalMorphs = shapeCount - 1

          shapesArray.forEach((shape: { path: string; color: string; label: string }, index: number) => {
            if (index === 0) return

            gsap.to(pathRef.current, {
              attr: { d: shape.path },
              fill: strokeOnly ? 'none' : shape.color,
              stroke: strokeOnly ? shape.color : 'none',
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: `top+=${(index - 1) * (100 / totalMorphs)}% center`,
                end: `top+=${index * (100 / totalMorphs)}% center`,
                scrub: 0.5,
                onEnter: () => {
                  setCurrentIndex(index)
                  setCurrentColor(shape.color)
                  setCurrentLabel(shape.label)
                },
                onEnterBack: () => {
                  const prevShape = shapesArray[index - 1]
                  setCurrentIndex(index - 1)
                  setCurrentColor(prevShape.color)
                  setCurrentLabel(prevShape.label)
                },
              },
            })
          })
        }

        // Entrance animation
        gsap.fromTo(
          pathRef.current,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
          }
        )
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, morphTrigger, shapeCount, strokeOnly, intensity] }
  )

  // Interval-based morphing
  useEffect(() => {
    if (morphTrigger !== 'interval' || reducedMotion) return

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % shapeCount
      morphToShape(nextIndex)
    }, (intervalDelay ?? 3) * 1000)

    return () => clearInterval(interval)
  }, [morphTrigger, currentIndex, shapeCount, intervalDelay, morphToShape, reducedMotion])

  // Progress for interval
  useEffect(() => {
    if (!showProgress || morphTrigger !== 'interval' || !progressRef.current) return

    gsap.fromTo(
      progressRef.current,
      { width: '0%' },
      { width: '100%', duration: intervalDelay ?? 3, ease: 'none' }
    )
  }, [currentIndex, showProgress, morphTrigger, intervalDelay])

  // Hover morphing
  const handleMouseEnter = () => {
    if (morphTrigger === 'hover') {
      const nextIndex = (currentIndex + 1) % shapeCount
      morphToShape(nextIndex)
    }
  }

  // Click morphing
  const handleClick = () => {
    if (morphTrigger === 'click') {
      const nextIndex = (currentIndex + 1) % shapeCount
      morphToShape(nextIndex)
    }
  }

  return (
    <section
      ref={sectionRef}
      className={cn(
        'flex flex-col items-center justify-center',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
        morphTrigger === 'scroll' && 'min-h-[200vh]',
      )}
      style={{ backgroundColor: backgroundColor ?? undefined }}
    >
      <div className={cn('sticky top-1/2 flex flex-col items-center', morphTrigger === 'scroll' && '-translate-y-1/2')}>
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
          className={cn(
            'mx-auto cursor-pointer',
            sizeClasses[svgSize as keyof typeof sizeClasses],
          )}
          onMouseEnter={handleMouseEnter}
          onClick={handleClick}
        >
          <svg viewBox={viewBox ?? '0 0 200 200'} className="h-full w-full">
            <path
              ref={pathRef}
              strokeWidth={strokeOnly ? (strokeWidth ?? 2) : 0}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {showLabels && currentLabel && (
          <p className="mt-4 text-center text-lg font-medium text-gray-700 dark:text-gray-300">
            {currentLabel}
          </p>
        )}

        {/* Shape indicators */}
        {morphTrigger === 'interval' && (
          <div className="mt-6 flex gap-2">
            {shapesArray.map((shape: { path: string; color: string; label: string }, index: number) => (
              <button
                key={index}
                onClick={() => morphToShape(index)}
                className={cn(
                  'h-3 w-3 rounded-full transition-all duration-300',
                  currentIndex === index ? 'scale-125' : 'opacity-50',
                )}
                style={{ backgroundColor: shape.color }}
                aria-label={`Shape ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Progress bar */}
        {showProgress && morphTrigger === 'interval' && (
          <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              ref={progressRef}
              className="h-full rounded-full transition-none"
              style={{ backgroundColor: currentColor }}
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default MorphingSVGCore
