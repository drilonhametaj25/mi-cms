'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import type { ScrollProgressBlock as ScrollProgressBlockProps } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'

const ScrollProgressCore = dynamic(() => import('./ScrollProgressCore'), {
  ssr: false,
})

// Static fallback (hidden - no progress shown without JS)
const ScrollProgressFallback: React.FC<ScrollProgressBlockProps> = () => {
  return null
}

export const ScrollProgressBlock: React.FC<ScrollProgressBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <ScrollProgressFallback {...props} />
  }

  return <ScrollProgressCore {...props} />
}
