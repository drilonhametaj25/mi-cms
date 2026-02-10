import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { FeaturedPostsBlock as FeaturedPostsBlockType, Post, Media, Category, User } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { Calendar, User as UserIcon } from 'lucide-react'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

type Props = FeaturedPostsBlockType & {
  className?: string
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

interface PostCardProps {
  post: Post
  featured?: boolean
  showExcerpt?: boolean
  showAuthor?: boolean
  showDate?: boolean
  showCategory?: boolean
}

const PostCard: React.FC<PostCardProps> = ({
  post,
  featured = false,
  showExcerpt = true,
  showAuthor = true,
  showDate = true,
  showCategory = true,
}) => {
  const heroImage = post.heroImage as Media | undefined
  const categories = post.categories as Category[] | undefined
  const author = post.populatedAuthors?.[0] as User | undefined

  return (
    <article className={cn('group relative', featured ? 'h-full' : '')}>
      <Link href={`/posts/${post.slug}`} className="block h-full">
        <div className={cn('relative overflow-hidden rounded-lg bg-muted', featured ? 'aspect-[16/10]' : 'aspect-video')}>
          {heroImage?.url ? (
            <Image
              src={heroImage.url}
              alt={heroImage.alt || post.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes={featured ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 640px) 100vw, 33vw'}
              priority={featured}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No image
            </div>
          )}

          {/* Overlay for featured */}
          {featured && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          )}

          {/* Category badge */}
          {showCategory && categories?.[0] && (
            <span className={cn(
              'absolute top-4 left-4 text-xs font-medium px-2 py-1 rounded',
              featured ? 'bg-primary text-primary-foreground' : 'bg-background/90'
            )}>
              {categories[0].title}
            </span>
          )}

          {/* Content for featured card */}
          {featured && (
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-bold mb-2 group-hover:underline">
                {post.title}
              </h3>

              {showExcerpt && post.meta?.description && (
                <p className="text-white/80 line-clamp-2 mb-4">
                  {post.meta.description}
                </p>
              )}

              <div className="flex items-center gap-4 text-sm text-white/70">
                {showAuthor && author && (
                  <span className="flex items-center gap-1">
                    <UserIcon className="h-4 w-4" />
                    {author.name || 'Unknown'}
                  </span>
                )}
                {showDate && post.publishedAt && (
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formatDate(post.publishedAt)}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Content for non-featured card */}
        {!featured && (
          <div className="mt-4">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </h3>

            {showExcerpt && post.meta?.description && (
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {post.meta.description}
              </p>
            )}

            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
              {showAuthor && author && (
                <span className="flex items-center gap-1">
                  <UserIcon className="h-3 w-3" />
                  {author.name || 'Unknown'}
                </span>
              )}
              {showDate && post.publishedAt && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(post.publishedAt)}
                </span>
              )}
            </div>
          </div>
        )}
      </Link>
    </article>
  )
}

export const FeaturedPostsBlock: React.FC<Props> = ({
  posts: postsData,
  layout = 'hero-side',
  heading,
  showExcerpt,
  showAuthor,
  showDate,
  showCategory,
  spacing,
  className,
}) => {
  const posts = (postsData as Post[]) || []
  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  if (posts.length === 0) {
    return null
  }

  const [featuredPost, ...otherPosts] = posts

  return (
    <section
      className={cn(
        'container',
        paddingTopClasses[paddingTop],
        paddingBottomClasses[paddingBottom],
        className
      )}
    >
      {heading && (
        <h2 className="text-3xl font-bold mb-8">{heading}</h2>
      )}

      {layout === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
      ) : layout === 'hero-stack' ? (
        <div className="space-y-6">
          <PostCard
            post={featuredPost}
            featured
            showExcerpt={showExcerpt ?? true}
            showAuthor={showAuthor ?? true}
            showDate={showDate ?? true}
            showCategory={showCategory ?? true}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherPosts.map((post) => (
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
        </div>
      ) : (
        // hero-side layout
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PostCard
              post={featuredPost}
              featured
              showExcerpt={showExcerpt ?? true}
              showAuthor={showAuthor ?? true}
              showDate={showDate ?? true}
              showCategory={showCategory ?? true}
            />
          </div>
          <div className="space-y-6">
            {otherPosts.slice(0, 3).map((post) => (
              <PostCard
                key={post.id}
                post={post}
                showExcerpt={false}
                showAuthor={showAuthor ?? true}
                showDate={showDate ?? true}
                showCategory={showCategory ?? true}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
