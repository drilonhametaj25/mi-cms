'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Category } from '@/payload-types'
import { cn } from '@/utilities/ui'

interface CategoryFilterProps {
  categories: Category[]
  activeSlug?: string
  showAll?: boolean
  variant?: 'pills' | 'list' | 'dropdown'
  className?: string
}

export function CategoryFilter({
  categories,
  activeSlug,
  showAll = true,
  variant = 'pills',
  className,
}: CategoryFilterProps) {
  const pathname = usePathname()
  const isAllActive = !activeSlug && pathname === '/blog'

  if (variant === 'list') {
    return (
      <div className={cn('space-y-1', className)}>
        {showAll && (
          <Link
            href="/blog"
            className={cn(
              'block px-3 py-2 rounded-md transition-colors',
              isAllActive
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-muted'
            )}
          >
            All Posts
          </Link>
        )}
        {categories.map((category) => {
          const isActive = activeSlug === category.slug
          return (
            <Link
              key={category.id}
              href={`/blog/category/${category.slug}`}
              className={cn(
                'block px-3 py-2 rounded-md transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted'
              )}
            >
              {category.title}
            </Link>
          )
        })}
      </div>
    )
  }

  if (variant === 'dropdown') {
    return (
      <select
        className={cn(
          'px-4 py-2 rounded-md border bg-card',
          className
        )}
        value={activeSlug || ''}
        onChange={(e) => {
          const value = e.target.value
          if (value) {
            window.location.href = `/blog/category/${value}`
          } else {
            window.location.href = '/blog'
          }
        }}
      >
        {showAll && <option value="">All Categories</option>}
        {categories.map((category) => (
          <option key={category.id} value={category.slug || ''}>
            {category.title}
          </option>
        ))}
      </select>
    )
  }

  // Default: pills variant
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {showAll && (
        <Link
          href="/blog"
          className={cn(
            'px-4 py-2 rounded-full border text-sm font-medium transition-colors',
            isAllActive
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-card hover:bg-muted'
          )}
        >
          All
        </Link>
      )}
      {categories.map((category) => {
        const isActive = activeSlug === category.slug
        return (
          <Link
            key={category.id}
            href={`/blog/category/${category.slug}`}
            className={cn(
              'px-4 py-2 rounded-full border text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-card hover:bg-muted'
            )}
          >
            {category.title}
          </Link>
        )
      })}
    </div>
  )
}

export default CategoryFilter
