'use client'

import React, { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore, formatPrice } from '@/stores/cart'
import { Button } from '@/components/ui/button'
import { ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product, Media } from '@/payload-types'
import { cn } from '@/utilities/ui'

interface ProductCarouselBlockProps {
  heading?: string | null
  description?: string | null
  products?: (Product | string)[] | null
  showPrice?: boolean
  showAddToCart?: boolean
  autoScroll?: boolean
  scrollInterval?: number
  showArrows?: boolean
  showDots?: boolean
}

export const ProductCarouselBlock: React.FC<ProductCarouselBlockProps> = ({
  heading = 'Featured Products',
  description,
  products,
  showPrice = true,
  showAddToCart = true,
  autoScroll = false,
  scrollInterval = 5000,
  showArrows = true,
  showDots = false,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)

  // Filter out non-populated products
  const populatedProducts = (products || []).filter(
    (p): p is Product => typeof p !== 'string' && p !== null,
  )

  const updateScrollState = () => {
    const container = scrollContainerRef.current
    if (!container) return

    setCanScrollLeft(container.scrollLeft > 0)
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10,
    )

    // Calculate current index for dots
    const cardWidth = container.firstElementChild?.clientWidth || 280
    const gap = 24 // gap-6 = 24px
    const index = Math.round(container.scrollLeft / (cardWidth + gap))
    setCurrentIndex(index)
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    container.addEventListener('scroll', updateScrollState)
    updateScrollState()

    return () => container.removeEventListener('scroll', updateScrollState)
  }, [])

  // Auto-scroll functionality
  useEffect(() => {
    if (!autoScroll || populatedProducts.length <= 1) return

    const container = scrollContainerRef.current
    if (!container) return

    const interval = setInterval(() => {
      const cardWidth = container.firstElementChild?.clientWidth || 280
      const gap = 24
      const maxScroll = container.scrollWidth - container.clientWidth

      if (container.scrollLeft >= maxScroll - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        container.scrollBy({ left: cardWidth + gap, behavior: 'smooth' })
      }
    }, scrollInterval)

    return () => clearInterval(interval)
  }, [autoScroll, scrollInterval, populatedProducts.length])

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (!container) return

    const cardWidth = container.firstElementChild?.clientWidth || 280
    const gap = 24
    const scrollAmount = direction === 'left' ? -(cardWidth + gap) : cardWidth + gap

    container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
  }

  const scrollToIndex = (index: number) => {
    const container = scrollContainerRef.current
    if (!container) return

    const cardWidth = container.firstElementChild?.clientWidth || 280
    const gap = 24

    container.scrollTo({ left: index * (cardWidth + gap), behavior: 'smooth' })
  }

  if (populatedProducts.length === 0) {
    return null
  }

  return (
    <section className="py-12 md:py-16">
      <div className="container">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            {heading && (
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                {heading}
              </h2>
            )}
            {description && (
              <p className="text-muted-foreground mt-2 max-w-2xl">{description}</p>
            )}
          </div>

          {showArrows && populatedProducts.length > 3 && (
            <div className="hidden md:flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {populatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showPrice={showPrice}
                showAddToCart={showAddToCart}
              />
            ))}
          </div>

          {/* Mobile Navigation Arrows */}
          {showArrows && populatedProducts.length > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className={cn(
                  'absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:hidden bg-background shadow-lg',
                  !canScrollLeft && 'opacity-0 pointer-events-none',
                )}
                onClick={() => scroll('left')}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className={cn(
                  'absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:hidden bg-background shadow-lg',
                  !canScrollRight && 'opacity-0 pointer-events-none',
                )}
                onClick={() => scroll('right')}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </>
          )}
        </div>

        {/* Navigation Dots */}
        {showDots && populatedProducts.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {populatedProducts.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToIndex(index)}
                className={cn(
                  'w-2 h-2 rounded-full transition-colors',
                  currentIndex === index ? 'bg-primary' : 'bg-muted-foreground/30',
                )}
                aria-label={`Go to product ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

interface ProductCardProps {
  product: Product
  showPrice: boolean
  showAddToCart: boolean
}

function ProductCard({ product, showPrice, showAddToCart }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  const firstImage = product.images?.[0]?.image as Media | undefined
  const isOnSale = product.salePrice && product.salePrice < product.price
  const displayPrice = isOnSale ? product.salePrice : product.price
  const currency = product.currency || 'EUR'
  const inStock = !(product.trackInventory ?? false) || (product.stock ?? 0) > 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (inStock) {
      addItem(product, 1)
    }
  }

  return (
    <div className="flex-shrink-0 w-[280px] snap-start group">
      <Link href={`/shop/${product.slug}`}>
        <div className="relative aspect-square rounded-lg overflow-hidden bg-muted mb-4">
          {firstImage?.url ? (
            <Image
              src={firstImage.url}
              alt={firstImage.alt || product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No image
            </div>
          )}

          {isOnSale && (
            <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-medium px-2 py-1 rounded">
              Sale
            </span>
          )}

          {showAddToCart && (
            <Button
              size="sm"
              className={cn(
                'absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity',
                !inStock && 'opacity-50 cursor-not-allowed',
              )}
              onClick={handleAddToCart}
              disabled={!inStock}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          )}
        </div>

        <h3 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {product.name}
        </h3>

        {showPrice && (
          <div className="flex items-center gap-2 mt-1">
            <span className="font-semibold text-foreground">
              {formatPrice(displayPrice!, currency)}
            </span>
            {isOnSale && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.price, currency)}
              </span>
            )}
          </div>
        )}

        {!inStock && (
          <p className="text-destructive text-sm mt-1">Out of stock</p>
        )}
      </Link>
    </div>
  )
}

export default ProductCarouselBlock
