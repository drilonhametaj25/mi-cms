'use client'

import React from 'react'
import Link from 'next/link'
import { cn } from '@/utilities/ui'
import type { PricingBlock as PricingBlockProps } from '@/payload-types'
import { FadeIn, StaggerChildren } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const periodLabels = {
  month: '/mo',
  year: '/yr',
  once: '',
  custom: '',
}

export const PricingBlock: React.FC<PricingBlockProps> = (props) => {
  const { title, subtitle, plans, spacing, animationConfig } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!plans || plans.length === 0) return null

  const renderHeader = () => (
    <>
      {(title || subtitle) && (
        <div className="mb-12 text-center">
          {title && (
            <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">{title}</h2>
          )}
          {subtitle && (
            <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </>
  )

  const renderPlans = () => (
    <div
      className={cn(
        'grid gap-8',
        plans.length === 1 && 'max-w-md mx-auto',
        plans.length === 2 && 'md:grid-cols-2 max-w-4xl mx-auto',
        plans.length >= 3 && 'md:grid-cols-2 lg:grid-cols-3',
      )}
    >
      {plans.map((plan, index) => (
        <div
          key={index}
          className={cn(
            'relative flex flex-col rounded-2xl border p-8',
            plan.highlighted
              ? 'border-primary bg-primary/5 shadow-xl scale-105 z-10'
              : 'border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800',
          )}
        >
          {/* Badge */}
          {plan.badge && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="rounded-full bg-primary px-4 py-1 text-sm font-medium text-white">
                {plan.badge}
              </span>
            </div>
          )}

          {/* Plan Header */}
          <div className="mb-6 text-center">
            <h3 className="mb-2 text-xl font-bold">{plan.name}</h3>
            {plan.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400">{plan.description}</p>
            )}
          </div>

          {/* Price */}
          <div className="mb-6 text-center">
            <span className="text-4xl font-bold">
              {plan.currency}
              {plan.price}
            </span>
            <span className="text-gray-500">
              {periodLabels[plan.period as keyof typeof periodLabels]}
            </span>
          </div>

          {/* Features */}
          {plan.features && plan.features.length > 0 && (
            <ul className="mb-8 flex-grow space-y-3">
              {plan.features.map((item, fIndex) => (
                <li key={fIndex} className="flex items-start gap-3">
                  {item.included ? (
                    <svg
                      className="h-5 w-5 shrink-0 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-5 w-5 shrink-0 text-gray-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  )}
                  <span
                    className={cn(
                      'text-sm',
                      item.included ? '' : 'text-gray-400 line-through',
                    )}
                  >
                    {item.feature}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* CTA */}
          {plan.cta?.url && plan.cta?.label && (
            <Link
              href={plan.cta.url}
              className={cn(
                'block w-full rounded-lg py-3 text-center font-medium transition-colors',
                plan.highlighted
                  ? 'bg-primary text-white hover:bg-primary/90'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600',
              )}
            >
              {plan.cta.label}
            </Link>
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
      )}
    >
      <div className="container mx-auto px-4">
        {isAnimationEnabled ? (
          <>
            <FadeIn direction="up">{renderHeader()}</FadeIn>
            <StaggerChildren stagger={0.1}>{renderPlans()}</StaggerChildren>
          </>
        ) : (
          <>
            {renderHeader()}
            {renderPlans()}
          </>
        )}
      </div>
    </section>
  )
}
