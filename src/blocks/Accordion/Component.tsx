'use client'

import React, { useState, useEffect } from 'react'
import { cn } from '@/utilities/ui'
import type { AccordionBlock as AccordionBlockProps } from '@/payload-types'
import RichText from '@/components/RichText'
import { FadeIn } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

export const AccordionBlock: React.FC<AccordionBlockProps> = (props) => {
  const { title, items, allowMultiple = false, spacing, animationConfig } = props

  const [openItems, setOpenItems] = useState<number[]>([])

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  // Initialize default open items
  useEffect(() => {
    if (items) {
      const defaultOpenIndexes = items
        .map((item, index) => (item.defaultOpen ? index : -1))
        .filter((index) => index !== -1)
      setOpenItems(defaultOpenIndexes)
    }
  }, [items])

  const toggleItem = (index: number) => {
    if (allowMultiple) {
      setOpenItems((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
      )
    } else {
      setOpenItems((prev) => (prev.includes(index) ? [] : [index]))
    }
  }

  if (!items || items.length === 0) return null

  const renderItems = () => (
    <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-700 dark:border-gray-700">
      {items.map((item, index) => {
        const isOpen = openItems.includes(index)

        return (
          <div key={index}>
            <button
              onClick={() => toggleItem(index)}
              className="flex w-full items-center justify-between p-5 text-left hover:bg-gray-50 dark:hover:bg-gray-800"
              aria-expanded={isOpen}
            >
              <span className="font-medium text-gray-900 dark:text-white">{item.title}</span>
              <svg
                className={cn(
                  'h-5 w-5 shrink-0 text-gray-500 transition-transform duration-300',
                  isOpen && 'rotate-180',
                )}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div
              className={cn(
                'overflow-hidden transition-all duration-300',
                isOpen ? 'max-h-[2000px]' : 'max-h-0',
              )}
            >
              <div className="border-t border-gray-200 p-5 dark:border-gray-700">
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <RichText data={item.content} />
                </div>
              </div>
            </div>
          </div>
        )
      })}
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
        {title && (
          <>
            {isAnimationEnabled ? (
              <FadeIn direction="up">
                <h2 className="mb-8 font-heading text-3xl font-bold md:text-4xl">{title}</h2>
              </FadeIn>
            ) : (
              <h2 className="mb-8 font-heading text-3xl font-bold md:text-4xl">{title}</h2>
            )}
          </>
        )}

        {isAnimationEnabled ? (
          <FadeIn direction="up" delay={0.1}>
            {renderItems()}
          </FadeIn>
        ) : (
          renderItems()
        )}
      </div>
    </section>
  )
}
