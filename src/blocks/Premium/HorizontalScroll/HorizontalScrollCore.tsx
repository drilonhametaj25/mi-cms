'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { HorizontalScrollBlock as HorizontalScrollBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'

const HorizontalScrollCore: React.FC<HorizontalScrollBlockProps> = (props) => {
  const {
    panels,
    panelWidth = '100vw',
    panelHeight = '100vh',
    showProgress = true,
    progressStyle = 'bar',
    snap = false,
    showNavigationArrows = true,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )

  const panelCount = panels?.length || 0

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !trackRef.current || panelCount === 0) return

      const ctx = gsap.context(() => {
        const track = trackRef.current!
        const section = sectionRef.current!

        // Calculate total scroll distance
        const totalWidth = track.scrollWidth - window.innerWidth

        // Pin and horizontal scroll
        const scrollTween = gsap.to(track, {
          x: -totalWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: `+=${totalWidth}`,
            pin: true,
            scrub: snap ? 0.5 : 1,
            snap: snap
              ? {
                  snapTo: 1 / (panelCount - 1),
                  duration: { min: 0.2, max: 0.5 },
                  ease: 'power1.inOut',
                }
              : undefined,
            onUpdate: (self) => {
              // Update active index
              const progress = self.progress
              const newIndex = Math.round(progress * (panelCount - 1))
              setActiveIndex(newIndex)

              // Update progress bar
              if (progressRef.current && progressStyle === 'bar') {
                progressRef.current.style.width = `${progress * 100}%`
              }
            },
          },
        })

        // Animate panel content on enter
        const panelEls = track.querySelectorAll('.panel')
        panelEls.forEach((panel, index) => {
          const content = panel.querySelector('.panel-content')
          if (content) {
            gsap.fromTo(
              content,
              {
                y: 50 * intensity,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: scrollTween,
                  start: 'left 80%',
                  end: 'left 20%',
                  toggleActions: 'play none none reverse',
                },
              }
            )
          }
        })
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, panelCount, snap, intensity] }
  )

  const scrollToPanel = (index: number) => {
    if (!sectionRef.current) return

    const totalWidth = (trackRef.current?.scrollWidth || 0) - window.innerWidth
    const targetScroll = (index / (panelCount - 1)) * totalWidth
    const sectionTop = sectionRef.current.offsetTop

    window.scrollTo({
      top: sectionTop + targetScroll,
      behavior: 'smooth',
    })
  }

  if (!panels || panels.length === 0) return null

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
      style={{ height: panelHeight ?? '100vh' }}
    >
      <div ref={containerRef} className="h-full overflow-hidden">
        <div ref={trackRef} className="flex h-full">
          {panels.map((panel, index) => {
            const img = panel.image as Media | undefined
            const textColorClass = panel.textColor === 'dark' ? 'text-gray-900' : 'text-white'

            return (
              <div
                key={index}
                className={cn(
                  'panel relative flex h-full shrink-0 items-center',
                  textColorClass,
                )}
                style={{
                  width: panelWidth ?? '100vw',
                  backgroundColor: panel.backgroundColor ?? '#1a1a1a',
                }}
              >
                {img?.url && (
                  <div className="absolute inset-0">
                    <Image
                      src={img.url}
                      alt={img.alt || ''}
                      fill
                      className="object-cover opacity-50"
                    />
                  </div>
                )}
                <div className="panel-content container relative z-10 mx-auto px-8 opacity-0">
                  {panel.title && (
                    <h3 className="mb-6 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
                      {panel.title}
                    </h3>
                  )}
                  {panel.content && (
                    <div className="max-w-xl text-lg">
                      <RichText data={panel.content} />
                    </div>
                  )}
                  {panel.cta?.[0]?.link?.url && (
                    <div className="mt-8">
                      <CMSLink {...panel.cta[0].link} />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Progress Indicator */}
      {showProgress && (
        <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">
          {progressStyle === 'bar' && (
            <div className="h-1 w-48 overflow-hidden rounded-full bg-white/20">
              <div
                ref={progressRef}
                className="h-full w-0 rounded-full bg-white transition-none"
              />
            </div>
          )}
          {progressStyle === 'dots' && (
            <div className="flex gap-2">
              {panels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToPanel(index)}
                  className={cn(
                    'h-3 w-3 rounded-full transition-all duration-300',
                    activeIndex === index
                      ? 'scale-125 bg-white'
                      : 'bg-white/40 hover:bg-white/60',
                  )}
                  aria-label={`Go to panel ${index + 1}`}
                />
              ))}
            </div>
          )}
          {progressStyle === 'numbers' && (
            <div className="font-heading text-2xl font-bold text-white">
              <span className="text-3xl">{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="mx-2 opacity-40">/</span>
              <span className="opacity-60">{String(panelCount).padStart(2, '0')}</span>
            </div>
          )}
        </div>
      )}

      {/* Navigation Arrows */}
      {showNavigationArrows && panelCount > 1 && (
        <>
          <button
            onClick={() => scrollToPanel(Math.max(0, activeIndex - 1))}
            className={cn(
              'absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-4 backdrop-blur-sm transition-all hover:bg-white/20',
              activeIndex === 0 && 'opacity-30 pointer-events-none',
            )}
            aria-label="Previous panel"
            disabled={activeIndex === 0}
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => scrollToPanel(Math.min(panelCount - 1, activeIndex + 1))}
            className={cn(
              'absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-4 backdrop-blur-sm transition-all hover:bg-white/20',
              activeIndex === panelCount - 1 && 'opacity-30 pointer-events-none',
            )}
            aria-label="Next panel"
            disabled={activeIndex === panelCount - 1}
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </section>
  )
}

export default HorizontalScrollCore
