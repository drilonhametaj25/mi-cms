'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import { FadeIn, SlideIn, ScaleIn, StaggerChildren } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

interface AnimationConfig {
  enabled?: boolean | null
  preset?: string | null
  duration?: number | null
  delay?: number | null
}

interface SpacingConfig {
  paddingTop?: SpacingSize | null
  paddingBottom?: SpacingSize | null
}

interface BlockWrapperProps {
  children: React.ReactNode
  className?: string
  animationConfig?: AnimationConfig | null
  spacing?: SpacingConfig | null
  as?: 'section' | 'div' | 'article'
  container?: boolean
}

export const BlockWrapper: React.FC<BlockWrapperProps> = ({
  children,
  className,
  animationConfig,
  spacing,
  as: Component = 'section',
  container = true,
}) => {
  const paddingTop = spacing?.paddingTop ?? 'medium'
  const paddingBottom = spacing?.paddingBottom ?? 'medium'
  const preset = animationConfig?.preset ?? 'fadeInUp'
  const enabled = animationConfig?.enabled !== false
  const duration = animationConfig?.duration ?? 0.8
  const delay = animationConfig?.delay ?? 0

  const wrapperClasses = cn(
    paddingTopClasses[paddingTop as SpacingSize] || '',
    paddingBottomClasses[paddingBottom as SpacingSize] || '',
    className,
  )

  const content = container ? <div className="container mx-auto px-4">{children}</div> : children

  // If animation is disabled, render without wrapper
  if (!enabled || preset === 'none') {
    return <Component className={wrapperClasses}>{content}</Component>
  }

  // Map preset to animation component
  const getAnimationWrapper = () => {
    switch (preset) {
      case 'fadeIn':
        return (
          <FadeIn direction="none" duration={duration} delay={delay}>
            {content}
          </FadeIn>
        )
      case 'fadeInUp':
        return (
          <FadeIn direction="up" duration={duration} delay={delay}>
            {content}
          </FadeIn>
        )
      case 'fadeInDown':
        return (
          <FadeIn direction="down" duration={duration} delay={delay}>
            {content}
          </FadeIn>
        )
      case 'fadeInLeft':
        return (
          <FadeIn direction="left" duration={duration} delay={delay}>
            {content}
          </FadeIn>
        )
      case 'fadeInRight':
        return (
          <FadeIn direction="right" duration={duration} delay={delay}>
            {content}
          </FadeIn>
        )
      case 'scaleIn':
        return (
          <ScaleIn duration={duration} delay={delay}>
            {content}
          </ScaleIn>
        )
      case 'slideInUp':
        return (
          <SlideIn direction="up" duration={duration} delay={delay}>
            {content}
          </SlideIn>
        )
      case 'slideInDown':
        return (
          <SlideIn direction="down" duration={duration} delay={delay}>
            {content}
          </SlideIn>
        )
      case 'slideInLeft':
        return (
          <SlideIn direction="left" duration={duration} delay={delay}>
            {content}
          </SlideIn>
        )
      case 'slideInRight':
        return (
          <SlideIn direction="right" duration={duration} delay={delay}>
            {content}
          </SlideIn>
        )
      case 'stagger':
        return (
          <StaggerChildren stagger={0.1} delay={delay}>
            {content}
          </StaggerChildren>
        )
      default:
        return (
          <FadeIn direction="up" duration={duration} delay={delay}>
            {content}
          </FadeIn>
        )
    }
  }

  return <Component className={wrapperClasses}>{getAnimationWrapper()}</Component>
}
