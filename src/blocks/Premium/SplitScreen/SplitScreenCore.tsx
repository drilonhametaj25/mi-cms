'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { SplitScreenBlock as SplitScreenBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'

const splitRatioClasses = {
  '50-50': { left: 'w-1/2', right: 'w-1/2' },
  '40-60': { left: 'w-2/5', right: 'w-3/5' },
  '60-40': { left: 'w-3/5', right: 'w-2/5' },
  '33-67': { left: 'w-1/3', right: 'w-2/3' },
  '67-33': { left: 'w-2/3', right: 'w-1/3' },
}

interface SideProps {
  side: SplitScreenBlockProps['left']
  className?: string
  sideRef?: React.RefObject<HTMLDivElement | null>
  contentRef?: React.RefObject<HTMLDivElement | null>
}

const SideContent: React.FC<SideProps> = ({ side, className, sideRef, contentRef }) => {
  if (!side) return null

  const img = side.image as Media | undefined
  const textColorClass = side.textColor === 'light' ? 'text-white' : 'text-gray-900'

  return (
    <div
      ref={sideRef}
      className={cn('relative flex items-center justify-center p-8', textColorClass, className)}
      style={{ backgroundColor: side.backgroundColor ?? undefined }}
    >
      {side.contentType === 'image' && img?.url && (
        <div className="absolute inset-0">
          <Image src={img.url} alt={img.alt || ''} fill className="object-cover" />
        </div>
      )}

      {side.contentType === 'text' && (
        <div ref={contentRef} className="relative z-10 max-w-md opacity-0">
          {img?.url && (
            <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-lg">
              <Image src={img.url} alt={img.alt || ''} fill className="object-cover" />
            </div>
          )}
          {side.title && (
            <h3 className="mb-4 font-heading text-3xl font-bold md:text-4xl">{side.title}</h3>
          )}
          {side.content && (
            <div className="mb-6">
              <RichText data={side.content} />
            </div>
          )}
          {side.cta?.[0]?.link?.url && <CMSLink {...side.cta[0].link} />}
        </div>
      )}

      {side.contentType === 'video' && side.videoUrl && (
        <div ref={contentRef} className="relative aspect-video w-full opacity-0">
          <iframe
            src={side.videoUrl}
            className="absolute inset-0 h-full w-full"
            allowFullScreen
          />
        </div>
      )}
    </div>
  )
}

