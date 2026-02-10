'use client'

import React, { useRef, useEffect } from 'react'
import { cn } from '@/utilities/ui'
import type { KineticTypographyBlock as KineticTypographyBlockProps } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'

const textSizeClasses = {
  medium: 'text-2xl md:text-3xl lg:text-4xl',
  large: 'text-3xl md:text-4xl lg:text-5xl',
  xlarge: 'text-4xl md:text-6xl lg:text-7xl',
  display: 'text-5xl md:text-7xl lg:text-9xl',
}

const textAlignClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

const KineticTypographyCore: React.FC<KineticTypographyBlockProps> = (props) => {
  const {
    text,
    style = 'scale',
    splitBy = 'chars',
    textSize = 'xlarge',
    textAlign = 'center',
    scrubbed = false,
    loop = false,
    staggerDelay = 0.03,
    textColor,
    highlightWords,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )
  const duration = anim?.duration ?? 1.2

  // Split text into elements
  const splitText = () => {
    if (!text) return []

    const highlightSet = new Set(highlightWords?.map((h) => h.word?.toLowerCase()) || [])

    if (splitBy === 'lines') {
      return text.split('\n').map((line, i) => ({
        text: line,
        isHighlight: false,
        key: `line-${i}`,
      }))
    }

    if (splitBy === 'words') {
      return text.split(' ').map((word, i) => ({
        text: word,
        isHighlight: highlightSet.has(word.toLowerCase().replace(/[^a-z0-9]/gi, '')),
        key: `word-${i}`,
      }))
    }

    // chars
    const chars: { text: string; isHighlight: boolean; key: string; isSpace?: boolean }[] = []
    const words = text.split(' ')
    let charIndex = 0

    words.forEach((word, wordIndex) => {
      const isHighlightWord = highlightSet.has(word.toLowerCase().replace(/[^a-z0-9]/gi, ''))

      word.split('').forEach((char) => {
        chars.push({
          text: char,
          isHighlight: isHighlightWord,
          key: `char-${charIndex++}`,
        })
      })

      if (wordIndex < words.length - 1) {
        chars.push({
          text: ' ',
          isHighlight: false,
          key: `space-${charIndex++}`,
          isSpace: true,
        })
      }
    })

    return chars
  }

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !textRef.current) return

      const elements = textRef.current.querySelectorAll('.kinetic-item')
      if (elements.length === 0) return

      const ctx = gsap.context(() => {
        let animation: gsap.core.Tween | gsap.core.Timeline

        const getAnimationProps = () => {
          switch (style) {
            case 'scale':
              return {
                from: { scale: 0, opacity: 0 },
                to: { scale: 1, opacity: 1, ease: 'back.out(1.7)' },
              }
            case 'rotate':
              return {
                from: { rotation: 90 * intensity, opacity: 0, transformOrigin: 'center bottom' },
                to: { rotation: 0, opacity: 1, ease: 'power3.out' },
              }
            case 'wave':
              return {
                from: { y: 50 * intensity, opacity: 0 },
                to: { y: 0, opacity: 1, ease: 'power2.out' },
              }
            case 'scatter':
              return {
                from: {
                  x: () => gsap.utils.random(-200, 200) * intensity,
                  y: () => gsap.utils.random(-200, 200) * intensity,
                  rotation: () => gsap.utils.random(-180, 180),
                  opacity: 0,
                },
                to: { x: 0, y: 0, rotation: 0, opacity: 1, ease: 'power3.out' },
              }
            case 'typewriter':
              return {
                from: { opacity: 0, display: 'none' },
                to: { opacity: 1, display: 'inline-block', ease: 'none' },
              }
            case 'glitch':
              return {
                from: {
                  x: () => gsap.utils.random(-10, 10),
                  opacity: 0,
                  skewX: () => gsap.utils.random(-20, 20),
                },
                to: { x: 0, opacity: 1, skewX: 0, ease: 'power2.out' },
              }
            case 'blur':
              return {
                from: { filter: 'blur(20px)', opacity: 0 },
                to: { filter: 'blur(0px)', opacity: 1, ease: 'power2.out' },
              }
            default:
              return {
                from: { opacity: 0, y: 20 },
                to: { opacity: 1, y: 0, ease: 'power2.out' },
              }
          }
        }

        const animProps = getAnimationProps()

        const scrollTriggerConfig = scrubbed
          ? {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 0.5,
            }
          : {
              trigger: sectionRef.current,
              start: 'top 80%',
            }

        if (style === 'wave' && !scrubbed) {
          // Wave animation with continuous sine wave
          const tl = gsap.timeline({
            scrollTrigger: scrollTriggerConfig,
          })

          tl.fromTo(elements, animProps.from, {
            ...animProps.to,
            duration: duration,
            stagger: staggerDelay ?? 0.03,
          })

          if (loop) {
            tl.to(
              elements,
              {
                y: (i) => Math.sin(i * 0.5) * 10 * intensity,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                stagger: 0.05,
              },
              '+=0.5'
            )
          }

          animation = tl
        } else {
          animation = gsap.fromTo(elements, animProps.from, {
            ...animProps.to,
            duration: scrubbed ? undefined : duration,
            stagger: scrubbed ? (staggerDelay ?? 0.03) * 10 : (staggerDelay ?? 0.03),
            scrollTrigger: scrollTriggerConfig,
            repeat: loop && !scrubbed ? -1 : 0,
            repeatDelay: loop ? 1 : 0,
          })
        }

        return () => {
          if (animation) animation.kill()
        }
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, style, splitBy, scrubbed, loop, intensity] }
  )

  if (!text) return null

  const splitItems = splitText()

  return (
    <section
      ref={sectionRef}
      className={cn(
        'container mx-auto px-4 overflow-hidden',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <p
        ref={textRef}
        className={cn(
          'font-heading font-bold leading-tight',
          textSizeClasses[textSize as keyof typeof textSizeClasses],
          textAlignClasses[textAlign as keyof typeof textAlignClasses],
        )}
        style={textColor ? { color: textColor } : undefined}
      >
        {splitItems.map((item) => (
          <span
            key={item.key}
            className={cn(
              'kinetic-item inline-block opacity-0',
              item.isHighlight && 'text-primary',
              'isSpace' in item && (item as { isSpace?: boolean }).isSpace && 'w-[0.25em]',
            )}
          >
            {'isSpace' in item && (item as { isSpace?: boolean }).isSpace ? '\u00A0' : item.text}
          </span>
        ))}
      </p>
    </section>
  )
}

export default KineticTypographyCore
