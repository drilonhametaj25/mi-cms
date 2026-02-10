'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore, formatPrice } from '@/stores/cart'
import { Button } from '@/components/ui/button'
import { ShoppingCart, ArrowRight } from 'lucide-react'
import type { Product, Media } from '@/payload-types'
import { cn } from '@/utilities/ui'

interface FeaturedProductBlockProps {
  product: Product | string
  layout?: 'imageLeft' | 'imageRight' | 'imageTop' | 'fullWidth'
  showDescription?: boolean
  showPrice?: boolean
  showAddToCart?: boolean
  customHeading?: string | null
  customDescription?: string | null
  ctaText?: string | null
  backgroundColor?: 'default' | 'muted' | 'primary' | 'dark'
}

export const FeaturedProductBlock: React.FC<FeaturedProductBlockProps> = ({
  product,
  layout = 'imageLeft',
  showDescription = true,
  showPrice = true,
  showAddToCart = true,
  customHeading,
  customDescription,
  ctaText = 'View Product',
  backgroundColor = 'default',
}) => {
  const addItem = useCartStore((state) => state.addItem)

  // Handle case where product is just an ID (not populated)
  if (typeof product === 'string') {
    return null
  }

  const firstImage = product.images?.[0]?.image as Media | undefined
  const isOnSale = product.salePrice && product.salePrice < product.price
  const displayPrice = isOnSale ? product.salePrice : product.price
  const currency = product.currency || 'EUR'
  const inStock = !(product.trackInventory ?? false) || (product.stock ?? 0) > 0

  const heading = customHeading || product.name
  const description = customDescription || product.shortDescription

  const handleAddToCart = () => {
    if (inStock) {
      addItem(product, 1)
    }
  }

  const bgClasses = {
    default: 'bg-background',
    muted: 'bg-muted/50',
    primary: 'bg-primary/5',
    dark: 'bg-foreground text-background',
  }

  const isVertical = layout === 'imageTop' || layout === 'fullWidth'
  const isReversed = layout === 'imageRight'

  return (
    <section className={cn('py-12 md:py-16', bgClasses[backgroundColor])}>
      <div className="container">
        <div
          className={cn(
            'grid gap-8 items-center',
            isVertical ? 'grid-cols-1' : 'lg:grid-cols-2',
            layout === 'fullWidth' && 'max-w-4xl mx-auto text-center',
          )}
        >
          {/* Image */}
          <div
            className={cn(
              'relative aspect-square rounded-lg overflow-hidden bg-muted',
              isReversed && 'lg:order-2',
              layout === 'fullWidth' && 'max-w-xl mx-auto w-full',
            )}
          >
            {firstImage?.url ? (
              <Image
                src={firstImage.url}
                alt={firstImage.alt || product.name}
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

          {/* Content */}
          <div
            className={cn(
              'flex flex-col',
              layout === 'fullWidth' && 'items-center',
              isReversed && 'lg:order-1',
            )}
          >
            <h2
              className={cn(
                'text-3xl md:text-4xl font-bold mb-4',
                backgroundColor === 'dark' ? 'text-background' : 'text-foreground',
              )}
            >
              {heading}
            </h2>

            {showDescription && description && (
              <p
                className={cn(
                  'text-lg mb-6',
                  backgroundColor === 'dark' ? 'text-background/80' : 'text-muted-foreground',
                  layout === 'fullWidth' && 'max-w-2xl',
                )}
              >
                {description}
              </p>
            )}

            {showPrice && (
              <div className="flex items-baseline gap-3 mb-6">
                <span
                  className={cn(
                    'text-2xl font-bold',
                    backgroundColor === 'dark' ? 'text-background' : 'text-foreground',
                  )}
                >
                  {formatPrice(displayPrice!, currency)}
                </span>
                {isOnSale && (
                  <span
                    className={cn(
                      'text-lg line-through',
                      backgroundColor === 'dark' ? 'text-background/60' : 'text-muted-foreground',
                    )}
                  >
                    {formatPrice(product.price, currency)}
                  </span>
                )}
              </div>
            )}

            <div
              className={cn(
                'flex gap-4',
                layout === 'fullWidth' ? 'flex-col sm:flex-row' : 'flex-wrap',
              )}
            >
              {showAddToCart && (
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={!inStock}
                  variant={backgroundColor === 'dark' ? 'secondary' : 'default'}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              )}

              <Button
                size="lg"
                variant={backgroundColor === 'dark' ? 'outline' : 'outline'}
                asChild
                className={backgroundColor === 'dark' ? 'border-background text-background hover:bg-background hover:text-foreground' : ''}
              >
                <Link href={`/shop/${product.slug}`}>
                  {ctaText}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>

            {!inStock && (
              <p className="text-destructive text-sm mt-4">Currently out of stock</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProductBlock
