import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Image from 'next/image'
import Link from 'next/link'
import type { Product, Media } from '@/payload-types'
import { formatPrice } from '@/stores/cart'
import { ProductJsonLd, ProductBreadcrumbJsonLd } from '@/components/seo/ProductJsonLd'
import RichText from '@/components/RichText'
import { ChevronRight } from 'lucide-react'
import { ProductActions } from './ProductActions'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'products',
    where: {
      slug: { equals: slug },
      status: { equals: 'active' },
    },
    limit: 1,
  })

  const product = docs[0]

  if (!product) {
    return {
      title: 'Product Not Found',
    }
  }

  const firstImage = product.images?.[0]?.image as Media | undefined

  return {
    title: product.meta?.title || `${product.name} | Shop`,
    description: product.meta?.description || product.shortDescription || '',
    openGraph: {
      title: product.meta?.title || product.name,
      description: product.meta?.description || product.shortDescription || '',
      images: firstImage?.url ? [{ url: firstImage.url }] : [],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'products',
    where: {
      slug: { equals: slug },
      status: { equals: 'active' },
    },
    limit: 1,
    depth: 2,
  })

  const product = docs[0]

  if (!product) {
    notFound()
  }

  const images = product.images || []
  const isOnSale = product.salePrice && product.salePrice < product.price
  const displayPrice = isOnSale ? product.salePrice : product.price
  const currency = product.currency || 'EUR'
  const inStock = !(product.trackInventory ?? false) || (product.stock ?? 0) > 0

  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const productUrl = `${baseUrl}/shop/${product.slug}`

  return (
    <>
      {/* JSON-LD Structured Data */}
      <ProductJsonLd product={product} url={productUrl} />
      <ProductBreadcrumbJsonLd product={product} baseUrl={baseUrl} />

      <div className="container py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/shop" className="hover:text-foreground">
            Shop
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-2">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <ProductGallery images={images} productName={product.name} isOnSale={isOnSale} />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {product.name}
            </h1>

            {product.shortDescription && (
              <p className="text-muted-foreground mb-4">
                {product.shortDescription}
              </p>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-bold text-foreground">
                {formatPrice(displayPrice!, currency)}
              </span>
              {isOnSale && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.price, currency)}
                </span>
              )}
              {isOnSale && (
                <span className="bg-destructive text-destructive-foreground text-sm font-medium px-2 py-1 rounded">
                  Sale
                </span>
              )}
            </div>

            {/* Stock Status */}
            {(product.trackInventory ?? false) && (
              <p className={`text-sm mb-4 ${inStock ? 'text-green-600' : 'text-destructive'}`}>
                {inStock ? `${product.stock} in stock` : 'Out of stock'}
              </p>
            )}

            {/* Add to Cart */}
            <ProductActions product={product} inStock={inStock} />

            {/* Description */}
            {product.description && (
              <div className="mt-8 pt-8 border-t">
                <h2 className="text-lg font-semibold mb-4">Description</h2>
                <div className="prose prose-sm max-w-none">
                  <RichText data={product.description} />
                </div>
              </div>
            )}

            {/* SKU */}
            {product.sku && (
              <p className="text-xs text-muted-foreground mt-6">
                SKU: {product.sku}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

// Client component for image gallery
function ProductGallery({
  images,
  productName,
  isOnSale,
}: {
  images: NonNullable<Product['images']>
  productName: string
  isOnSale: boolean | 0 | null | undefined
}) {
  const firstImage = images[0]?.image as Media | undefined

  return (
    <div>
      <div className="relative aspect-square rounded-lg overflow-hidden bg-muted mb-4">
        {firstImage?.url ? (
          <Image
            src={firstImage.url}
            alt={firstImage.alt || productName}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            No image
          </div>
        )}

        {isOnSale && (
          <span className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-sm font-medium px-3 py-1 rounded">
            Sale
          </span>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((img, index) => {
            const thumb = img.image as Media | undefined
            return (
              <div
                key={index}
                className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 border-transparent hover:border-primary cursor-pointer"
              >
                {thumb?.url && (
                  <Image
                    src={thumb.url}
                    alt={thumb.alt || `${productName} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
