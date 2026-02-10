import React from 'react'
import { cn } from '@/utilities/ui'
import type { SpacerBlock as SpacerBlockProps } from '@/payload-types'

const heightClasses = {
  xs: 'h-4',
  small: 'h-8',
  medium: 'h-16',
  large: 'h-24',
  xlarge: 'h-32',
  xxlarge: 'h-48',
}

export const SpacerBlock: React.FC<SpacerBlockProps> = (props) => {
  const { heightDesktop = 'medium', heightTablet, heightMobile } = props

  const desktopClass = heightClasses[heightDesktop as keyof typeof heightClasses] || 'h-16'
  const tabletClass = heightTablet
    ? heightClasses[heightTablet as keyof typeof heightClasses]
    : null
  const mobileClass = heightMobile
    ? heightClasses[heightMobile as keyof typeof heightClasses]
    : null

  return (
    <div
      className={cn(
        // Mobile first
        mobileClass || tabletClass || desktopClass,
        // Tablet override
        tabletClass && `md:${tabletClass}`,
        // Desktop override
        `lg:${desktopClass}`,
      )}
      aria-hidden="true"
    />
  )
}
