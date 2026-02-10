'use client'

import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { TimelineBlock as TimelineBlockProps, Media } from '@/payload-types'
import { FadeIn } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import RichText from '@/components/RichText'

export const TimelineBlock: React.FC<TimelineBlockProps> = (props) => {
  const {
    title,
    subtitle,
    events,
    orientation = 'vertical',
    alternating = true,
    spacing,
    animationConfig,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!events || events.length === 0) return null

  const renderVerticalTimeline = () => (
    <div className="relative">
      {/* Timeline Line */}
      <div
        className={cn(
          'absolute h-full w-0.5 bg-gray-200 dark:bg-gray-700',
          alternating ? 'left-1/2 -translate-x-1/2' : 'left-4 md:left-8',
        )}
      />

      {events.map((event, index) => {
        const eventImage = event.image as Media | undefined
        const isLeft = alternating && index % 2 === 0

        return (
          <div
            key={index}
            className={cn(
              'relative mb-8 flex items-start last:mb-0',
              alternating ? 'justify-center' : 'pl-12 md:pl-20',
            )}
          >
            {/* Dot */}
            <div
              className={cn(
                'absolute z-10 flex h-4 w-4 items-center justify-center rounded-full bg-primary',
                alternating ? 'left-1/2 -translate-x-1/2' : 'left-2 md:left-6',
              )}
            >
              <div className="h-2 w-2 rounded-full bg-white" />
            </div>

            {/* Content */}
            <div
              className={cn(
                'w-full',
                alternating && 'md:w-[45%]',
                alternating && isLeft && 'md:mr-auto md:pr-8 md:text-right',
                alternating && !isLeft && 'md:ml-auto md:pl-8',
              )}
            >
              <span className="mb-1 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {event.date}
              </span>
              <h3 className="mt-2 text-xl font-bold">{event.title}</h3>
              {event.description && (
                <div className="mt-2 text-gray-600 dark:text-gray-400">
                  <RichText data={event.description} />
                </div>
              )}
              {eventImage?.url && (
                <div className="mt-4 overflow-hidden rounded-lg">
                  <Image
                    src={eventImage.url}
                    alt={event.title || 'Timeline event'}
                    width={eventImage.width || 400}
                    height={eventImage.height || 300}
                    className="h-auto w-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )

  const renderHorizontalTimeline = () => (
    <div className="relative overflow-x-auto pb-4">
      <div className="flex min-w-max gap-8">
        {/* Timeline Line */}
        <div className="absolute left-0 right-0 top-6 h-0.5 bg-gray-200 dark:bg-gray-700" />

        {events.map((event, index) => {
          const eventImage = event.image as Media | undefined

          return (
            <div key={index} className="relative min-w-[250px] max-w-[300px] pt-10">
              {/* Dot */}
              <div className="absolute left-4 top-4 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                <div className="h-2 w-2 rounded-full bg-white" />
              </div>

              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <span className="mb-1 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {event.date}
                </span>
                <h3 className="mt-2 text-lg font-bold">{event.title}</h3>
                {event.description && (
                  <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    <RichText data={event.description} />
                  </div>
                )}
                {eventImage?.url && (
                  <div className="mt-3 overflow-hidden rounded">
                    <Image
                      src={eventImage.url}
                      alt={event.title || 'Timeline event'}
                      width={eventImage.width || 250}
                      height={eventImage.height || 150}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  const content = (
    <div className="container mx-auto px-4">
      {(title || subtitle) && (
        <div className="mb-12 text-center">
          {title && <h2 className="font-heading text-3xl font-bold md:text-4xl">{title}</h2>}
          {subtitle && (
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{subtitle}</p>
          )}
        </div>
      )}
      {orientation === 'horizontal' ? renderHorizontalTimeline() : renderVerticalTimeline()}
    </div>
  )

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {isAnimationEnabled ? <FadeIn direction="up">{content}</FadeIn> : content}
    </section>
  )
}
