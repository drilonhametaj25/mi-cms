'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utilities/ui'
import type { Navigation, Page, Post } from '@/payload-types'

type NavItemData = NonNullable<Navigation['items']>[number]
type ChildItemData = NonNullable<NavItemData['children']>[number]

interface NavItemProps {
  item: NavItemData
  className?: string
  isMobile?: boolean
}

function getHref(link: NavItemData['link'] | ChildItemData['link']): string {
  if (!link) return '#'

  if (link.type === 'reference' && link.reference) {
    const reference = link.reference
    if ('relationTo' in reference && reference.value) {
      const doc = reference.value as Page | Post
      if (typeof doc === 'object' && doc.slug) {
        if (reference.relationTo === 'pages') {
          return doc.slug === 'home' ? '/' : `/${doc.slug}`
        }
        if (reference.relationTo === 'posts') {
          return `/blog/${doc.slug}`
        }
      }
    }
  }

  if (link.type === 'custom' && link.url) {
    return link.url
  }

  return '#'
}

export function NavItem({ item, className, isMobile = false }: NavItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const hasChildren = item.children && item.children.length > 0
  const href = getHref(item.link)
  const newTab = item.link?.newTab

  if (isMobile) {
    return (
      <div className="border-b border-border last:border-0">
        {hasChildren ? (
          <>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex w-full items-center justify-between py-4 text-lg font-medium"
            >
              {item.label}
              <ChevronDown
                className={cn(
                  'h-5 w-5 transition-transform duration-200',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
            {isOpen && (
              <div className="pb-4 pl-4">
                {item.children?.map((child, index) => (
                  <Link
                    key={index}
                    href={getHref(child.link)}
                    target={child.link?.newTab ? '_blank' : undefined}
                    rel={child.link?.newTab ? 'noopener noreferrer' : undefined}
                    className="block py-2 text-muted-foreground hover:text-foreground"
                  >
                    {child.label}
                    {child.description && (
                      <span className="block text-sm text-muted-foreground/70">
                        {child.description}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </>
        ) : (
          <Link
            href={href}
            target={newTab ? '_blank' : undefined}
            rel={newTab ? 'noopener noreferrer' : undefined}
            className="block py-4 text-lg font-medium"
          >
            {item.label}
          </Link>
        )}
      </div>
    )
  }

  return (
    <div
      className={cn('relative group', className)}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {hasChildren ? (
        <>
          <button className="flex items-center gap-1 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            {item.label}
            <ChevronDown
              className={cn(
                'h-4 w-4 transition-transform duration-200',
                isOpen && 'rotate-180'
              )}
            />
          </button>
          {isOpen && (
            <div className="absolute left-0 top-full pt-2 z-50">
              <div className="min-w-[200px] rounded-lg border bg-background p-2 shadow-lg">
                {item.children?.map((child, index) => (
                  <Link
                    key={index}
                    href={getHref(child.link)}
                    target={child.link?.newTab ? '_blank' : undefined}
                    rel={child.link?.newTab ? 'noopener noreferrer' : undefined}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                  >
                    <span className="font-medium">{child.label}</span>
                    {child.description && (
                      <span className="block text-xs text-muted-foreground mt-0.5">
                        {child.description}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <Link
          href={href}
          target={newTab ? '_blank' : undefined}
          rel={newTab ? 'noopener noreferrer' : undefined}
          className="py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
        >
          {item.label}
        </Link>
      )}
    </div>
  )
}

export default NavItem
