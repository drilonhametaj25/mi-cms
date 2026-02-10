'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { GalleryBlock as GalleryBlockProps, Media } from '@/payload-types'
import { FadeIn, StaggerChildren } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const columnClasses = {
  '2': 'grid-cols-1 sm:grid-cols-2',
  '3': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  '4': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  '5': 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
  '6': 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
}

const gapClasses = {
  small: 'gap-2',
  medium: 'gap-4',
  large: 'gap-8',
}

const aspectRatioClasses = {
  auto: '',
  square: 'aspect-square',
  landscape: 'aspect-video',
  portrait: 'aspect-[3/4]',
}

export const GalleryBlock: React.FC<GalleryBlockProps> = (props) => {
  const {
    title,
    images,
    layout = 'grid',
    columns = '3',
    gap = 'medium',
    lightbox = true,
    aspectRatio = 'auto',
    spacing,
    animationConfig,
  } = props

  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  const openLightbox = (index: number) => {
    if (lightbox) {
      setLightboxIndex(index)
      setLightboxOpen(true)
    }
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % (images?.length || 1))
  }

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + (images?.length || 1)) % (images?.length || 1))
  }

  if (!images || images.length === 0) return null

  const renderImages = () => (
    <>
      {images.map((item, index) => {
        const image = item.image as Media | undefined
        if (!image?.url) return null

        return (
          <div
            key={index}
            className={cn(
              'group relative overflow-hidden rounded-lg',
              aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
              lightbox && 'cursor-pointer',
            )}
            onClick={() => openLightbox(index)}
          >
            <Image
              src={image.url}
              alt={image.alt || item.caption || ''}
              fill={aspectRatio !== 'auto'}
              width={aspectRatio === 'auto' ? image.width || 800 : undefined}
              height={aspectRatio === 'auto' ? image.height || 600 : undefined}
              className={cn(
                'object-cover transition-transform duration-500',
                lightbox && 'group-hover:scale-105',
                aspectRatio === 'auto' && 'relative h-auto w-full',
              )}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {item.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-sm text-white">{item.caption}</p>
              </div>
            )}
          </div>
        )
      })}
    </>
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
                <h2 className="mb-8 text-center font-heading text-3xl font-bold md:text-4xl">
                  {title}
                </h2>
              </FadeIn>
            ) : (
              <h2 className="mb-8 text-center font-heading text-3xl font-bold md:text-4xl">
                {title}
              </h2>
            )}
          </>
        )}

        {layout === 'slider' ? (
          <div className="overflow-x-auto pb-4">
            <div className={cn('flex', gapClasses[gap as keyof typeof gapClasses])}>
              {images.map((item, index) => {
                const image = item.image as Media | undefined
                if (!image?.url) return null

                return (
                  <div
                    key={index}
                    className={cn(
                      'group relative shrink-0 cursor-pointer overflow-hidden rounded-lg',
                      'w-[300px] md:w-[400px]',
                      aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses] ||
                        'aspect-[4/3]',
                    )}
                    onClick={() => openLightbox(index)}
                  >
                    <Image
                      src={image.url}
                      alt={image.alt || item.caption || ''}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="400px"
                    />
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div
            className={cn(
              'grid',
              columnClasses[columns as keyof typeof columnClasses],
              gapClasses[gap as keyof typeof gapClasses],
              layout === 'masonry' && 'items-start',
            )}
          >
            {isAnimationEnabled ? (
              <StaggerChildren stagger={0.1}>{renderImages()}</StaggerChildren>
            ) : (
              renderImages()
            )}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={closeLightbox}
        >
          <button
            className="absolute right-4 top-4 text-white hover:text-gray-300"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300"
            onClick={(e) => {
              e.stopPropagation()
              prevImage()
            }}
            aria-label="Previous image"
          >
            <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300"
            onClick={(e) => {
              e.stopPropagation()
              nextImage()
            }}
            aria-label="Next image"
          >
            <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="relative max-h-[90vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const currentImage = images[lightboxIndex]?.image as Media | undefined
              if (!currentImage?.url) return null

              return (
                <Image
                  src={currentImage.url}
                  alt={currentImage.alt || ''}
                  width={currentImage.width || 1200}
                  height={currentImage.height || 800}
                  className="max-h-[90vh] w-auto object-contain"
                />
              )
            })()}
          </div>
        </div>
      )}
    </section>
  )
}
