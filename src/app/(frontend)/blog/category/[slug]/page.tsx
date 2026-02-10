import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Link from 'next/link'
import Image from 'next/image'
import { PostCard } from '@/components/blog/PostCard'
import { BlogPagination } from '@/components/blog/Pagination'
import { CategoryFilter } from '@/components/blog/CategoryFilter'
import type { Category, Media } from '@/payload-types'
import { ChevronRight } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ page?: string }>
}

const POSTS_PER_PAGE = 9

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'categories',
    where: {
      slug: { equals: slug },
    },
    limit: 1,
  })

  const category = docs[0]

  if (!category) {
    return {
      title: 'Category Not Found',
    }
  }

  return {
    title: `${category.title} | Blog`,
    description: category.description || `Browse all posts in ${category.title}`,
  }
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const { docs: categories } = await payload.find({
    collection: 'categories',
    limit: 50,
  })

  return categories.map((category) => ({
    slug: category.slug,
  }))
}

async function CategoryContent({ params, searchParams }: Props) {
  const { slug } = await params
  const { page } = await searchParams
  const currentPage = Number(page) || 1
  const payload = await getPayload({ config: configPromise })

  // Fetch category
  const { docs: categoryDocs } = await payload.find({
    collection: 'categories',
    where: {
      slug: { equals: slug },
    },
    limit: 1,
    depth: 1,
  })

  const category = categoryDocs[0]

  if (!category) {
    notFound()
  }

  const categoryImage = category.image as Media | undefined

  // Fetch posts in this category
  const { docs: posts, totalPages, totalDocs } = await payload.find({
    collection: 'posts',
    where: {
      _status: { equals: 'published' },
      categories: { contains: category.id },
    },
    sort: '-publishedAt',
    limit: POSTS_PER_PAGE,
    page: currentPage,
    depth: 2,
  })

  // Fetch all categories for filter
  const { docs: categories } = await payload.find({
    collection: 'categories',
    limit: 20,
  })

  return (
    <div className="pb-12">
      {/* Hero */}
      <header className="relative bg-muted">
        {categoryImage?.url && (
          <div className="absolute inset-0">
            <Image
              src={categoryImage.url}
              alt={categoryImage.alt || category.title}
              fill
              className="object-cover opacity-30"
            />
          </div>
        )}
        <div className="container relative py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/blog" className="hover:text-foreground">
              Blog
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{category.title}</span>
          </nav>

          <h1 className="text-4xl font-bold mb-2">{category.title}</h1>
          {category.description && (
            <p className="text-muted-foreground max-w-2xl">{category.description}</p>
          )}
          <p className="text-sm text-muted-foreground mt-4">
            {totalDocs} {totalDocs === 1 ? 'post' : 'posts'}
          </p>
        </div>
      </header>

      <div className="container py-8">
        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="mb-8">
            <CategoryFilter
              categories={categories as Category[]}
              activeSlug={slug}
            />
          </div>
        )}

        {/* Posts Grid */}
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              No posts found in this category
            </p>
            <Link href="/blog" className="text-primary hover:underline">
              View all posts
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} showCategory={false} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <BlogPagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath={`/blog/category/${slug}`}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default function CategoryPage(props: Props) {
  return (
    <Suspense
      fallback={
        <div className="container py-12">
          <div className="animate-pulse">
            <div className="h-10 bg-muted rounded w-48 mb-4" />
            <div className="h-6 bg-muted rounded w-96 mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-muted rounded-lg h-80" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <CategoryContent {...props} />
    </Suspense>
  )
}
