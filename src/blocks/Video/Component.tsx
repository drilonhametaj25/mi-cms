'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import type { VideoBlock as VideoBlockProps, Media } from '@/payload-types'
import { FadeIn } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '9:16': 'aspect-[9/16]',
}

function getYouTubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

function getVimeoId(url: string): string | null {
  const regExp = /vimeo\.com\/(\d+)/
  const match = url.match(regExp)
  return match ? match[1] : null
}

export const VideoBlock: React.FC<VideoBlockProps> = (props) => {
  const {
    source = 'youtube',
    url,
    poster,
    title,
    autoplay = false,
    loop = false,
    muted = false,
    controls = true,
    aspectRatio = '16:9',
    spacing,
    animationConfig,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  const posterImage = poster as Media | undefined

  if (!url) return null

  const renderVideo = () => {
    if (source === 'youtube') {
      const videoId = getYouTubeId(url)
      if (!videoId) return <p>Invalid YouTube URL</p>

      const params = new URLSearchParams({
        autoplay: autoplay ? '1' : '0',
        loop: loop ? '1' : '0',
        mute: muted ? '1' : '0',
        controls: controls ? '1' : '0',
        rel: '0',
      })

      return (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?${params.toString()}`}
          title={title || 'YouTube video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      )
    }

    if (source === 'vimeo') {
      const videoId = getVimeoId(url)
      if (!videoId) return <p>Invalid Vimeo URL</p>

      const params = new URLSearchParams({
        autoplay: autoplay ? '1' : '0',
        loop: loop ? '1' : '0',
        muted: muted ? '1' : '0',
      })

      return (
        <iframe
          src={`https://player.vimeo.com/video/${videoId}?${params.toString()}`}
          title={title || 'Vimeo video'}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      )
    }

    // Self-hosted video
    return (
      <video
        src={url}
        poster={posterImage?.url || undefined}
        autoPlay={autoplay ?? false}
        loop={loop ?? false}
        muted={muted ?? false}
        controls={controls ?? true}
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    )
  }

  const content = (
    <div className="container mx-auto px-4">
      {title && (
        <h2 className="mb-6 font-heading text-2xl font-bold md:text-3xl">{title}</h2>
      )}
      <div
        className={cn(
          'relative overflow-hidden rounded-lg bg-gray-900',
          aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
        )}
      >
        {renderVideo()}
      </div>
    </div>
  )

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {isAnimationEnabled ? <FadeIn direction="up">{content}</FadeIn> : content}
    </section>
  )
}
