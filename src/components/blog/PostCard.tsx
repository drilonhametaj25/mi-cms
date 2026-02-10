import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import type { Post, Media, Category, User } from '@/payload-types'
import { formatDistanceToNow } from 'date-fns'

interface PostCardProps {
  post: Post
  variant?: 'default' | 'horizontal' | 'compact'
  showExcerpt?: boolean
  showCategory?: boolean
  showAuthor?: boolean
  showDate?: boolean
  showReadTime?: boolean
  className?: string
}

export function PostCard({
  post,
  variant = 'default',
  showExcerpt = true,
  showCategory = true,
  showAuthor = true,
  showDate = true,
  showReadTime = true,
  className,
}: PostCardProps) {
  const heroImage = post.heroImage as Media | undefined
  const categories = post.categories as Category[] | undefined
  const firstCategory = categories?.[0]
  const author = post.populatedAuthors?.[0] || (post.authors?.[0] as User | undefined)

  const isHorizontal = variant === 'horizontal'
  const isCompact = variant === 'compact'

  return (
    <article
      className={cn(
        'group bg-card rounded-lg border overflow-hidden transition-shadow hover:shadow-md',
        isHorizontal && 'flex flex-col sm:flex-row',
        className
      )}
    >
      {/* Image */}
      <Link
        href={`/blog/${post.slug}`}
        className={cn(
          'block relative overflow-hidden bg-muted',
          isHorizontal ? 'sm:w-2/5 aspect-video sm:aspect-auto' : 'aspect-video',
          isCompact && 'aspect-[4/3]'
        )}
      >
        {heroImage?.url ? (
          <Image
            src={heroImage.url}
            alt={heroImage.alt || post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            No image
          </div>
        )}
      </Link>

      {/* Content */}
      <div className={cn('p-4 flex flex-col', isHorizontal && 'sm:w-3/5 sm:p-5')}>
        {/* Category */}
        {showCategory && firstCategory && (
          <Link
            href={`/blog/category/${firstCategory.slug}`}
            className="text-xs font-medium text-primary hover:underline mb-2 w-fit"
          >
            {firstCategory.title}
          </Link>
        )}

        {/* Title */}
        <Link href={`/blog/${post.slug}`}>
          <h3
            className={cn(
              'font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2',
              isCompact ? 'text-base' : 'text-lg'
            )}
          >
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        {showExcerpt && post.meta?.description && !isCompact && (
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {post.meta.description}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-3 mt-auto pt-3 text-xs text-muted-foreground">
          {showAuthor && author?.name && (
            <span className="font-medium">{author.name}</span>
          )}
          {showDate && post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {formatDistanceToNow(new Date(post.publishedAt), { addSuffix: true })}
            </time>
          )}
          {showReadTime && post.readTime && (
            <span>{post.readTime} min read</span>
          )}
        </div>
      </div>
    </article>
  )
}

export default PostCard
