'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { ImageRevealBlock as ImageRevealBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'
import { CMSLink } from '@/components/Link'

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '21:9': 'aspect-[21/9]',
  '3:2': 'aspect-[3/2]',
  auto: '',
}

const maxWidthClasses = {
  full: 'w-full',
  large: 'max-w-[1200px]',
  medium: 'max-w-[800px]',
  small: 'max-w-[600px]',
}

// Clip-path values for different directions
const getClipPaths = (direction: string) => {
  switch (direction) {
    case 'left':
      return { from: 'inset(0 100% 0 0)', to: 'inset(0 0% 0 0)' }
    case 'right':
      return { from: 'inset(0 0 0 100%)', to: 'inset(0 0 0 0%)' }
    case 'top':
      return { from: 'inset(0 0 100% 0)', to: 'inset(0 0 0% 0)' }
    case 'bottom':
      return { from: 'inset(100% 0 0 0)', to: 'inset(0% 0 0 0)' }
    case 'center':
      return { from: 'inset(50% 50% 50% 50%)', to: 'inset(0% 0% 0% 0%)' }
    case 'diagonal-tl':
      return { from: 'polygon(0 0, 0 0, 0 0)', to: 'polygon(0 0, 200% 0, 0 200%)' }
    case 'diagonal-tr':
      return { from: 'polygon(100% 0, 100% 0, 100% 0)', to: 'polygon(-100% 0, 100% 0, 100% 200%)' }
    default:
      return { from: 'inset(0 100% 0 0)', to: 'inset(0 0% 0 0)' }
  }
}

const ImageRevealCore: React.FC<ImageRevealBlockProps> = (props) => {
  const {
    image,
    revealDirection = 'left',
    revealStyle = 'wipe',
    aspectRatio = '16:9',
    maxWidth = 'full',
    caption,
    showOverlay = true,
    overlayColor = '#000000',
    scaleOnReveal = false,
    link,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const imageContainerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  const reducedMotion = usePrefersReducedMotion()
  const img = image as Media | undefined
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )
  const duration = (anim?.duration ?? 1.2) * intensity

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      const ctx = gsap.context(() => {
        const clipPaths = getClipPaths(revealDirection ?? 'left')
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        })

        if (revealStyle === 'wipe' || revealStyle === 'zoom') {
          // Overlay wipe out
          if (showOverlay && overlayRef.current) {
            tl.fromTo(
              overlayRef.current,
              { clipPath: 'inset(0 0 0 0)' },
              {
                clipPath: clipPaths.to === 'inset(0 0% 0 0)' ? 'inset(0 0 0 100%)' :
                         clipPaths.to === 'inset(0 0 0 0%)' ? 'inset(0 100% 0 0)' :
                         clipPaths.to === 'inset(0 0 0% 0)' ? 'inset(100% 0 0 0)' :
                         clipPaths.to === 'inset(0% 0 0 0)' ? 'inset(0 0 100% 0)' :
                         'inset(0 0 0 100%)',
                duration: duration * 0.6,
                ease: 'power3.inOut',
              },
              0
            )
          }

          // Image reveal
          if (imageRef.current) {
            tl.fromTo(
              imageRef.current,
              { clipPath: clipPaths.from },
              {
                clipPath: clipPaths.to,
                duration: duration,
                ease: 'power3.out',
              },
              showOverlay ? 0.1 : 0
            )

            // Scale effect
            if (scaleOnReveal) {
              tl.fromTo(
                imageRef.current.querySelector('img'),
                { scale: 1.2 },
                {
                  scale: 1,
                  duration: duration * 1.2,
                  ease: 'power2.out',
                },
                0
              )
            }
          }
        } else if (revealStyle === 'curtain') {
          // Curtain reveal (two overlays meeting in the middle)
          if (overlayRef.current) {
            tl.to(overlayRef.current, {
              scaleX: 0,
              transformOrigin: revealDirection === 'left' ? 'right' : 'left',
              duration: duration,
              ease: 'power3.inOut',
            })
          }

          if (imageRef.current) {
            gsap.set(imageRef.current, { opacity: 1 })
          }
        } else if (revealStyle === 'blinds') {
          // Blinds effect with multiple strips
          if (imageRef.current) {
            const isVertical = revealDirection === 'left' || revealDirection === 'right'
            const blindCount = 5

            for (let i = 0; i < blindCount; i++) {
              const blind = document.createElement('div')
              blind.className = 'absolute bg-current'
              blind.style.cssText = isVertical
                ? `left: ${(i / blindCount) * 100}%; width: ${100 / blindCount}%; top: 0; height: 100%;`
                : `top: ${(i / blindCount) * 100}%; height: ${100 / blindCount}%; left: 0; width: 100%;`

              overlayRef.current?.appendChild(blind)

              tl.to(
                blind,
                {
                  [isVertical ? 'scaleX' : 'scaleY']: 0,
                  duration: duration * 0.6,
                  ease: 'power2.inOut',
                },
                i * 0.05
              )
            }
          }
        }

        // Caption fade in
        const captionEl = sectionRef.current?.querySelector('.caption')
        if (captionEl) {
          tl.fromTo(
            captionEl,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
            },
            `-=${duration * 0.3}`
          )
        }
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, revealDirection, revealStyle, duration] }
  )

  if (!img?.url) return null

  const content = (
    <figure
      className={cn(
        'mx-auto',
        maxWidthClasses[maxWidth as keyof typeof maxWidthClasses],
      )}
    >
      <div
        ref={imageContainerRef}
        className={cn(
          'relative overflow-hidden',
          aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
        )}
      >
        {/* Overlay */}
        {showOverlay && (
          <div
            ref={overlayRef}
            className="absolute inset-0 z-10"
            style={{ backgroundColor: overlayColor ?? '#000000' }}
          />
        )}

        {/* Image */}
        <div ref={imageRef} className="absolute inset-0">
          <Image
            src={img.url}
            alt={img.alt || ''}
            fill
            className="object-cover"
          />
        </div>
      </div>
      {caption && (
        <figcaption className="caption mt-3 text-center text-sm text-gray-500 opacity-0 dark:text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  )

  return (
    <section
      ref={sectionRef}
      className={cn(
        'container mx-auto px-4',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {link?.[0]?.link?.url ? (
        <CMSLink {...link[0].link} className="block">
          {content}
        </CMSLink>
      ) : (
        content
      )}
    </section>
  )
}

export default ImageRevealCore
