'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { VideoShowcaseBlock as VideoShowcaseBlockProps, Media } from '@/payload-types'
import { usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { CMSLink } from '@/components/Link'

const VideoShowcaseCore = dynamic(() => import('./VideoShowcaseCore'), {
  ssr: false,
})

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '21:9': 'aspect-[21/9]',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '9:16': 'aspect-[9/16]',
}

const maxWidthClasses = {
  full: 'w-full',
  large: 'max-w-[1200px]',
  medium: 'max-w-[800px]',
}

// Static fallback
const VideoShowcaseFallback: React.FC<VideoShowcaseBlockProps> = (props) => {
  const {
    videoSource,
    video,
    videoUrl,
    poster,
    title,
    description,
    aspectRatio = '16:9',
    maxWidth = 'large',
    showControls = false,
    loop = false,
    muted = true,
    cta,
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const posterImg = poster as Media | undefined
  const videoMedia = video as Media | undefined

  const getVideoSrc = () => {
    if (videoSource === 'upload' && videoMedia?.url) {
      return videoMedia.url
    }
    return videoUrl || ''
  }

  const isEmbed = videoSource === 'youtube' || videoSource === 'vimeo'

  return (
    <section
      className={cn(
        'container mx-auto px-4',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <div className={cn('mx-auto', maxWidthClasses[maxWidth as keyof typeof maxWidthClasses])}>
        {(title || description) && (
          <div className="mb-8 text-center">
            {title && (
              <h2 className="font-heading text-3xl font-bold md:text-4xl">{title}</h2>
            )}
            {description && (
              <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{description}</p>
            )}
          </div>
        )}

        <div
          className={cn(
            'relative overflow-hidden rounded-xl',
            aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
          )}
        >
          {isEmbed ? (
            <iframe
              src={getVideoSrc()}
              className="absolute inset-0 h-full w-full"
              allowFullScreen
            />
          ) : (
            <video
              src={getVideoSrc()}
              poster={posterImg?.url ?? undefined}
              controls={showControls ?? false}
              loop={loop ?? false}
              muted={muted ?? true}
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>

        {cta?.[0]?.link?.url && (
          <div className="mt-8 text-center">
            <CMSLink {...cta[0].link} />
          </div>
        )}
      </div>
    </section>
  )
}

export const VideoShowcaseBlock: React.FC<VideoShowcaseBlockProps> = (props) => {
  const reducedMotion = usePrefersReducedMotion()
  const isAnimationEnabled = props.anim?.enabled !== false

  if (reducedMotion || !isAnimationEnabled) {
    return <VideoShowcaseFallback {...props} />
  }

  return <VideoShowcaseCore {...props} />
}
