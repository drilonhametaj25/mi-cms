'use client'

import React, { useEffect, useRef, useState } from 'react'
import { cn } from '@/utilities/ui'
import type { StatsBlock as StatsBlockProps } from '@/payload-types'
import { FadeIn, StaggerChildren } from '@/components/animations'
import { usePrefersReducedMotion } from '@/lib/animations/hooks'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

interface AnimatedNumberProps {
  value: string
  prefix?: string | null
  suffix?: string | null
  animated: boolean
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value, prefix, suffix, animated }) => {
  const [displayValue, setDisplayValue] = useState(animated ? '0' : value)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!animated || prefersReducedMotion || hasAnimated) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true)

          const numericValue = parseFloat(value.replace(/[^0-9.-]/g, ''))
          if (isNaN(numericValue)) {
            setDisplayValue(value)
            return
          }

          const duration = 2000
          const startTime = Date.now()
          const isDecimal = value.includes('.')
          const decimalPlaces = isDecimal ? (value.split('.')[1]?.length || 0) : 0

          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            const easeOut = 1 - Math.pow(1 - progress, 3)
            const currentValue = numericValue * easeOut

            if (isDecimal) {
              setDisplayValue(currentValue.toFixed(decimalPlaces))
            } else {
              setDisplayValue(Math.floor(currentValue).toString())
            }

            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setDisplayValue(value)
            }
          }

          requestAnimationFrame(animate)
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, animated, prefersReducedMotion, hasAnimated])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}

export const StatsBlock: React.FC<StatsBlockProps> = (props) => {
  const { title, stats, layout = 'row', animated = true, spacing, animationConfig } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!stats || stats.length === 0) return null

  const renderStats = () => (
    <div
      className={cn(
        layout === 'row'
          ? 'flex flex-wrap justify-center gap-8 md:gap-16'
          : 'grid grid-cols-2 gap-8 md:grid-cols-4',
      )}
    >
      {stats.map((stat, index) => (
        <div key={index} className="text-center">
          <div className="mb-2 font-heading text-4xl font-bold text-primary md:text-5xl">
            <AnimatedNumber
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              animated={animated ?? true}
            />
          </div>
          <div className="font-medium text-gray-900 dark:text-white">{stat.label}</div>
          {stat.description && (
            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {stat.description}
            </div>
          )}
        </div>
      ))}
    </div>
  )

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
        'bg-gray-50 dark:bg-gray-900',
      )}
    >
      <div className="container mx-auto px-4">
        {title && (
          <>
            {isAnimationEnabled ? (
              <FadeIn direction="up">
                <h2 className="mb-12 text-center font-heading text-3xl font-bold md:text-4xl">
                  {title}
                </h2>
              </FadeIn>
            ) : (
              <h2 className="mb-12 text-center font-heading text-3xl font-bold md:text-4xl">
                {title}
              </h2>
            )}
          </>
        )}

        {isAnimationEnabled ? (
          <StaggerChildren stagger={0.15}>{renderStats()}</StaggerChildren>
        ) : (
          renderStats()
        )}
      </div>
    </section>
  )
}
