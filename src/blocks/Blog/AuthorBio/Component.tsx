import React from 'react'
import Image from 'next/image'
import type { AuthorBioBlock as AuthorBioBlockType, User, Media } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { Twitter, Linkedin, Github, Instagram, Globe, Mail } from 'lucide-react'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

type Props = AuthorBioBlockType & {
  className?: string
}

const socialIcons = {
  twitter: Twitter,
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  website: Globe,
}

export const AuthorBioBlock: React.FC<Props> = ({
  author: authorData,
  layout = 'horizontal',
  bio: customBio,
  showSocialLinks = true,
  socialLinks,
  spacing,
  className,
}) => {
  const author = authorData as User | undefined

  if (!author || typeof author === 'number') {
    return null
  }

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  // Get avatar - check if user has avatar field
  const avatar = (author as any).avatar as Media | undefined

  // Use custom bio or fall back to user bio if it exists
  const bioText = customBio || (author as any).bio || ''

  const links = socialLinks && socialLinks.length > 0 ? socialLinks : []

  if (layout === 'compact') {
    return (
      <section
        className={cn(
          'container',
          paddingTopClasses[paddingTop],
          paddingBottomClasses[paddingBottom],
          className
        )}
      >
        <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
          {/* Avatar */}
          <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted-foreground/20 flex-shrink-0">
            {avatar?.url ? (
              <Image
                src={avatar.url}
                alt={author.name || 'Author'}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-lg font-medium">
                {(author.name || author.email || 'A').charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">
              {author.name || 'Anonymous'}
            </p>
            {bioText && (
              <p className="text-sm text-muted-foreground truncate">
                {bioText}
              </p>
            )}
          </div>

          {/* Social Links */}
          {showSocialLinks && links.length > 0 && (
            <div className="flex gap-2">
              {links.map((link, index) => {
                const Icon = socialIcons[link.platform as keyof typeof socialIcons] || Globe
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={link.platform}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          )}
        </div>
      </section>
    )
  }

  if (layout === 'vertical') {
    return (
      <section
        className={cn(
          'container',
          paddingTopClasses[paddingTop],
          paddingBottomClasses[paddingBottom],
          className
        )}
      >
        <div className="max-w-sm mx-auto text-center p-6 bg-card border rounded-lg">
          {/* Avatar */}
          <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden bg-muted mb-4">
            {avatar?.url ? (
              <Image
                src={avatar.url}
                alt={author.name || 'Author'}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-3xl font-medium">
                {(author.name || author.email || 'A').charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Name */}
          <h3 className="text-xl font-semibold text-foreground mb-1">
            {author.name || 'Anonymous'}
          </h3>

          {/* Email */}
          <a
            href={`mailto:${author.email}`}
            className="text-sm text-muted-foreground hover:text-primary flex items-center justify-center gap-1 mb-4"
          >
            <Mail className="h-3 w-3" />
            {author.email}
          </a>

          {/* Bio */}
          {bioText && (
            <p className="text-muted-foreground mb-6">
              {bioText}
            </p>
          )}

          {/* Social Links */}
          {showSocialLinks && links.length > 0 && (
            <div className="flex justify-center gap-4">
              {links.map((link, index) => {
                const Icon = socialIcons[link.platform as keyof typeof socialIcons] || Globe
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted-foreground/20 transition-colors"
                    aria-label={link.platform}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          )}
        </div>
      </section>
    )
  }

  // Horizontal layout (default)
  return (
    <section
      className={cn(
        'container',
        paddingTopClasses[paddingTop],
        paddingBottomClasses[paddingBottom],
        className
      )}
    >
      <div className="flex flex-col sm:flex-row gap-6 p-6 bg-card border rounded-lg">
        {/* Avatar */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-muted flex-shrink-0 mx-auto sm:mx-0">
          {avatar?.url ? (
            <Image
              src={avatar.url}
              alt={author.name || 'Author'}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-2xl font-medium">
              {(author.name || author.email || 'A').charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-xl font-semibold text-foreground mb-1">
            {author.name || 'Anonymous'}
          </h3>

          <a
            href={`mailto:${author.email}`}
            className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-3"
          >
            <Mail className="h-3 w-3" />
            {author.email}
          </a>

          {bioText && (
            <p className="text-muted-foreground mb-4">
              {bioText}
            </p>
          )}

          {/* Social Links */}
          {showSocialLinks && links.length > 0 && (
            <div className="flex justify-center sm:justify-start gap-3">
              {links.map((link, index) => {
                const Icon = socialIcons[link.platform as keyof typeof socialIcons] || Globe
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted-foreground/20 transition-colors"
                    aria-label={link.platform}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
