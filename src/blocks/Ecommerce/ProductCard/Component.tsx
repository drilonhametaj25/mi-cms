'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Product, ProductCardBlock as ProductCardBlockType, Media } from '@/payload-types'
import { useCartStore, formatPrice } from '@/stores/cart'
import { cn } from '@/utilities/ui'
import { ShoppingCart, Eye, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

type Props = ProductCardBlockType & {
  className?: string
}

export const ProductCardBlock: React.FC<Props> = ({
  product: productData,
  layout = 'detailed',
  showPrice = true,
  showAddToCart = true,
  showQuickView = false,
  spacing,
  className,
}) => {
  const addItem = useCartStore((state) => state.addItem)

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  // Handle unpopulated relationship
  const product = productData as Product | undefined
  if (!product || typeof product === 'number') {
    return null
  }

  const firstImage = product.images?.[0]?.image as Media | undefined
  const isOnSale = product.salePrice && product.salePrice < product.price
  const displayPrice = isOnSale ? product.salePrice : product.price
  const currency = product.currency || 'EUR'

  if (layout === 'horizontal') {
    return (
      <section
        className={cn('container', paddingTopClasses[paddingTop], paddingBottomClasses[paddingBottom], className)}
      >
        <div className="group flex flex-col sm:flex-row gap-6 rounded-lg border bg-card p-4 transition-shadow hover:shadow-lg">
          {/* Image */}
          <Link href={`/products/${product.slug}`} className="relative w-full sm:w-48 aspect-square flex-shrink-0 overflow-hidden rounded-md">
            {firstImage?.url ? (
              <Image
                src={firstImage.url}
                alt={firstImage.alt || product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">No image</span>
              </div>
            )}
          </Link>

          {/* Content */}
          <div className="flex flex-col flex-1">
            <Link href={`/products/${product.slug}`}>
              <h3 className="text-xl font-medium text-foreground hover:text-primary transition-colors">
                {product.name}
              </h3>
            </Link>

            {product.shortDescription && (
              <p className="mt-2 text-muted-foreground">
                {product.shortDescription}
              </p>
            )}

            <div className="mt-auto pt-4 flex items-center gap-4">
              {showPrice && (
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-foreground">
                    {formatPrice(displayPrice!, currency)}
                  </span>
                  {isOnSale && (
                    <span className="text-muted-foreground line-through">
                      {formatPrice(product.price, currency)}
                    </span>
                  )}
                </div>
              )}

              <div className="flex gap-2 ml-auto">
                {showQuickView && (
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    Quick View
                  </Button>
                )}
                {showAddToCart && (
                  <Button
                    size="sm"
                    onClick={() => addItem(product)}
                    disabled={(product.trackInventory ?? false) && (product.stock ?? 0) <= 0}
                  >
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    Add to Cart
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Minimal or Detailed layout
  return (
    <section
      className={cn('container', paddingTopClasses[paddingTop], paddingBottomClasses[paddingBottom], className)}
    >
      <div className="group max-w-sm mx-auto rounded-lg border bg-card overflow-hidden transition-shadow hover:shadow-lg">
        {/* Image */}
        <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden">
          {firstImage?.url ? (
            <Image
              src={firstImage.url}
              alt={firstImage.alt || product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <span className="text-muted-foreground">No image</span>
            </div>
          )}

          {isOnSale && (
            <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-medium px-2 py-1 rounded">
              Sale
            </span>
          )}

          {product.featured && (
            <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
              <Star className="h-3 w-3" />
            </span>
          )}
        </Link>

        {/* Content */}
        <div className="p-4">
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-medium text-foreground hover:text-primary transition-colors">
              {product.name}
            </h3>
          </Link>

          {layout === 'detailed' && product.shortDescription && (
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {product.shortDescription}
            </p>
          )}

          {showPrice && (
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-lg font-semibold text-foreground">
                {formatPrice(displayPrice!, currency)}
              </span>
              {isOnSale && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.price, currency)}
                </span>
              )}
            </div>
          )}

          {((showAddToCart ?? true) || (showQuickView ?? false)) && (
            <div className="mt-4 flex gap-2">
              {(showQuickView ?? false) && (
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="h-4 w-4" />
                </Button>
              )}
              {(showAddToCart ?? true) && (
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => addItem(product)}
                  disabled={(product.trackInventory ?? false) && (product.stock ?? 0) <= 0}
                >
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Add
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
