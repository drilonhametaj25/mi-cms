import React from 'react'
import RichText from '@/components/RichText'
import type { Post } from '@/payload-types'
import { cn } from '@/utilities/ui'

interface PostContentProps {
  post: Post
  className?: string
}

export function PostContent({ post, className }: PostContentProps) {
  if (!post.content) {
    return null
  }

  return (
    <div className={cn('post-content', className)}>
      <RichText data={post.content} enableGutter={false} enableProse={true} />
    </div>
  )
}

export default PostContent
