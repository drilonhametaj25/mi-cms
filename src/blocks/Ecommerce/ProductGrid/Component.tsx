'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Product, ProductGridBlock as ProductGridBlockType, Media } from '@/payload-types'
import { useCartStore, formatPrice } from '@/stores/cart'
import { cn } from '@/utilities/ui'
import { ShoppingCart, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

type Props = ProductGridBlockType & {
  className?: string
}

const gapClasses = {
  sm: 'gap-4',
  md: 'gap-6',
  lg: 'gap-8',
}

const columnClasses = {
  '2': 'grid-cols-1 sm:grid-cols-2',
  '3': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  '4': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
}

export const ProductGridBlock: React.FC<Props> = ({
  products,
  columns = '4',
  gap = 'md',
  spacing,
  className,
}) => {
  const addItem = useCartStore((state) => state.addItem)

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  // Handle both populated and unpopulated products
  const productList = (products as Product[]) || []

  if (productList.length === 0) {
    return (
      <section className={cn('container', paddingTopClasses[paddingTop], paddingBottomClasses[paddingBottom], className)}>
        <div className="text-center py-12 text-muted-foreground">
          No products found
        </div>
      </section>
    )
  }

  return (
    <section
      className={cn('container', paddingTopClasses[paddingTop], paddingBottomClasses[paddingBottom], className)}
    >
      <div className={cn('grid', columnClasses[columns as keyof typeof columnClasses], gapClasses[gap as keyof typeof gapClasses])}>
        {productList.map((product) => {
          if (!product || typeof product === 'number') return null

          const firstImage = product.images?.[0]?.image as Media | undefined
          const isOnSale = product.salePrice && product.salePrice < product.price
          const displayPrice = isOnSale ? product.salePrice : product.price
          const currency = product.currency || 'EUR'

          return (
            <div
              key={product.id}
              className="group relative flex flex-col rounded-lg border bg-card overflow-hidden transition-shadow hover:shadow-lg"
            >
              {/* Image */}
              <Link href={`/products/${product.slug}`} className="relative aspect-square overflow-hidden">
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
                <Link href={`/products/${product.slug}`}>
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

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.preventDefault()
                      addItem(product)
                    }}
                    disabled={(product.trackInventory ?? false) && (product.stock ?? 0) <= 0}
                    className="gap-1"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span className="sr-only sm:not-sr-only">Add</span>
                  </Button>
                </div>

                {/* Stock indicator */}
                {(product.trackInventory ?? false) && (product.stock ?? 0) <= 0 && (
                  <p className="mt-2 text-xs text-destructive">Out of stock</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
