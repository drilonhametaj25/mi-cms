'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Post, Media, Category } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

type Props = {
  posts: Post[]
  heading?: string | null
  autoplay?: boolean | null
  autoplaySpeed?: number | null
  showDots?: boolean | null
  showArrows?: boolean | null
  spacing?: {
    paddingTop?: string | null
    paddingBottom?: string | null
  } | null
  className?: string
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const PostCarouselClient: React.FC<Props> = ({
  posts,
  heading,
  autoplay = false,
  autoplaySpeed = 5000,
  showDots = true,
  showArrows = true,
  spacing,
  className,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(3)

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  // Calculate items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1)
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2)
      } else {
        setItemsPerView(3)
      }
    }

    updateItemsPerView()
    window.addEventListener('resize', updateItemsPerView)
    return () => window.removeEventListener('resize', updateItemsPerView)
  }, [])

  const maxIndex = Math.max(0, posts.length - itemsPerView)

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }, [maxIndex])

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  // Autoplay
  useEffect(() => {
    if (!autoplay || posts.length <= itemsPerView) return

    const interval = setInterval(goToNext, autoplaySpeed ?? 5000)
    return () => clearInterval(interval)
  }, [autoplay, autoplaySpeed, goToNext, posts.length, itemsPerView])

  if (posts.length === 0) {
    return null
  }

  const totalDots = Math.ceil(posts.length / itemsPerView)

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop],
        paddingBottomClasses[paddingBottom],
        className
      )}
    >
      <div className="container">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          {heading && (
            <h2 className="text-3xl font-bold">{heading}</h2>
          )}

          {showArrows && posts.length > itemsPerView && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={goToPrev}
                aria-label="Previous posts"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={goToNext}
                aria-label="Next posts"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {posts.map((post) => {
              const heroImage = post.heroImage as Media | undefined
              const categories = post.categories as Category[] | undefined

              return (
                <div
                  key={post.id}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <article className="group h-full">
                    <Link href={`/posts/${post.slug}`} className="block">
                      <div className="relative aspect-video rounded-lg overflow-hidden bg-muted mb-4">
                        {heroImage?.url ? (
                          <Image
                            src={heroImage.url}
                            alt={heroImage.alt || post.title}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                            No image
                          </div>
                        )}

                        {categories?.[0] && (
                          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded">
                            {categories[0].title}
                          </span>
                        )}
                      </div>

                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                        {post.title}
                      </h3>

                      {post.meta?.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {post.meta.description}
                        </p>
                      )}

                      {post.publishedAt && (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {formatDate(post.publishedAt)}
                        </span>
                      )}
                    </Link>
                  </article>
                </div>
              )
            })}
          </div>
        </div>

        {/* Dots */}
        {showDots && totalDots > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: totalDots }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * itemsPerView)}
                className={cn(
                  'w-2 h-2 rounded-full transition-colors',
                  Math.floor(currentIndex / itemsPerView) === index
                    ? 'bg-primary'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
