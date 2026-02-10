'use client'

import React, { useRef, useState, useEffect } from 'react'
import { cn } from '@/utilities/ui'
import type { ScrollProgressBlock as ScrollProgressBlockProps } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'

const sizeConfig = {
  bar: {
    small: 'h-1',
    medium: 'h-2',
    large: 'h-3',
  },
  circle: {
    small: { size: 40, stroke: 3 },
    medium: { size: 60, stroke: 4 },
    large: { size: 80, stroke: 5 },
  },
  line: {
    small: 'w-1',
    medium: 'w-1.5',
    large: 'w-2',
  },
  dots: {
    small: 'h-2 w-2',
    medium: 'h-3 w-3',
    large: 'h-4 w-4',
  },
  percentage: {
    small: 'text-sm',
    medium: 'text-lg',
    large: 'text-2xl',
  },
}

const ScrollProgressCore: React.FC<ScrollProgressBlockProps> = (props) => {
  const {
    style = 'bar',
    position = 'top',
    color = '#3b82f6',
    backgroundColor = 'rgba(0,0,0,0.1)',
    size = 'medium',
    trackElement = 'page',
    milestones,
    showOnMobile = true,
    hideWhenComplete = false,
    animateOnLoad = true,
    anim,
  } = props

  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const circleRef = useRef<SVGCircleElement>(null)

  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [activeMilestones, setActiveMilestones] = useState<Set<number>>(new Set())

  const reducedMotion = usePrefersReducedMotion()

  // Calculate scroll progress
  useEffect(() => {
    const updateProgress = () => {
      let scrollProgress = 0

      if (trackElement === 'page') {
        const scrollTop = window.scrollY
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      } else if (trackElement === 'section' || trackElement === 'next') {
        // Find the target section
        const section = containerRef.current?.closest('section')
        if (section) {
          const rect = section.getBoundingClientRect()
          const sectionProgress = 1 - rect.bottom / (rect.height + window.innerHeight)
          scrollProgress = Math.max(0, Math.min(100, sectionProgress * 100))
        }
      }

      setProgress(scrollProgress)

      // Update active milestones
      if (milestones && milestones.length > 0) {
        const newActive = new Set<number>()
        milestones.forEach((m, i) => {
          if (scrollProgress >= (m.position || 0)) {
            newActive.add(i)
          }
        })
        setActiveMilestones(newActive)
      }

      // Hide when complete
      if (hideWhenComplete) {
        setIsVisible(scrollProgress < 99)
      }
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()

    return () => window.removeEventListener('scroll', updateProgress)
  }, [trackElement, hideWhenComplete, milestones])

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return

      const ctx = gsap.context(() => {
        if (animateOnLoad) {
          gsap.fromTo(
            containerRef.current,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out', delay: 0.5 }
          )
        }
      }, containerRef)

      return () => ctx.revert()
    },
    { dependencies: [reducedMotion, animateOnLoad] }
  )

  // Position classes
  const positionClasses = {
    top: 'fixed top-0 left-0 right-0 z-50',
    bottom: 'fixed bottom-0 left-0 right-0 z-50',
    left: 'fixed left-0 top-0 bottom-0 z-50',
    right: 'fixed right-0 top-0 bottom-0 z-50',
    floating: 'fixed bottom-6 right-6 z-50',
  }

  if (!isVisible) return null

  const renderBar = () => (
    <div
      className={cn(
        'w-full',
        sizeConfig.bar[size as keyof typeof sizeConfig.bar],
      )}
      style={{ backgroundColor: backgroundColor ?? undefined }}
    >
      <div
        ref={progressRef}
        className={cn('h-full transition-[width] duration-100 ease-out', sizeConfig.bar[size as keyof typeof sizeConfig.bar])}
        style={{ width: `${progress}%`, backgroundColor: color ?? undefined }}
      />
      {milestones?.map((m, i) => (
        <div
          key={i}
          className={cn(
            'absolute top-0 h-full w-0.5 transition-opacity',
            activeMilestones.has(i) ? 'opacity-100' : 'opacity-50',
          )}
          style={{
            left: `${m.position}%`,
            backgroundColor: m.color ?? color ?? undefined,
          }}
          title={m.label || undefined}
        />
      ))}
    </div>
  )

  const renderCircle = () => {
    const config = sizeConfig.circle[size as keyof typeof sizeConfig.circle]
    const radius = (config.size - config.stroke) / 2
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (progress / 100) * circumference

    return (
      <div className="relative" style={{ width: config.size, height: config.size }}>
        <svg className="rotate-[-90deg]" width={config.size} height={config.size}>
          <circle
            cx={config.size / 2}
            cy={config.size / 2}
            r={radius}
            fill="none"
            stroke={backgroundColor ?? undefined}
            strokeWidth={config.stroke}
          />
          <circle
            ref={circleRef}
            cx={config.size / 2}
            cy={config.size / 2}
            r={radius}
            fill="none"
            stroke={color ?? undefined}
            strokeWidth={config.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-100 ease-out"
          />
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center font-bold"
          style={{ color: color ?? undefined, fontSize: config.size * 0.25 }}
        >
          {Math.round(progress)}%
        </span>
      </div>
    )
  }

  const renderDots = () => {
    const dotCount = milestones?.length || 5
    const positions = milestones?.map((m) => m.position || 0) || [0, 25, 50, 75, 100]

    return (
      <div className="flex items-center gap-3">
        {positions.map((pos, i) => (
          <div
            key={i}
            className={cn(
              'rounded-full transition-all duration-300',
              sizeConfig.dots[size as keyof typeof sizeConfig.dots],
              progress >= pos ? 'scale-125' : 'scale-100 opacity-50',
            )}
            style={{
              backgroundColor: progress >= pos ? (milestones?.[i]?.color ?? color ?? undefined) : (backgroundColor ?? undefined),
            }}
            title={milestones?.[i]?.label || undefined}
          />
        ))}
      </div>
    )
  }

  const renderLine = () => (
    <div
      className={cn(
        'h-full',
        sizeConfig.line[size as keyof typeof sizeConfig.line],
      )}
      style={{ backgroundColor: backgroundColor ?? undefined }}
    >
      <div
        className={cn(
          'transition-[height] duration-100 ease-out',
          sizeConfig.line[size as keyof typeof sizeConfig.line],
        )}
        style={{ height: `${progress}%`, backgroundColor: color ?? undefined }}
      />
      {milestones?.map((m, i) => (
        <div
          key={i}
          className={cn(
            'absolute left-0 h-0.5 w-full transition-opacity',
            activeMilestones.has(i) ? 'opacity-100' : 'opacity-50',
          )}
          style={{
            top: `${m.position}%`,
            backgroundColor: m.color ?? color ?? undefined,
          }}
          title={m.label || undefined}
        />
      ))}
    </div>
  )

  const renderPercentage = () => (
    <div
      className={cn(
        'rounded-lg bg-white/90 px-3 py-2 font-bold shadow-lg backdrop-blur-sm dark:bg-gray-800/90',
        sizeConfig.percentage[size as keyof typeof sizeConfig.percentage],
      )}
      style={{ color: color ?? undefined }}
    >
      {Math.round(progress)}%
    </div>
  )

  const renderProgress = () => {
    switch (style) {
      case 'bar':
        return renderBar()
      case 'circle':
        return renderCircle()
      case 'dots':
        return renderDots()
      case 'line':
        return renderLine()
      case 'percentage':
        return renderPercentage()
      default:
        return renderBar()
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        positionClasses[position as keyof typeof positionClasses],
        !showOnMobile && 'hidden md:block',
        position === 'floating' && 'rounded-full shadow-lg',
        (position === 'left' || position === 'right') && 'flex items-stretch',
      )}
    >
      {renderProgress()}
    </div>
  )
}

export default ScrollProgressCore
