'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import type { TableBlock as TableBlockProps } from '@/payload-types'
import { FadeIn } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

const alignClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

export const TableBlock: React.FC<TableBlockProps> = (props) => {
  const {
    title,
    caption,
    headers,
    rows,
    striped = true,
    bordered = false,
    compact = false,
    spacing,
    animationConfig,
  } = props

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!headers || headers.length === 0 || !rows || rows.length === 0) return null

  const content = (
    <div className="container mx-auto px-4">
      {title && (
        <h2 className="mb-6 font-heading text-2xl font-bold md:text-3xl">{title}</h2>
      )}

      <div className="overflow-x-auto">
        <table
          className={cn(
            'w-full',
            bordered && 'border border-gray-200 dark:border-gray-700',
          )}
        >
          <thead>
            <tr className="border-b-2 border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
              {headers.map((header, index) => (
                <th
                  key={index}
                  className={cn(
                    'font-semibold',
                    compact ? 'px-3 py-2' : 'px-4 py-3',
                    alignClasses[header.align as keyof typeof alignClasses] || 'text-left',
                    bordered && 'border border-gray-200 dark:border-gray-700',
                  )}
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={cn(
                  'border-b border-gray-200 dark:border-gray-700',
                  striped && rowIndex % 2 === 1 && 'bg-gray-50 dark:bg-gray-800/50',
                )}
              >
                {row.cells?.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={cn(
                      compact ? 'px-3 py-2' : 'px-4 py-3',
                      headers[cellIndex]?.align &&
                        alignClasses[headers[cellIndex].align as keyof typeof alignClasses],
                      bordered && 'border border-gray-200 dark:border-gray-700',
                    )}
                  >
                    {cell.value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {caption && (
        <p className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">{caption}</p>
      )}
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
