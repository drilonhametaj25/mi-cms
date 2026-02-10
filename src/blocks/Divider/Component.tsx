import React from 'react'
import { cn } from '@/utilities/ui'
import type { DividerBlock as DividerBlockProps } from '@/payload-types'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const widthClasses = {
  full: 'w-full',
  threequarters: 'w-3/4',
  half: 'w-1/2',
  quarter: 'w-1/4',
}

const styleClasses = {
  line: 'border-solid',
  dashed: 'border-dashed',
  dotted: 'border-dotted',
  double: 'border-double border-t-4',
}

export const DividerBlock: React.FC<DividerBlockProps> = (props) => {
  const { style = 'line', width = 'full', color = 'border-gray-200', spacing } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'small'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'small'

  return (
    <div
      className={cn(
        'flex justify-center',
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      <hr
        className={cn(
          'border-t',
          widthClasses[width as keyof typeof widthClasses],
          styleClasses[style as keyof typeof styleClasses],
          color,
        )}
      />
    </div>
  )
}