const SplitScreenCore: React.FC<SplitScreenBlockProps> = (props) => {
  const {
    left,
    right,
    splitDirection = 'horizontal',
    splitRatio = '50-50',
    animationTrigger = 'scroll',
    revealStyle = 'slide',
    height = '100vh',
    gap = 0,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const leftContentRef = useRef<HTMLDivElement>(null)
  const rightContentRef = useRef<HTMLDivElement>(null)

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'
  const ratioClasses = splitRatioClasses[splitRatio as keyof typeof splitRatioClasses]

  const isVertical = splitDirection === 'vertical'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )
  const duration = anim?.duration ?? 1.2

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      const ctx = gsap.context(() => {
        const leftEl = leftRef.current
        const rightEl = rightRef.current
        const leftContent = leftContentRef.current
        const rightContent = rightContentRef.current

        // Initial states based on reveal style
        const getInitialState = (isLeft: boolean) => {
          switch (revealStyle) {
            case 'slide':
              if (splitDirection === 'horizontal') {
                return { x: isLeft ? '-100%' : '100%', opacity: 1 }
              } else if (splitDirection === 'vertical') {
                return { y: isLeft ? '-100%' : '100%', opacity: 1 }
              } else {
                // diagonal
                return {
                  clipPath: isLeft
                    ? 'polygon(0 0, 0 0, 0 100%, 0 100%)'
                    : 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
                  opacity: 1,
                }
              }
            case 'clip':
              if (splitDirection === 'horizontal') {
                return {
                  clipPath: isLeft ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
                  opacity: 1,
                }
              } else {
                return {
                  clipPath: isLeft ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)',
                  opacity: 1,
                }
              }
            case 'scale':
              return { scale: 0.8, opacity: 0 }
            case 'fade':
            default:
              return { opacity: 0 }
          }
        }

        const getFinalState = () => {
          switch (revealStyle) {
            case 'slide':
              if (splitDirection === 'diagonal') {
                return { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', opacity: 1 }
              }
              return { x: 0, y: 0, opacity: 1 }
            case 'clip':
              return { clipPath: 'inset(0 0% 0 0%)', opacity: 1 }
            case 'scale':
              return { scale: 1, opacity: 1 }
            case 'fade':
            default:
              return { opacity: 1 }
          }
        }

        const scrollTriggerConfig = {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
        }

        // Animate sides
        if (animationTrigger === 'scroll') {
          if (leftEl) {
            gsap.fromTo(leftEl, getInitialState(true), {
              ...getFinalState(),
              duration: duration,
              ease: 'power3.out',
              scrollTrigger: scrollTriggerConfig,
            })
          }

          if (rightEl) {
            gsap.fromTo(rightEl, getInitialState(false), {
              ...getFinalState(),
              duration: duration,
              delay: 0.1,
              ease: 'power3.out',
              scrollTrigger: scrollTriggerConfig,
            })
          }

          // Animate content inside
          const contentDelay = duration * 0.6

          if (leftContent) {
            gsap.to(leftContent, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: contentDelay,
              ease: 'power2.out',
              scrollTrigger: scrollTriggerConfig,
            })
          }

          if (rightContent) {
            gsap.to(rightContent, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: contentDelay + 0.1,
              ease: 'power2.out',
              scrollTrigger: scrollTriggerConfig,
            })
          }
        } else if (animationTrigger === 'hover') {
          // Set initial visible state
          if (leftEl) gsap.set(leftEl, { opacity: 1 })
          if (rightEl) gsap.set(rightEl, { opacity: 1 })
          if (leftContent) gsap.set(leftContent, { opacity: 1 })
          if (rightContent) gsap.set(rightContent, { opacity: 1 })

          // Hover interaction
          const section = sectionRef.current

          const handleMouseMove = (e: MouseEvent) => {
            const rect = section!.getBoundingClientRect()
            const x = e.clientX - rect.left
            const centerX = rect.width / 2

            const leftScale = 1 + ((centerX - x) / centerX) * 0.05 * intensity
            const rightScale = 1 + ((x - centerX) / centerX) * 0.05 * intensity

            if (leftEl) {
              gsap.to(leftEl, {
                scale: Math.max(0.95, Math.min(1.05, leftScale)),
                duration: 0.3,
              })
            }
            if (rightEl) {
              gsap.to(rightEl, {
                scale: Math.max(0.95, Math.min(1.05, rightScale)),
                duration: 0.3,
              })
            }
          }

          const handleMouseLeave = () => {
            if (leftEl) gsap.to(leftEl, { scale: 1, duration: 0.5 })
            if (rightEl) gsap.to(rightEl, { scale: 1, duration: 0.5 })
          }

          section?.addEventListener('mousemove', handleMouseMove)
          section?.addEventListener('mouseleave', handleMouseLeave)

          return () => {
            section?.removeEventListener('mousemove', handleMouseMove)
            section?.removeEventListener('mouseleave', handleMouseLeave)
          }
        }
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, revealStyle, splitDirection, animationTrigger, intensity, duration] }
  )

  return (
    <section
      ref={sectionRef}
      className={cn(
        'overflow-hidden',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
      style={{ height: height === 'auto' ? 'auto' : (height ?? '100vh') }}
    >
      <div
        className={cn(
          'flex h-full',
          isVertical ? 'flex-col' : 'flex-row',
          splitDirection === 'diagonal' && 'flex-row',
        )}
        style={{ gap: gap ?? 0 }}
      >
        <SideContent
          side={left}
          sideRef={leftRef}
          contentRef={leftContentRef}
          className={cn(
            isVertical ? 'h-1/2 w-full' : ratioClasses.left,
            'min-h-[300px]',
            splitDirection === 'diagonal' && 'clip-path-diagonal-left',
          )}
        />
        <SideContent
          side={right}
          sideRef={rightRef}
          contentRef={rightContentRef}
          className={cn(
            isVertical ? 'h-1/2 w-full' : ratioClasses.right,
            'min-h-[300px]',
            splitDirection === 'diagonal' && 'clip-path-diagonal-right -ml-[10%]',
          )}
        />
      </div>

      {/* Diagonal clip-path styles */}
      <style jsx>{`
        .clip-path-diagonal-left {
          clip-path: polygon(0 0, 100% 0, 85% 100%, 0 100%);
        }
        .clip-path-diagonal-right {
          clip-path: polygon(15% 0, 100% 0, 100% 100%, 0 100%);
        }
      `}</style>
    </section>
  )
}

export default SplitScreenCore
