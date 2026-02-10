import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { PostCard } from '@/components/blog/PostCard'
import { BlogPagination } from '@/components/blog/Pagination'
import { CategoryFilter } from '@/components/blog/CategoryFilter'
import type { Category } from '@/payload-types'

export const metadata: Metadata = {
  title: 'Blog | MiCMS',
  description: 'Read our latest articles and updates',
}

const POSTS_PER_PAGE = 9

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>
}

async function BlogContent({ searchParams }: BlogPageProps) {
  const params = await searchParams
  const currentPage = Number(params.page) || 1
  const payload = await getPayload({ config: configPromise })

  // Fetch posts with pagination
  const { docs: posts, totalPages, totalDocs } = await payload.find({
    collection: 'posts',
    where: {
      _status: {
        equals: 'published',
      },
    },
    sort: '-publishedAt',
    limit: POSTS_PER_PAGE,
    page: currentPage,
    depth: 2,
  })

  // Fetch categories for filter
  const { docs: categories } = await payload.find({
    collection: 'categories',
    limit: 20,
  })

  return (
    <div className="container py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Blog</h1>
        <p className="text-muted-foreground">
          Discover our latest articles, tutorials, and insights
        </p>
      </div>

      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="mb-8">
          <CategoryFilter categories={categories as Category[]} />
        </div>
      )}

      {/* Posts Grid */}
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No posts found</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <BlogPagination
              currentPage={currentPage}
              totalPages={totalPages}
              basePath="/blog"
            />
          )}

          {/* Results count */}
          <p className="text-center text-sm text-muted-foreground mt-4">
            Showing {(currentPage - 1) * POSTS_PER_PAGE + 1} -{' '}
            {Math.min(currentPage * POSTS_PER_PAGE, totalDocs)} of {totalDocs} posts
          </p>
        </>
      )}
    </div>
  )
}

export default function BlogPage(props: BlogPageProps) {
  return (
    <Suspense
      fallback={
        <div className="container py-12">
          <div className="animate-pulse">
            <div className="h-10 bg-muted rounded w-32 mb-4" />
            <div className="h-6 bg-muted rounded w-64 mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-muted rounded-lg h-80" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <BlogContent {...props} />
    </Suspense>
  )
}
