'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import { cn } from '@/utilities/ui'
import type { CounterBlock as CounterBlockProps } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const CounterCore = dynamic(() => import('./CounterCore'), {
  ssr: false,
})

const layoutClasses = {
  row: 'flex flex-wrap justify-center gap-8 md:gap-16',
  'grid-2': 'grid grid-cols-2 gap-8',
  'grid-3': 'grid grid-cols-2 gap-8 md:grid-cols-3',
  'grid-4': 'grid grid-cols-2 gap-8 md:grid-cols-4',
}

// Static fallback
const CounterFallback: React.FC<CounterBlockProps> = (props) => {
  const { title, subtitle, counters, layout = 'row', showDividers = false, spacing } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  if (!counters || counters.length === 0) return null

  return (
    <section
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
              <div className="text-center">
                <div className="mb-2 font-heading text-4xl font-bold text-primary md:text-5xl lg:text-6xl">
                  {counter.prefix}
                  {counter.value?.toLocaleString()}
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

export const CounterBlock: React.FC<CounterBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <CounterFallback {...props} />
  }

  return <CounterCore {...props} />
}
