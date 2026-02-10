'use client'

import Link from 'next/link'
import React from 'react'
import { ChevronRight, Home } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href: string
  current: boolean
}

interface BreadcrumbsProps {
  slug: string
  title?: string
  className?: string
}

function slugToLabel(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ slug, title, className = '' }) => {
  // Build breadcrumb items from slug
  const items: BreadcrumbItem[] = [
    {
      label: 'Home',
      href: '/',
      current: false,
    },
  ]

  // Handle home page
  if (slug === 'home' || slug === '') {
    return null // Don't show breadcrumbs on home page
  }

  // Parse slug segments
  const segments = slug.split('/')
  let currentPath = ''

  segments.forEach((segment, index) => {
    currentPath += `/${segment}`
    const isLast = index === segments.length - 1

    items.push({
      label: isLast && title ? title : slugToLabel(segment),
      href: currentPath,
      current: isLast,
    })
  })

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: items.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.label,
              item: item.current ? undefined : `${process.env.NEXT_PUBLIC_SERVER_URL || ''}${item.href}`,
            })),
          }),
        }}
      />

      {/* Visual Breadcrumbs */}
      <nav aria-label="Breadcrumb" className={`container py-4 ${className}`}>
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          {items.map((item, index) => (
            <li key={item.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="mx-2 h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
              )}

              {item.current ? (
                <span
                  className="font-medium text-foreground"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {index === 0 && <Home className="h-4 w-4" aria-hidden="true" />}
                  <span>{item.label}</span>
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
