import React from 'react'
import type { PostCarouselBlock as PostCarouselBlockType, Post } from '@/payload-types'
import { PostCarouselClient } from './CarouselClient'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

type Props = PostCarouselBlockType & {
  id?: string
  className?: string
}

export const PostCarouselBlock: React.FC<Props> = async ({
  id,
  source,
  posts: postsData,
  category,
  count,
  heading,
  autoplay,
  autoplaySpeed,
  showDots,
  showArrows,
  spacing,
  className,
}) => {
  let posts: Post[] = []

  if (source === 'manual') {
    // Use manually selected posts
    posts = (postsData as Post[]) || []
  } else {
    // Fetch posts from database
    const payload = await getPayload({ config: configPromise })
    const limit = count || 6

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

  if (!posts || posts.length === 0) {
    return null
  }

  return (
    <PostCarouselClient
      posts={posts}
      heading={heading}
      autoplay={autoplay}
      autoplaySpeed={autoplaySpeed}
      showDots={showDots}
      showArrows={showArrows}
      spacing={spacing}
      className={className}
    />
  )
}
