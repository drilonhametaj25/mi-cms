'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { NavItem } from './NavItem'
import { cn } from '@/utilities/ui'
import type { Navigation, Header } from '@/payload-types'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  navigation?: Navigation | null
  navItems?: Header['navItems']
  cta?: Header['cta']
}

export function MobileMenu({ isOpen, onClose, navigation, navItems, cta }: MobileMenuProps) {
  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Use navigation items if available, otherwise fall back to legacy navItems
  const items = navigation?.items || []
  const legacyItems = navItems || []

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={onClose}
          />

          {/* Slide panel */}
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-[300px] max-w-[80vw] bg-background z-50 shadow-xl md:hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-lg font-semibold">Menu</span>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-md transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto p-4">
                {items.length > 0 ? (
                  items.map((item, index) => (
                    <div key={index} onClick={onClose}>
                      <NavItem item={item} isMobile />
                    </div>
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
                        className="block py-4 text-lg font-medium border-b border-border last:border-0"
                        onClick={onClose}
                      >
                        {item.link?.label}
                      </Link>
                    )
                  })
                )}
              </div>

              {/* CTA Button */}
              {cta?.enabled && cta.label && cta.link && (
                <div className="p-4 border-t">
                  <Link
                    href={cta.link}
                    onClick={onClose}
                    className={cn(
                      'block w-full text-center py-3 px-4 rounded-lg font-medium transition-colors',
                      cta.style === 'primary' && 'bg-primary text-primary-foreground hover:bg-primary/90',
                      cta.style === 'secondary' && 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
                      cta.style === 'outline' && 'border border-primary text-primary hover:bg-primary/10'
                    )}
                  >
                    {cta.label}
                  </Link>
                </div>
              )}
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
