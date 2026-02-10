import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Image from 'next/image'
import Link from 'next/link'
import type { Post, Media, Category, User } from '@/payload-types'
import { BlogJsonLd, BlogBreadcrumbJsonLd } from '@/components/seo/BlogJsonLd'
import { PostContent } from '@/components/blog/PostContent'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { RelatedPosts } from '@/components/blog/RelatedPosts'
import { format } from 'date-fns'
import { ChevronRight, Clock, Calendar, User as UserIcon } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'posts',
    where: {
      slug: { equals: slug },
      _status: { equals: 'published' },
    },
    limit: 1,
  })

  const post = docs[0]

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  const heroImage = post.heroImage as Media | undefined
  const metaImage = post.meta?.image as Media | undefined
  const image = heroImage || metaImage

  return {
    title: post.meta?.title || `${post.title} | Blog`,
    description: post.meta?.description || '',
    openGraph: {
      title: post.meta?.title || post.title,
      description: post.meta?.description || '',
      type: 'article',
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt,
      images: image?.url ? [{ url: image.url }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.meta?.title || post.title,
      description: post.meta?.description || '',
      images: image?.url ? [image.url] : [],
    },
  }
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const { docs: posts } = await payload.find({
    collection: 'posts',
    where: {
      _status: { equals: 'published' },
    },
    limit: 100,
  })

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'posts',
    where: {
      slug: { equals: slug },
      _status: { equals: 'published' },
    },
    limit: 1,
    depth: 2,
  })

  const post = docs[0]

  if (!post) {
    notFound()
  }

  const heroImage = post.heroImage as Media | undefined
  const categories = post.categories as Category[] | undefined
  const firstCategory = categories?.[0]
  const author = post.populatedAuthors?.[0] || (post.authors?.[0] as User | undefined)
  const relatedPosts = post.relatedPosts as Post[] | undefined

  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const postUrl = `${baseUrl}/blog/${post.slug}`

  return (
    <>
      {/* JSON-LD Structured Data */}
      <BlogJsonLd post={post} url={postUrl} />
      <BlogBreadcrumbJsonLd post={post} baseUrl={baseUrl} />

      <article className="pb-12">
        {/* Hero Section */}
        <header className="relative">
          {heroImage?.url && (
            <div className="relative h-[40vh] min-h-[300px] max-h-[500px]">
              <Image
                src={heroImage.url}
                alt={heroImage.alt || post.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
            </div>
          )}

          <div className={`container ${heroImage?.url ? 'relative -mt-32' : 'pt-12'}`}>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/blog" className="hover:text-foreground">
                Blog
              </Link>
              {firstCategory && (
                <>
                  <ChevronRight className="h-4 w-4" />
                  <Link
                    href={`/blog/category/${firstCategory.slug}`}
                    className="hover:text-foreground"
                  >
                    {firstCategory.title}
                  </Link>
                </>
              )}
            </nav>

            {/* Category */}
            {firstCategory && (
              <Link
                href={`/blog/category/${firstCategory.slug}`}
                className="inline-block text-sm font-medium text-primary hover:underline mb-3"
              >
                {firstCategory.title}
              </Link>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              {author?.name && (
                <div className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4" />
                  <span>{author.name}</span>
                </div>
              )}
              {post.publishedAt && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={post.publishedAt}>
                    {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
                  </time>
                </div>
              )}
              {post.readTime && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime} min read</span>
                </div>
              )}
            </div>

            {/* Share Buttons */}
            <ShareButtons
              url={postUrl}
              title={post.title}
              description={post.meta?.description || ''}
              variant="compact"
            />
          </div>
        </header>

        {/* Content */}
        <div className="container mt-8">
          <div className="max-w-3xl mx-auto">
            <PostContent post={post} />
          </div>
        </div>

        {/* Tags */}
        {post.tags && (post.tags as Array<{ name?: string; slug?: string }>).length > 0 && (
          <div className="container mt-8">
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-wrap gap-2">
                {(post.tags as Array<{ name?: string; slug?: string }>).map((tag, index) => {
                  if (typeof tag === 'object' && tag.name) {
                    return (
                      <span
                        key={index}
                        className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                      >
                        #{tag.name}
                      </span>
                    )
                  }
                  return null
                })}
              </div>
            </div>
          </div>
        )}

        {/* Share (bottom) */}
        <div className="container mt-12">
          <div className="max-w-3xl mx-auto border-t pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="font-medium">Enjoyed this article? Share it!</p>
              <ShareButtons
                url={postUrl}
                title={post.title}
                description={post.meta?.description || ''}
              />
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts && relatedPosts.length > 0 && (
          <div className="container mt-12">
            <RelatedPosts posts={relatedPosts} />
          </div>
        )}
      </article>
    </>
  )
}
