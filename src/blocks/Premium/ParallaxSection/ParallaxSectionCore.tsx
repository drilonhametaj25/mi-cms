'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { ParallaxSectionBlock as ParallaxSectionBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import RichText from '@/components/RichText'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'

const heightClasses = {
  viewport: 'min-h-screen',
  '150vh': 'min-h-[150vh]',
  '200vh': 'min-h-[200vh]',
}

const contentPositionClasses = {
  top: 'items-start pt-20',
  center: 'items-center',
  bottom: 'items-end pb-20',
}

const ParallaxSectionCore: React.FC<ParallaxSectionBlockProps> = (props) => {
  const {
    layers,
    content,
    contentPosition = 'center',
    height = 'viewport',
    overlay,
    overlayOpacity = 30,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])
  const contentRef = useRef<HTMLDivElement>(null)

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )

  // Sort layers by z-index
  const sortedLayers = [...(layers || [])].sort((a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0))

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      const ctx = gsap.context(() => {
        // Parallax for each layer
        layerRefs.current.forEach((ref, index) => {
          if (!ref) return
          const layer = sortedLayers[index]
          const depth = layer?.depth ?? 0.5

          gsap.to(ref, {
            y: 200 * depth * intensity,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
        })

        // Content fade-in
        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: contentRef.current,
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

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative flex flex-col justify-center overflow-hidden',
        heightClasses[height as keyof typeof heightClasses] ?? heightClasses.viewport,
        contentPositionClasses[contentPosition as keyof typeof contentPositionClasses],
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {/* Parallax Layers */}
      {sortedLayers.map((layer, index) => {
        const layerImage = layer.image as Media | undefined
        if (!layerImage?.url) return null

        return (
          <div
            key={index}
            ref={(el) => {
              layerRefs.current[index] = el
            }}
            className="absolute inset-0"
            style={{
              zIndex: layer.zIndex ?? index,
              transform: `scale(${layer.scale ?? 1.1})`,
            }}
          >
            <Image
              src={layerImage.url}
              alt={layerImage.alt || ''}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
          </div>
        )
      })}

      {/* Overlay */}
      {overlay && (
        <div
          className="absolute inset-0 bg-black"
          style={{
            zIndex: sortedLayers.length,
            opacity: (overlayOpacity ?? 30) / 100,
          }}
        />
      )}

      {/* Content */}
      {content && (
        <div
          ref={contentRef}
          className="container relative mx-auto px-4 text-center text-white opacity-0"
          style={{ zIndex: sortedLayers.length + 1 }}
        >
          <RichText data={content} />
        </div>
      )}
    </section>
  )
}

export default ParallaxSectionCore
