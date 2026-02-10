import React from 'react'
import Link from 'next/link'
import type { LatestPostsBlock as LatestPostsBlockType, Post } from '@/payload-types'
import { PostCard } from '@/components/blog/PostCard'
import { cn } from '@/utilities/ui'
import { ArrowRight } from 'lucide-react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

type Props = LatestPostsBlockType & {
  id?: string
}

const columnClasses = {
  '2': 'grid-cols-1 md:grid-cols-2',
  '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  '4': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

const paddingClasses = {
  none: 'pt-0',
  small: 'pt-4',
  medium: 'pt-8',
  large: 'pt-16',
  xlarge: 'pt-24',
}

const paddingBottomClasses = {
  none: 'pb-0',
  small: 'pb-4',
  medium: 'pb-8',
  large: 'pb-16',
  xlarge: 'pb-24',
}

export const LatestPostsBlock: React.FC<Props> = async ({
  id,
  heading,
  description,
  limit: limitFromProps,
  category,
  columns = '3',
  showExcerpt = true,
  showAuthor = true,
  showDate = true,
  showCategory = true,
  showReadMore = true,
  readMoreLink = '/blog',
  spacing,
}) => {
  const limit = limitFromProps || 6
  const paddingTop = spacing?.paddingTop ?? 'medium'
  const paddingBottom = spacing?.paddingBottom ?? 'medium'

  // Fetch posts from database
  const payload = await getPayload({ config: configPromise })

  const categoryId = typeof category === 'object' ? category?.id : category

  const fetchedPosts = await payload.find({
    collection: 'posts',
    depth: 2, // Ensure heroImage and categories are populated
    limit,
    sort: '-publishedAt',
    where: {
      _status: { equals: 'published' },
      ...(categoryId ? { categories: { in: [categoryId] } } : {}),
    },
  })

  const posts = fetchedPosts.docs as Post[]

  if (!posts || posts.length === 0) {
    return null
  }

  return (
    <section
      id={`block-${id}`}
      className={cn(
        'container',
        paddingClasses[paddingTop as keyof typeof paddingClasses],
        paddingBottomClasses[paddingBottom as keyof typeof paddingBottomClasses]
      )}
    >
      {/* Header */}
      {(heading || description) && (
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            {heading && (
              <h2 className="text-3xl font-bold">{heading}</h2>
            )}
            {description && (
              <p className="text-muted-foreground mt-2 max-w-2xl">
                {description}
              </p>
            )}
          </div>
          {showReadMore && readMoreLink && (
            <Link
              href={readMoreLink}
              className="flex items-center gap-2 text-primary font-medium hover:underline whitespace-nowrap"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      )}

      {/* Posts Grid */}
      <div className={cn('grid gap-6', columnClasses[columns as keyof typeof columnClasses])}>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            showExcerpt={showExcerpt ?? true}
            showAuthor={showAuthor ?? true}
            showDate={showDate ?? true}
            showCategory={showCategory ?? true}
          />
        ))}
      </div>
    </section>
  )
}

export default LatestPostsBlock
