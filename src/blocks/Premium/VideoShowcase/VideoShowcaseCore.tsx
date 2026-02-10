'use client'

import React, { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { VideoShowcaseBlock as VideoShowcaseBlockProps, Media } from '@/payload-types'
import { useGSAP, gsap, usePrefersReducedMotion } from '@/lib/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import { getIntensityMultiplier } from '@/fields/premiumAnimationConfig'
import { CMSLink } from '@/components/Link'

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

const overlayClasses = {
  none: '',
  gradient: 'bg-gradient-to-t from-black/60 via-transparent to-transparent',
  dark: 'bg-black/40',
  blur: 'backdrop-blur-sm bg-white/10',
}

const VideoShowcaseCore: React.FC<VideoShowcaseBlockProps> = (props) => {
  const {
    videoSource,
    video,
    videoUrl,
    poster,
    title,
    description,
    playOn = 'click',
    showProgress = true,
    loop = false,
    muted = true,
    showControls = false,
    aspectRatio = '16:9',
    maxWidth = 'large',
    overlayStyle = 'gradient',
    playButtonStyle = 'circle',
    cta,
    spacing,
    anim,
  } = props

  const sectionRef = useRef<HTMLElement>(null)
  const videoContainerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  const reducedMotion = usePrefersReducedMotion()
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const posterImg = poster as Media | undefined
  const videoMedia = video as Media | undefined

  const intensity = getIntensityMultiplier(
    (anim?.intensity as 'subtle' | 'medium' | 'dramatic') ?? 'medium'
  )

  const getVideoSrc = () => {
    if (videoSource === 'upload' && videoMedia?.url) {
      return videoMedia.url
    }
    return videoUrl || ''
  }

  const isEmbed = videoSource === 'youtube' || videoSource === 'vimeo'

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || isEmbed) return

      const ctx = gsap.context(() => {
        const video = videoRef.current
        const container = videoContainerRef.current

        if (!video || !container) return

        // Entrance animation
        gsap.fromTo(
          container,
          { y: 50 * intensity, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
          }
        )

        if (playOn === 'scroll') {
          // Scroll-scrubbed video playback
          const scrollTrigger = {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 0.5,
            onUpdate: (self: { progress: number }) => {
              if (video.duration) {
                video.currentTime = self.progress * video.duration
                setProgress(self.progress * 100)
              }
            },
          }

          gsap.to({}, { scrollTrigger })
        } else if (playOn === 'auto') {
          // Auto-play when in view
          gsap.to({}, {
            scrollTrigger: {
              trigger: container,
              start: 'top 60%',
              end: 'bottom 40%',
              onEnter: () => {
                video.play()
                setIsPlaying(true)
              },
              onLeave: () => {
                video.pause()
                setIsPlaying(false)
              },
              onEnterBack: () => {
                video.play()
                setIsPlaying(true)
              },
              onLeaveBack: () => {
                video.pause()
                setIsPlaying(false)
              },
            },
          })
        }
      }, sectionRef)

      return () => ctx.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, playOn, isEmbed, intensity] }
  )

  // Hover play
  const handleMouseEnter = () => {
    if (playOn === 'hover' && videoRef.current) {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const handleMouseLeave = () => {
    if (playOn === 'hover' && videoRef.current) {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  // Click play
  const handleClick = () => {
    if (playOn !== 'click' || !videoRef.current) return

    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)

      // Fade out overlay
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        })
      }
    }
  }

  // Update progress for non-scroll playback
  useEffect(() => {
    if (playOn === 'scroll' || !videoRef.current) return

    const video = videoRef.current

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100)
      }
    }

    video.addEventListener('timeupdate', handleTimeUpdate)
    return () => video.removeEventListener('timeupdate', handleTimeUpdate)
  }, [playOn])

  const renderPlayButton = () => {
    if (playOn !== 'click' || isPlaying) return null

    const buttonStyles = {
      circle: 'w-20 h-20 rounded-full',
      rounded: 'px-8 py-4 rounded-lg',
      minimal: 'w-12 h-12 rounded-full',
      large: 'w-28 h-28 rounded-full',
    }

    return (
      <button
        onClick={handleClick}
        className={cn(
          'absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white/90 text-gray-900 shadow-2xl transition-transform hover:scale-110',
          buttonStyles[playButtonStyle as keyof typeof buttonStyles],
        )}
        aria-label="Play video"
      >
        <svg
          className={cn(
            'fill-current',
            playButtonStyle === 'minimal' ? 'h-4 w-4' : 'h-8 w-8',
          )}
          viewBox="0 0 24 24"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </button>
    )
  }

  return (
    <section
      ref={sectionRef}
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
          ref={videoContainerRef}
          className={cn(
            'group relative cursor-pointer overflow-hidden rounded-xl opacity-0',
            aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
          )}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={playOn === 'click' ? handleClick : undefined}
        >
          {isEmbed ? (
            <iframe
              src={getVideoSrc()}
              className="absolute inset-0 h-full w-full"
              allowFullScreen
            />
          ) : (
            <>
              <video
                ref={videoRef}
                src={getVideoSrc()}
                poster={posterImg?.url ?? undefined}
                controls={(showControls ?? false) && isPlaying}
                loop={loop ?? false}
                muted={muted ?? true}
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Overlay */}
              <div
                ref={overlayRef}
                className={cn(
                  'pointer-events-none absolute inset-0 z-10 transition-opacity',
                  overlayClasses[overlayStyle as keyof typeof overlayClasses],
                  isPlaying && overlayStyle !== 'none' && 'opacity-0',
                )}
              />

              {/* Poster overlay */}
              {posterImg?.url && !isPlaying && (
                <div className="absolute inset-0 z-5">
                  <Image
                    src={posterImg.url}
                    alt={posterImg.alt || ''}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {renderPlayButton()}

              {/* Progress bar */}
              {showProgress && playOn === 'scroll' && (
                <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-white/20">
                  <div
                    ref={progressRef}
                    className="h-full bg-primary transition-none"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </>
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

export default VideoShowcaseCore
