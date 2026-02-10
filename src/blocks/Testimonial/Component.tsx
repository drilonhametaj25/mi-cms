'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { TestimonialBlock as TestimonialBlockProps, Media } from '@/payload-types'
import { FadeIn, StaggerChildren } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const columnClasses = {
  '1': 'grid-cols-1',
  '2': 'grid-cols-1 md:grid-cols-2',
  '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={cn('h-5 w-5', star <= rating ? 'text-yellow-400' : 'text-gray-300')}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

interface QuoteCardProps {
  text: string
  author: string
  role?: string | null
  avatar?: Media | null
  rating?: number | null
  showRating?: boolean
}

const QuoteCard: React.FC<QuoteCardProps> = ({
  text,
  author,
  role,
  avatar,
  rating,
  showRating,
}) => {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
      <div className="mb-4">
        <svg
          className="h-8 w-8 text-gray-300 dark:text-gray-600"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>

      <p className="mb-6 flex-grow text-gray-700 dark:text-gray-300">{text}</p>

      {showRating && rating && (
        <div className="mb-4">
          <StarRating rating={rating} />
        </div>
      )}

      <div className="flex items-center gap-4">
        {avatar?.url && (
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
            <Image
              src={avatar.url}
              alt={author}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
        )}
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">{author}</p>
          {role && <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>}
        </div>
      </div>
    </div>
  )
}

export const TestimonialBlock: React.FC<TestimonialBlockProps> = (props) => {
  const {
    title,
    subtitle,
    quotes,
    layout = 'grid',
    columns = '3',
    showRating = true,
    spacing,
    animationConfig,
  } = props

  const [activeIndex, setActiveIndex] = useState(0)

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!quotes || quotes.length === 0) return null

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

  const renderGrid = () => (
    <div className={cn('grid gap-6', columnClasses[columns as keyof typeof columnClasses])}>
      {quotes.map((quote, index) => (
        <QuoteCard
          key={index}
          text={quote.text}
          author={quote.author}
          role={quote.role}
          avatar={quote.avatar as Media | undefined}
          rating={quote.rating}
          showRating={showRating ?? true}
        />
      ))}
    </div>
  )

  const renderCarousel = () => (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {quotes.map((quote, index) => (
            <div key={index} className="w-full shrink-0 px-4">
              <div className="mx-auto max-w-2xl">
                <QuoteCard
                  text={quote.text}
                  author={quote.author}
                  role={quote.role}
                  avatar={quote.avatar as Media | undefined}
                  rating={quote.rating}
                  showRating={showRating ?? true}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {quotes.length > 1 && (
        <>
          <div className="mt-6 flex justify-center gap-2">
            {quotes.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'h-2 w-2 rounded-full transition-all',
                  activeIndex === index ? 'w-8 bg-gray-900 dark:bg-white' : 'bg-gray-300',
                )}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setActiveIndex((prev) => (prev - 1 + quotes.length) % quotes.length)}
            className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg hover:bg-gray-100 dark:bg-gray-800"
            aria-label="Previous testimonial"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => setActiveIndex((prev) => (prev + 1) % quotes.length)}
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg hover:bg-gray-100 dark:bg-gray-800"
            aria-label="Next testimonial"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </div>
  )

  const renderSingle = () => {
    const quote = quotes[0]
    if (!quote) return null

    return (
      <div className="mx-auto max-w-4xl text-center">
        <svg
          className="mx-auto mb-6 h-12 w-12 text-gray-300"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>

        <p className="mb-8 text-2xl font-medium text-gray-800 dark:text-gray-200 md:text-3xl">
          &ldquo;{quote.text}&rdquo;
        </p>

        {showRating && quote.rating && (
          <div className="mb-4 flex justify-center">
            <StarRating rating={quote.rating} />
          </div>
        )}

        <div className="flex items-center justify-center gap-4">
          {(quote.avatar as Media)?.url && (
            <div className="relative h-16 w-16 overflow-hidden rounded-full">
              <Image
                src={(quote.avatar as Media).url!}
                alt={quote.author}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
          )}
          <div className="text-left">
            <p className="font-semibold text-gray-900 dark:text-white">{quote.author}</p>
            {quote.role && (
              <p className="text-gray-500 dark:text-gray-400">{quote.role}</p>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
        'bg-gray-50 dark:bg-gray-900',
      )}
    >
      <div className="container mx-auto px-4">
        {isAnimationEnabled ? (
          <>
            <FadeIn direction="up">{renderHeader()}</FadeIn>
            {layout === 'grid' && <StaggerChildren stagger={0.1}>{renderGrid()}</StaggerChildren>}
            {layout === 'carousel' && <FadeIn direction="up">{renderCarousel()}</FadeIn>}
            {layout === 'single' && <FadeIn direction="up">{renderSingle()}</FadeIn>}
          </>
        ) : (
          <>
            {renderHeader()}
            {layout === 'grid' && renderGrid()}
            {layout === 'carousel' && renderCarousel()}
            {layout === 'single' && renderSingle()}
          </>
        )}
      </div>
    </section>
  )
}
