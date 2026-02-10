'use client'

import React, { useState } from 'react'
import { cn } from '@/utilities/ui'
import type { FAQBlock as FAQBlockProps } from '@/payload-types'
import RichText from '@/components/RichText'
import { FadeIn, StaggerChildren } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

interface FAQItemProps {
  question: string
  answer: FAQBlockProps['items'][0]['answer']
  isOpen: boolean
  onToggle: () => void
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-gray-900 dark:text-white">{question}</span>
        <svg
          className={cn(
            'h-5 w-5 shrink-0 text-gray-500 transition-transform duration-300',
            isOpen && 'rotate-180',
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={cn(
          'overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-[1000px] pb-5' : 'max-h-0',
        )}
      >
        <div className="text-gray-600 dark:text-gray-400">
          <RichText data={answer} />
        </div>
      </div>
    </div>
  )
}

export const FAQBlock: React.FC<FAQBlockProps> = (props) => {
  const {
    title,
    subtitle,
    items,
    allowMultiple = false,
    generateSchema = true,
    spacing,
    animationConfig,
  } = props

  const [openItems, setOpenItems] = useState<number[]>([])

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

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

  // Generate JSON-LD schema for FAQPage
  const faqSchema = generateSchema
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            // Extract plain text from rich text for schema
            text:
              typeof item.answer === 'object' && 'root' in item.answer
                ? JSON.stringify(item.answer)
                : String(item.answer),
          },
        })),
      }
    : null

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

  const renderFAQItems = () => (
    <div className="mx-auto max-w-3xl divide-y divide-gray-200 dark:divide-gray-700">
      {items.map((item, index) => (
        <FAQItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={openItems.includes(index)}
          onToggle={() => toggleItem(index)}
        />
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
      {/* JSON-LD Schema */}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="container mx-auto px-4">
        {isAnimationEnabled ? (
          <>
            <FadeIn direction="up">{renderHeader()}</FadeIn>
            <StaggerChildren stagger={0.05}>{renderFAQItems()}</StaggerChildren>
          </>
        ) : (
          <>
            {renderHeader()}
            {renderFAQItems()}
          </>
        )}
      </div>
    </section>
  )
}
