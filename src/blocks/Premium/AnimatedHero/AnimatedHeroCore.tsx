'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { AnimatedHeroBlock as AnimatedHeroBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { CMSLink } from '@/components/Link'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'

const heightClasses = {
  auto: 'min-h-[60vh]',
  screen: 'min-h-screen',
  half: 'min-h-[50vh]',
  threequarters: 'min-h-[75vh]',
}

const alignmentClasses = {
  left: 'text-left items-start',
  center: 'text-center items-center',
  right: 'text-right items-end',
}

const floatingSizeClasses = {
  small: 'w-16 h-16 md:w-24 md:h-24',
  medium: 'w-24 h-24 md:w-32 md:h-32',
  large: 'w-32 h-32 md:w-48 md:h-48',
}

const AnimatedHeroCore: React.FC<AnimatedHeroBlockProps> = (props) => {
  const {
    title,
    subtitle,
    splitTextStyle = 'chars',
    buttons,
    backgroundType = 'image',
    backgroundImage,
    backgroundVideo,
    backgroundColor,
    floatingElements,
    overlay = true,
    overlayOpacity = 50,
    alignment = 'center',
    height = 'screen',
    textColor = 'light',
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const floatingRefs = useRef<(HTMLDivElement | null)[]>([])

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'none'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'none'
  const bgImage = backgroundImage as Media | undefined

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )
  const duration = anim?.duration ?? 1.2
  const delay = anim?.delay ?? 0
  const easing = anim?.easing ?? 'power3.out'

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      const ctx = gsap.context(() => {
        // Title split text animation
        if (titleRef.current) {
          const text = titleRef.current.textContent || ''
          let parts: string[] = []

          if (splitTextStyle === 'chars') {
            parts = text.split('')
          } else if (splitTextStyle === 'words') {
            parts = text.split(/\s+/)
          } else {
            parts = [text]
          }

          titleRef.current.innerHTML = parts
            .map((part, i) => {
              const content = splitTextStyle === 'words' && i < parts.length - 1 ? `${part} ` : part
              return `<span class="inline-block overflow-hidden"><span class="inline-block translate-y-full opacity-0">${content}</span></span>`
            })
            .join('')

          const innerSpans = titleRef.current.querySelectorAll('span > span')

          gsap.to(innerSpans, {
            y: 0,
            opacity: 1,
            duration: duration * 0.6,
            stagger: splitTextStyle === 'chars' ? 0.02 * intensity : 0.08 * intensity,
            ease: easing,
            delay: delay,
          })
        }

        // Subtitle animation
        if (subtitleRef.current) {
          gsap.fromTo(
            subtitleRef.current,
            { y: 40 * intensity, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: duration * 0.8,
              ease: easing,
              delay: delay + 0.3,
            }
          )
        }

        // Buttons animation
        if (buttonsRef.current) {
          const buttons = buttonsRef.current.children
          gsap.fromTo(
            buttons,
            { y: 30 * intensity, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: duration * 0.6,
              stagger: 0.1,
              ease: easing,
              delay: delay + 0.5,
            }
          )
        }

        // Background parallax
        if (bgRef.current) {
          gsap.to(bgRef.current, {
            y: 100 * intensity,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
        }

        // Floating elements parallax
        floatingRefs.current.forEach((ref, index) => {
          if (!ref) return
          const element = floatingElements?.[index]
          const speed = element?.parallaxSpeed ?? 0.5

          gsap.to(ref, {
            y: -150 * speed * intensity,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })

          // Initial fade-in
          gsap.fromTo(
            ref,
            { scale: 0.8, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: duration,
              ease: 'back.out(1.7)',
              delay: delay + 0.3 + index * 0.1,
            }
          )
        })
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, splitTextStyle, intensity] }
  )

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative flex flex-col justify-center overflow-hidden',
        heightClasses[height as keyof typeof heightClasses] ?? heightClasses.screen,
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
        textColor === 'light' ? 'text-white' : 'text-gray-900',
      )}
      style={backgroundType === 'color' ? { backgroundColor: backgroundColor ?? '#0f172a' } : undefined}
    >
      {/* Background Image with Parallax */}
      {backgroundType === 'image' && bgImage?.url && (
        <div ref={bgRef} className="absolute inset-0 z-0 scale-110">
          <Image
            src={bgImage.url}
            alt={bgImage.alt || ''}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
      )}

      {/* Background Video */}
      {backgroundType === 'video' && backgroundVideo && (
        <div ref={bgRef} className="absolute inset-0 z-0 scale-110">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        </div>
      )}

      {/* Overlay */}
      {overlay && (backgroundType === 'image' || backgroundType === 'video') && (
        <div
          className="absolute inset-0 z-10 bg-black"
          style={{ opacity: (overlayOpacity ?? 50) / 100 }}
        />
      )}

      {/* Floating Elements */}
      {floatingElements && floatingElements.length > 0 && (
        <div className="pointer-events-none absolute inset-0 z-15">
          {floatingElements.map((element, index) => {
            const elementImage = element.image as Media | undefined
            if (!elementImage?.url) return null

            return (
              <div
                key={index}
                ref={(el) => {
                  floatingRefs.current[index] = el
                }}
                className={cn(
                  'absolute opacity-0',
                  floatingSizeClasses[element.size as keyof typeof floatingSizeClasses] ?? floatingSizeClasses.medium,
                )}
                style={{
                  left: `${element.positionX ?? 50}%`,
                  top: `${element.positionY ?? 50}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <Image
                  src={elementImage.url}
                  alt={elementImage.alt || ''}
                  fill
                  className="object-contain"
                />
              </div>
            )
          })}
        </div>
      )}

      {/* Content */}
      <div className="container relative z-20 mx-auto px-4">
        <div
          className={cn(
            'flex max-w-4xl flex-col gap-6',
            alignmentClasses[alignment as keyof typeof alignmentClasses] ?? alignmentClasses.center,
            alignment === 'center' && 'mx-auto',
            alignment === 'right' && 'ml-auto',
          )}
        >
          <h1
            ref={titleRef}
            className="font-heading text-4xl font-bold leading-tight md:text-5xl lg:text-6xl xl:text-7xl"
          >
            {title}
          </h1>

          {subtitle && (
            <p
              ref={subtitleRef}
              className="text-lg opacity-0 md:text-xl lg:text-2xl"
            >
              {subtitle}
            </p>
          )}

          {buttons && buttons.length > 0 && (
            <div
              ref={buttonsRef}
              className={cn(
                'flex flex-wrap gap-4',
                alignment === 'center' && 'justify-center',
                alignment === 'right' && 'justify-end',
              )}
            >
              {buttons.map((button, index) => (
                <CMSLink
                  key={index}
                  {...button.link}
                  className={cn(
                    'inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium opacity-0 transition-all',
                    button.link?.appearance === 'outline'
                      ? 'border-2 border-current bg-transparent hover:bg-white/10'
                      : 'bg-white text-gray-900 hover:bg-gray-100',
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default AnimatedHeroCore
