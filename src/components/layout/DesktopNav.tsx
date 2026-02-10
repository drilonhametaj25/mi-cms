'use client'

import React from 'react'
import Link from 'next/link'
import { NavItem } from './NavItem'
import { cn } from '@/utilities/ui'
import type { Navigation, Header } from '@/payload-types'

interface DesktopNavProps {
  navigation?: Navigation | null
  navItems?: Header['navItems']
  className?: string
}

export function DesktopNav({ navigation, navItems, className }: DesktopNavProps) {
  // Use navigation items if available, otherwise fall back to legacy navItems
  const items = navigation?.items || []
  const legacyItems = navItems || []

  return (
    <nav className={cn('hidden md:flex items-center gap-6', className)}>
      {items.length > 0 ? (
        items.map((item, index) => (
          <NavItem key={index} item={item} />
        ))
      ) : (
        legacyItems.map((item, index) => {
          const href = item.link?.type === 'custom'
            ? item.link.url || '#'
            : item.link?.reference
              ? typeof item.link.reference.value === 'object'
                ? `/${(item.link.reference.value as { slug?: string }).slug || ''}`
                : '#'
              : '#'

          return (
            <Link
              key={index}
              href={href}
              target={item.link?.newTab ? '_blank' : undefined}
              rel={item.link?.newTab ? 'noopener noreferrer' : undefined}
              className="py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              {item.link?.label}
            </Link>
          )
        })
      )}
    </nav>
  )
}

export default DesktopNav
