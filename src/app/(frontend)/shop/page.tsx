import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Link from 'next/link'
import Image from 'next/image'
import type { Product, Media } from '@/payload-types'
import { formatPrice } from '@/stores/cart'
import { ShoppingCart, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AddToCartButton } from './AddToCartButton'

export const metadata: Metadata = {
  title: 'Shop | MiCMS',
  description: 'Browse our products',
}

export default async function ShopPage() {
  const payload = await getPayload({ config: configPromise })

  const { docs: products } = await payload.find({
    collection: 'products',
    where: {
      status: {
        equals: 'active',
      },
    },
    sort: '-createdAt',
    limit: 24,
  })

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Shop</h1>
        <p className="text-muted-foreground">
          Browse our collection of products
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => {
            const firstImage = product.images?.[0]?.image as Media | undefined
            const isOnSale = product.salePrice && product.salePrice < product.price
            const displayPrice = isOnSale ? product.salePrice : product.price
            const currency = product.currency || 'EUR'
            const inStock = !(product.trackInventory ?? false) || (product.stock ?? 0) > 0

            return (
              <div
                key={product.id}
                className="group relative flex flex-col rounded-lg border bg-card overflow-hidden transition-shadow hover:shadow-lg"
              >
                {/* Image */}
                <Link
                  href={`/shop/${product.slug}`}
                  className="relative aspect-square overflow-hidden"
                >
                  {firstImage?.url ? (
                    <Image
                      src={firstImage.url}
                      alt={firstImage.alt || product.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <span className="text-muted-foreground">No image</span>
                    </div>
                  )}

                  {/* Sale badge */}
                  {isOnSale && (
                    <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-medium px-2 py-1 rounded">
                      Sale
                    </span>
                  )}

                  {/* Featured badge */}
                  {product.featured && (
                    <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      Featured
                    </span>
                  )}
                </Link>

                {/* Content */}
                <div className="flex flex-col flex-1 p-4">
                  <Link href={`/shop/${product.slug}`}>
                    <h3 className="font-medium text-foreground hover:text-primary transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  {product.shortDescription && (
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                      {product.shortDescription}
                    </p>
                  )}

                  {/* Price */}
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-foreground">
                        {formatPrice(displayPrice!, currency)}
                      </span>
                      {isOnSale && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(product.price, currency)}
                        </span>
                      )}
                    </div>

                    <AddToCartButton product={product} disabled={!inStock} />
                  </div>

                  {/* Stock indicator */}
                  {!inStock && (
                    <p className="mt-2 text-xs text-destructive">Out of stock</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
