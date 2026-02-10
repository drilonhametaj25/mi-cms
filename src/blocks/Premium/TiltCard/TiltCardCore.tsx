'use client'

import React, { useRef, useState, useCallback } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { TiltCardBlock as TiltCardBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'
import { CMSLink } from '@/components/Link'

const columnClasses = {
  '2': 'grid-cols-1 sm:grid-cols-2',
  '3': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  '4': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

const cardStyleClasses = {
  elevated: 'bg-white dark:bg-gray-800 shadow-lg',
  flat: 'bg-gray-100 dark:bg-gray-800',
  outlined: 'border-2 border-gray-200 dark:border-gray-700 bg-transparent',
  glass: 'bg-white/10 backdrop-blur-md border border-white/20',
}

const tiltValues = {
  subtle: 5,
  medium: 10,
  dramatic: 15,
}

interface TiltCardItemProps {
  card: TiltCardBlockProps['cards'][0]
  tiltIntensity: string
  glareEffect: boolean
  cardStyle: string
  imagePosition: string
  intensity: number
}

const TiltCardItem: React.FC<TiltCardItemProps> = ({
  card,
  tiltIntensity,
  glareEffect,
  cardStyle,
  imagePosition,
  intensity,
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const glareRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const maxTilt = tiltValues[tiltIntensity as keyof typeof tiltValues] || 10
  const img = card.image as Media | undefined

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return

      const rect = cardRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = ((y - centerY) / centerY) * -maxTilt * intensity
      const rotateY = ((x - centerX) / centerX) * maxTilt * intensity

      gsap.to(cardRef.current, {
        rotateX,
        rotateY,
        duration: 0.3,
        ease: 'power2.out',
        transformPerspective: 1000,
      })

      if (glareRef.current && glareEffect) {
        const glareX = (x / rect.width) * 100
        const glareY = (y / rect.height) * 100

        gsap.to(glareRef.current, {
          background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
          opacity: 1,
          duration: 0.3,
        })
      }
    },
    [maxTilt, intensity, glareEffect]
  )

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true)
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 1.02,
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false)
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        boxShadow: cardStyle === 'elevated' ? '0 10px 15px -3px rgba(0, 0, 0, 0.1)' : 'none',
        duration: 0.5,
        ease: 'power2.out',
      })
    }
    if (glareRef.current) {
      gsap.to(glareRef.current, {
        opacity: 0,
        duration: 0.3,
      })
    }
  }, [cardStyle])

  const cardContent = (
    <div
      ref={cardRef}
      className={cn(
        'group relative overflow-hidden rounded-xl transition-colors',
        cardStyleClasses[cardStyle as keyof typeof cardStyleClasses],
        imagePosition === 'left' && 'flex flex-row',
      )}
      style={{ transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glare overlay */}
      {glareEffect && (
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 z-20 opacity-0"
          style={{ mixBlendMode: 'overlay' }}
        />
      )}

      {img?.url && imagePosition !== 'background' && (
        <div
          className={cn(
            'relative overflow-hidden',
            imagePosition === 'top' && 'aspect-[4/3]',
            imagePosition === 'left' && 'w-1/3 shrink-0',
          )}
          style={{ transform: 'translateZ(20px)' }}
        >
          <Image
            src={img.url}
            alt={img.alt || card.title || ''}
            fill
            className={cn(
              'object-cover transition-transform duration-500',
              isHovered && 'scale-110',
            )}
          />
        </div>
      )}

      <div
        className={cn(
          'relative p-6',
          imagePosition === 'background' && 'min-h-[200px] flex flex-col justify-end',
        )}
        style={{ transform: 'translateZ(30px)' }}
      >
        {imagePosition === 'background' && img?.url && (
          <div className="absolute inset-0 z-0">
            <Image
              src={img.url}
              alt={img.alt || card.title || ''}
              fill
              className={cn(
                'object-cover transition-transform duration-500',
                isHovered && 'scale-110',
              )}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          </div>
        )}
        <div
          className={cn('relative z-10', imagePosition === 'background' && 'text-white')}
          style={{ transform: 'translateZ(40px)' }}
        >
          <h3 className="mb-2 font-heading text-xl font-semibold">{card.title}</h3>
          {card.description && (
            <p
              className={cn(
                'text-sm',
                imagePosition === 'background'
                  ? 'text-gray-200'
                  : 'text-gray-600 dark:text-gray-400',
              )}
            >
              {card.description}
            </p>
          )}
        </div>
      </div>
    </div>
  )

  return card.link?.[0]?.link?.url ? (
    <CMSLink {...card.link[0].link} className="block">
      {cardContent}
    </CMSLink>
  ) : (
    cardContent
  )
}

const TiltCardCore: React.FC<TiltCardBlockProps> = (props) => {
  const {
    title,
    subtitle,
    cards,
    columns = '3',
    tiltIntensity = 'medium',
    glareEffect = true,
    cardStyle = 'elevated',
    imagePosition = 'top',
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      const ctx = gsap.context(() => {
        // Stagger cards entrance
        const cardEls = sectionRef.current?.querySelectorAll('.tilt-card-wrapper')
        if (cardEls) {
          gsap.fromTo(
            cardEls,
            {
              y: 60 * intensity,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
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

  if (!cards || cards.length === 0) return null

  return (
    <section
      ref={sectionRef}
      className={cn(
        'container mx-auto px-4',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {(title || subtitle) && (
        <div className="mb-12 text-center">
          {title && (
            <h2 className="font-heading text-3xl font-bold md:text-4xl">{title}</h2>
          )}
          {subtitle && (
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{subtitle}</p>
          )}
        </div>
      )}

      <div className={cn('grid gap-6', columnClasses[columns as keyof typeof columnClasses])}>
        {cards.map((card, index) => (
          <div key={index} className="tilt-card-wrapper opacity-0">
            <TiltCardItem
              card={card}
              tiltIntensity={tiltIntensity ?? 'medium'}
              glareEffect={glareEffect ?? true}
              cardStyle={cardStyle ?? 'elevated'}
              imagePosition={imagePosition ?? 'top'}
              intensity={intensity}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default TiltCardCore
