'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import { Twitter, Facebook, Linkedin, Link as LinkIcon, Mail } from 'lucide-react'

interface ShareButtonsProps {
  url: string
  title: string
  description?: string
  className?: string
  variant?: 'default' | 'compact'
}

export function ShareButtons({
  url,
  title,
  description,
  className,
  variant = 'default',
}: ShareButtonsProps) {
  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)
  const encodedDescription = encodeURIComponent(description || '')

  const shareLinks = [
    {
      name: 'Twitter',
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      color: 'hover:bg-[#1DA1F2] hover:text-white',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      color: 'hover:bg-[#1877F2] hover:text-white',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}&summary=${encodedDescription}`,
      color: 'hover:bg-[#0A66C2] hover:text-white',
    },
    {
      name: 'Email',
      icon: Mail,
      href: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`,
      color: 'hover:bg-gray-600 hover:text-white',
    },
  ]

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      // Could add toast notification here
    } catch {
      console.error('Failed to copy link')
    }
  }

  const isCompact = variant === 'compact'

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {!isCompact && (
        <span className="text-sm font-medium text-muted-foreground mr-2">Share:</span>
      )}
      {shareLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${link.name}`}
          className={cn(
            'flex items-center justify-center rounded-full border bg-card transition-colors',
            isCompact ? 'w-8 h-8' : 'w-10 h-10',
            link.color
          )}
        >
          <link.icon className={cn(isCompact ? 'w-4 h-4' : 'w-5 h-5')} />
        </a>
      ))}
      <button
        onClick={handleCopyLink}
        aria-label="Copy link"
        className={cn(
          'flex items-center justify-center rounded-full border bg-card transition-colors hover:bg-primary hover:text-primary-foreground',
          isCompact ? 'w-8 h-8' : 'w-10 h-10'
        )}
      >
        <LinkIcon className={cn(isCompact ? 'w-4 h-4' : 'w-5 h-5')} />
      </button>
    </div>
  )
}

export default ShareButtons
