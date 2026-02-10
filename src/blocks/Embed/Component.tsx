import React from 'react'
import { cn } from '@/utilities/ui'
import type { EmbedBlock as EmbedBlockProps } from '@/payload-types'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const aspectRatioClasses = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '21:9': 'aspect-[21/9]',
}

export const EmbedBlock: React.FC<EmbedBlockProps> = (props) => {
  const { url, title, aspectRatio = '16:9', allowFullscreen = true, spacing } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  if (!url) return null

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <div className="container mx-auto px-4">
        <div
          className={cn(
            'relative overflow-hidden rounded-lg',
            aspectRatioClasses[aspectRatio as keyof typeof aspectRatioClasses],
          )}
        >
          <iframe
            src={url}
            title={title || 'Embedded content'}
            allowFullScreen={allowFullscreen ?? true}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
