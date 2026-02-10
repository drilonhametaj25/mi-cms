'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { InteractiveSliderBlock as InteractiveSliderBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'
import { CMSLink } from '@/components/Link'

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '21:9': 'aspect-[21/9]',
  '4:3': 'aspect-[4/3]',
  full: 'min-h-screen',
}

const contentPositionClasses = {
  center: 'items-center justify-center text-center',
  'bottom-left': 'items-end justify-start text-left pb-16 pl-8',
  'bottom-center': 'items-end justify-center text-center pb-16',
  'bottom-right': 'items-end justify-end text-right pb-16 pr-8',
}

const InteractiveSliderCore: React.FC<InteractiveSliderBlockProps> = (props) => {
  const {
    slides,
    transition = 'fade',
    autoplay = true,
    autoplaySpeed = 5,
    pauseOnHover = true,
    showDots = true,
    showArrows = true,
    showProgress = false,
    showSlideNumber = false,
    enableDrag = true,
    enableKeyboard = true,
    aspectRatio = '16:9',
    contentPosition = 'center',
    overlayStyle = 'gradient',
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const slidesRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [dragStart, setDragStart] = useState<number | null>(null)

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'

  const slideCount = slides?.length || 0

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )

  const goToSlide = useCallback(
    (index: number) => {
      if (!slidesRef.current) return

      const newIndex = ((index % slideCount) + slideCount) % slideCount
      const slides = slidesRef.current.querySelectorAll('.slide')
      const currentSlide = slides[currentIndex]
      const nextSlide = slides[newIndex]

      if (!currentSlide || !nextSlide) return

      const tl = gsap.timeline()

      switch (transition) {
        case 'slide':
          const direction = newIndex > currentIndex ? 1 : -1
          tl.to(currentSlide, { x: `${-100 * direction}%`, opacity: 0, duration: 0.6, ease: 'power2.inOut' })
            .fromTo(nextSlide, { x: `${100 * direction}%`, opacity: 0 }, { x: '0%', opacity: 1, duration: 0.6, ease: 'power2.inOut' }, 0)
          break

        case 'zoom':
          tl.to(currentSlide, { scale: 0.8, opacity: 0, duration: 0.5, ease: 'power2.in' })
            .fromTo(nextSlide, { scale: 1.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.2)
          break

        case 'flip':
          tl.to(currentSlide, { rotationY: -90, opacity: 0, duration: 0.4, ease: 'power2.in' })
            .fromTo(nextSlide, { rotationY: 90, opacity: 0 }, { rotationY: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.2)
          break

        case 'cube':
          const cubeDir = newIndex > currentIndex ? 1 : -1
          tl.to(currentSlide, {
            rotationY: -90 * cubeDir,
            x: `${-50 * cubeDir}%`,
            opacity: 0.5,
            duration: 0.6,
            ease: 'power2.inOut',
            transformPerspective: 1000
          })
            .fromTo(nextSlide,
              { rotationY: 90 * cubeDir, x: `${50 * cubeDir}%`, opacity: 0.5 },
              { rotationY: 0, x: '0%', opacity: 1, duration: 0.6, ease: 'power2.inOut', transformPerspective: 1000 },
              0
            )
          break

        case 'parallax':
          const parallaxDir = newIndex > currentIndex ? 1 : -1
          const currentImg = currentSlide.querySelector('img')
          const nextImg = nextSlide.querySelector('img')

          tl.to(currentSlide, { x: `${-100 * parallaxDir}%`, duration: 0.8, ease: 'power2.inOut' })
            .to(currentImg, { x: `${30 * parallaxDir}%`, duration: 0.8, ease: 'power2.inOut' }, 0)
            .fromTo(nextSlide, { x: `${100 * parallaxDir}%` }, { x: '0%', duration: 0.8, ease: 'power2.inOut' }, 0)
            .fromTo(nextImg, { x: `${-30 * parallaxDir}%` }, { x: '0%', duration: 0.8, ease: 'power2.inOut' }, 0)
          break

        case 'fade':
        default:
          tl.to(currentSlide, { opacity: 0, duration: 0.5 })
            .to(nextSlide, { opacity: 1, duration: 0.5 }, 0.2)
      }

      // Animate content
      const nextContent = nextSlide.querySelector('.slide-content')
      if (nextContent) {
        const elements = nextContent.children
        gsap.fromTo(
          elements,
          { y: 30 * intensity, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out', delay: 0.3 }
        )
      }

      setCurrentIndex(newIndex)
    },
    [currentIndex, slideCount, transition, intensity]
  )

  const nextSlide = useCallback(() => goToSlide(currentIndex + 1), [currentIndex, goToSlide])
  const prevSlide = useCallback(() => goToSlide(currentIndex - 1), [currentIndex, goToSlide])

  // Autoplay
  useEffect(() => {
    if (!autoplay || isPaused || slideCount <= 1) return

    const interval = setInterval(() => {
      nextSlide()
    }, (autoplaySpeed ?? 5) * 1000)

    return () => clearInterval(interval)
  }, [autoplay, autoplaySpeed, isPaused, slideCount, nextSlide])

  // Progress bar
  useEffect(() => {
    if (!showProgress || !progressRef.current || !autoplay || isPaused) return

    gsap.fromTo(
      progressRef.current,
      { width: '0%' },
      { width: '100%', duration: autoplaySpeed ?? 5, ease: 'none' }
    )
  }, [currentIndex, showProgress, autoplay, autoplaySpeed, isPaused])

  // Keyboard navigation
  useEffect(() => {
    if (!enableKeyboard) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide()
      else if (e.key === 'ArrowLeft') prevSlide()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enableKeyboard, nextSlide, prevSlide])

  // Drag handling
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (!enableDrag) return
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    setDragStart(clientX)
  }

  const handleDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (!enableDrag || dragStart === null) return
    const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX
    const diff = dragStart - clientX

    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide()
      else prevSlide()
    }

    setDragStart(null)
  }

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      const ctx = gsap.context(() => {
        // Initialize slides
        const slideElements = slidesRef.current?.querySelectorAll('.slide')
        if (slideElements) {
          slideElements.forEach((slide, i) => {
            gsap.set(slide, { opacity: i === 0 ? 1 : 0 })
          })
        }

        // First slide content animation
        const firstContent = slideElements?.[0]?.querySelector('.slide-content')
        if (firstContent) {
          const elements = firstContent.children
          gsap.fromTo(
            elements,
            { y: 30 * intensity, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
              },
            }
          )
        }
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, intensity] }
  )

  if (!slides || slides.length === 0) return null

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative overflow-hidden',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <div
        ref={slidesRef}
        className={cn(
          'relative',
          aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
        )}
        onMouseDown={handleDragStart}
        onMouseUp={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchEnd={handleDragEnd}
      >
        {slides.map((slide, index) => {
          const img = slide.image as Media | undefined
          const textColorClass = slide.textColor === 'dark' ? 'text-gray-900' : 'text-white'

          return (
            <div
              key={index}
              className={cn(
                'slide absolute inset-0 flex',
                contentPositionClasses[contentPosition as keyof typeof contentPositionClasses],
                textColorClass,
              )}
              style={{ opacity: index === 0 ? 1 : 0 }}
            >
              {img?.url && (
                <div className="absolute inset-0">
                  <Image src={img.url} alt={img.alt || ''} fill className="object-cover" />
                  {overlayStyle === 'gradient' && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  )}
                  {overlayStyle === 'dark' && <div className="absolute inset-0 bg-black/40" />}
                </div>
              )}

              <div className="slide-content relative z-10 max-w-2xl px-4">
                {slide.subtitle && (
                  <p className="mb-2 text-sm font-medium uppercase tracking-wider opacity-80">
                    {slide.subtitle}
                  </p>
                )}
                {slide.title && (
                  <h2 className="mb-4 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
                    {slide.title}
                  </h2>
                )}
                {slide.description && (
                  <p className="mb-6 text-lg opacity-90">{slide.description}</p>
                )}
                {slide.cta?.[0]?.link?.url && <CMSLink {...slide.cta[0].link} />}
              </div>
            </div>
          )
        })}
      </div>

      {/* Navigation */}
      {showArrows && slideCount > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 backdrop-blur-sm transition-all hover:bg-white/20"
            aria-label="Previous slide"
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 backdrop-blur-sm transition-all hover:bg-white/20"
            aria-label="Next slide"
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Dots */}
      {showDots && slideCount > 1 && (
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                currentIndex === index ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/70',
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Progress */}
      {showProgress && autoplay && (
        <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-white/20">
          <div ref={progressRef} className="h-full bg-white" />
        </div>
      )}

      {/* Slide number */}
      {showSlideNumber && (
        <div className="absolute bottom-6 right-6 z-20 font-heading text-xl font-bold text-white">
          <span className="text-2xl">{String(currentIndex + 1).padStart(2, '0')}</span>
          <span className="mx-1 opacity-40">/</span>
          <span className="opacity-60">{String(slideCount).padStart(2, '0')}</span>
        </div>
      )}
    </section>
  )
}

export default InteractiveSliderCore
