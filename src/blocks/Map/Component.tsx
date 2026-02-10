import React from 'react'
import { cn } from '@/utilities/ui'
import type { MapBlock as MapBlockProps } from '@/payload-types'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const heightClasses = {
  small: 'h-[300px]',
  medium: 'h-[450px]',
  large: 'h-[600px]',
  full: 'h-screen',
}

export const MapBlock: React.FC<MapBlockProps> = (props) => {
  const {
    title,
    latitude,
    longitude,
    zoom = 14,
    height = 'medium',
    style = 'roadmap',
    marker = true,
    address,
    spacing,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  if (!latitude || !longitude) return null

  // Build Google Maps embed URL
  const embedUrl = marker
    ? `https://maps.google.com/maps?q=${latitude},${longitude}&z=${zoom}&output=embed`
    : `https://maps.google.com/maps?ll=${latitude},${longitude}&z=${zoom}&output=embed`

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <div className="container mx-auto px-4">
        {title && (
          <h2 className="mb-6 font-heading text-2xl font-bold md:text-3xl">{title}</h2>
        )}

        <div
          className={cn(
            'relative overflow-hidden rounded-lg',
            heightClasses[height as keyof typeof heightClasses],
          )}
        >
          <iframe
            src={embedUrl}
            title={title || 'Map location'}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        {address && (
          <div className="mt-4 text-center text-gray-600 dark:text-gray-400">
            <p className="whitespace-pre-line">{address}</p>
          </div>
        )}
      </div>
    </section>
  )
}
