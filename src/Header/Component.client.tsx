'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'

import type { Header, Navigation, Media } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { DesktopNav } from '@/components/layout/DesktopNav'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { cn } from '@/utilities/ui'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const [theme, setTheme] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    setMobileMenuOpen(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  const navigation = data.navigation as Navigation | null
  const logo = data.logo as Media | null
  const logoHeight = data.logoHeight || 40
  const { cta, transparentMode, sticky } = data

  return (
    <>
      <header
        className={cn(
          'relative z-20',
          sticky && 'sticky top-0',
          transparentMode && 'bg-transparent',
          !transparentMode && 'bg-background border-b'
        )}
        {...(theme ? { 'data-theme': theme } : {})}
      >
        <div className="container">
          <div className="py-4 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              {logo?.url ? (
                <Image
                  src={logo.url}
                  alt={logo.alt || 'Logo'}
                  width={logoHeight * 2.5}
                  height={logoHeight}
                  className="dark:invert-0"
                  priority
                />
              ) : (
                <Logo loading="eager" priority="high" className="invert dark:invert-0" />
              )}
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <DesktopNav navigation={navigation} navItems={data.navItems} />

              {/* CTA Button */}
              {cta?.enabled && cta.label && cta.link && (
                <Link
                  href={cta.link}
                  className={cn(
                    'px-4 py-2 rounded-lg font-medium transition-colors text-sm',
                    cta.style === 'primary' && 'bg-primary text-primary-foreground hover:bg-primary/90',
                    cta.style === 'secondary' && 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
                    cta.style === 'outline' && 'border border-primary text-primary hover:bg-primary/10'
                  )}
                >
                  {cta.label}
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 hover:bg-muted rounded-md transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navigation={navigation}
        navItems={data.navItems}
        cta={cta}
      />
    </>
  )
}
