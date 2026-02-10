import React from 'react'
import type { PostGridBlock as PostGridBlockType, Post } from '@/payload-types'
import { PostCard } from '@/components/blog/PostCard'
import { cn } from '@/utilities/ui'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

type Props = PostGridBlockType & {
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

export const PostGridBlock: React.FC<Props> = async ({
  id,
  heading,
  description,
  source,
  posts: postsData,
  category,
  limit: limitFromProps,
  columns = '3',
  variant = 'default',
  showExcerpt = true,
  showAuthor = true,
  showDate = true,
  showCategory = true,
  spacing,
}) => {
  const paddingTop = spacing?.paddingTop ?? 'medium'
  const paddingBottom = spacing?.paddingBottom ?? 'medium'

  let posts: Post[] = []

  if (source === 'manual') {
    // Use manually selected posts
    posts = (postsData as Post[])?.filter(
      (post): post is Post => typeof post === 'object' && post !== null
    ) || []
  } else {
    // Fetch posts from database
    const payload = await getPayload({ config: configPromise })
    const limit = limitFromProps || 6

    const categoryId = typeof category === 'object' ? category?.id : category

    const fetchedPosts = await payload.find({
      collection: 'posts',
      depth: 2, // Ensure heroImage and categories are populated
      limit,
      sort: '-publishedAt',
      where: {
        _status: { equals: 'published' },
        ...(source === 'category' && categoryId ? { categories: { in: [categoryId] } } : {}),
      },
    })

    posts = fetchedPosts.docs as Post[]
  }

  if (posts.length === 0) {
    return null
  }

  const cardVariant = variant === 'horizontal' ? 'horizontal' : variant === 'compact' ? 'compact' : 'default'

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
        <div className="mb-8">
          {heading && (
            <h2 className="text-3xl font-bold">{heading}</h2>
          )}
          {description && (
            <p className="text-muted-foreground mt-2 max-w-2xl">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Grid */}
      <div
        className={cn(
          'grid gap-6',
          variant === 'horizontal' ? 'grid-cols-1 lg:grid-cols-2' : columnClasses[columns as keyof typeof columnClasses]
        )}
      >
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            variant={cardVariant}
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

export default PostGridBlock
