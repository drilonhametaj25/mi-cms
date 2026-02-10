'use client'

import React, { useRef } from 'react'
import { cn } from '@/utilities/ui'
import type { CounterBlock as CounterBlockProps } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'

const layoutClasses = {
  row: 'flex flex-wrap justify-center gap-8 md:gap-16',
  'grid-2': 'grid grid-cols-2 gap-8',
  'grid-3': 'grid grid-cols-2 gap-8 md:grid-cols-3',
  'grid-4': 'grid grid-cols-2 gap-8 md:grid-cols-4',
}

const easingMap = {
  linear: 'none',
  easeOut: 'power3.out',
  spring: 'elastic.out(1, 0.5)',
}

const CounterCore: React.FC<CounterBlockProps> = (props) => {
  const {
    title,
    subtitle,
    counters,
    layout = 'row',
    easing = 'easeOut',
    countDuration = 2,
    staggerStart = true,
    showDividers = false,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const counterRefs = useRef<(HTMLDivElement | null)[]>([])
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([])

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      const ctx = gsap.context(() => {
        counters?.forEach((counter, index) => {
          const valueEl = valueRefs.current[index]
          const containerEl = counterRefs.current[index]
          if (!valueEl || !containerEl) return

          const targetValue = counter.value ?? 0
          const decimals = counter.decimals ?? 0
          const startDelay = staggerStart ? index * 0.2 : 0

          // Container fade-in
          gsap.fromTo(
            containerEl,
            { y: 30 * intensity, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              delay: startDelay,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
              },
            }
          )

          // Counter animation
          const obj = { value: 0 }
          gsap.to(obj, {
            value: targetValue,
            duration: countDuration ?? 2,
            ease: easingMap[easing as keyof typeof easingMap] || 'power3.out',
            delay: startDelay + 0.3,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
            onUpdate: () => {
              if (decimals > 0) {
                valueEl.textContent = obj.value.toFixed(decimals)
              } else {
                valueEl.textContent = Math.round(obj.value).toLocaleString()
              }
            },
          })
        })
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, easing, countDuration, intensity] }
  )

  if (!counters || counters.length === 0) return null

  return (
    <section
      ref={sectionRef}
      className={cn(
        'bg-gray-50 dark:bg-gray-900',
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

        <div className={layoutClasses[layout as keyof typeof layoutClasses]}>
          {counters.map((counter, index) => (
            <React.Fragment key={index}>
              <div
                ref={(el) => {
                  counterRefs.current[index] = el
                }}
                className="text-center opacity-0"
              >
                <div className="mb-2 font-heading text-4xl font-bold text-primary md:text-5xl lg:text-6xl">
                  {counter.prefix}
                  <span
                    ref={(el) => {
                      valueRefs.current[index] = el
                    }}
                  >
                    0
                  </span>
                  {counter.suffix}
                </div>
                <div className="text-lg font-medium text-gray-900 dark:text-white">
                  {counter.label}
                </div>
                {counter.description && (
                  <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {counter.description}
                  </div>
                )}
              </div>
              {showDividers && layout === 'row' && index < counters.length - 1 && (
                <div className="hidden h-20 w-px bg-gray-200 dark:bg-gray-700 md:block" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CounterCore
