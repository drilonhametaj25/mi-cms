import React from 'react'
import type { Post } from '@/payload-types'
import { PostCard } from './PostCard'
import { cn } from '@/utilities/ui'

interface RelatedPostsProps {
  posts: Post[]
  title?: string
  columns?: 2 | 3 | 4
  className?: string
}

export function RelatedPosts({
  posts,
  title = 'Related Posts',
  columns = 3,
  className,
}: RelatedPostsProps) {
  if (!posts || posts.length === 0) {
    return null
  }

  const columnClass = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }

  return (
    <section className={cn('related-posts', className)}>
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className={cn('grid gap-6', columnClass[columns])}>
        {posts.map((post) => {
          // Handle case where post might be just an ID
          if (typeof post === 'number' || typeof post === 'string') {
            return null
          }
          return (
            <PostCard
              key={post.id}
              post={post}
              variant="compact"
              showExcerpt={false}
              showAuthor={false}
            />
          )
        })}
      </div>
    </section>
  )
}

export default RelatedPosts
