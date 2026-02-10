'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import type { Product, ProductShowcaseBlock as ProductShowcaseBlockType, Media } from '@/payload-types'
import { useCartStore, formatPrice } from '@/stores/cart'
import { cn } from '@/utilities/ui'
import { ShoppingCart, Minus, Plus, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import RichText from '@/components/RichText'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

type Props = ProductShowcaseBlockType & {
  className?: string
}

const bgClasses = {
  transparent: '',
  muted: 'bg-muted',
  primary: 'bg-primary/5',
  secondary: 'bg-secondary',
}

export const ProductShowcaseBlock: React.FC<Props> = ({
  product: productData,
  layout = 'split',
  showGallery = true,
  showDescription = true,
  showAddToCart = true,
  backgroundColor = 'transparent',
  spacing,
  className,
}) => {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const product = productData as Product | undefined
  if (!product || typeof product === 'number') {
    return null
  }

  const images = product.images || []
  const currentImage = images[selectedImage]?.image as Media | undefined
  const isOnSale = product.salePrice && product.salePrice < product.price
  const displayPrice = isOnSale ? product.salePrice : product.price
  const currency = product.currency || 'EUR'
  const inStock = !(product.trackInventory ?? false) || (product.stock ?? 0) > 0

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (layout === 'hero') {
    return (
      <section
        className={cn(
          'relative min-h-[70vh] flex items-center',
          bgClasses[backgroundColor as keyof typeof bgClasses],
          paddingTopClasses[paddingTop],
          paddingBottomClasses[paddingBottom],
          className
        )}
      >
        {/* Background Image */}
        {currentImage?.url && (
          <div className="absolute inset-0">
            <Image
              src={currentImage.url}
              alt={currentImage.alt || product.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
          </div>
        )}

        <div className="container relative z-10">
          <div className="max-w-xl">
            {isOnSale && (
              <span className="inline-block mb-4 bg-destructive text-destructive-foreground text-sm font-medium px-3 py-1 rounded">
                Sale
              </span>
            )}

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {product.name}
            </h1>

            {product.shortDescription && (
              <p className="text-lg text-muted-foreground mb-6">
                {product.shortDescription}
              </p>
            )}

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-3xl font-bold text-foreground">
                {formatPrice(displayPrice!, currency)}
              </span>
              {isOnSale && (
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(product.price, currency)}
                </span>
              )}
            </div>

            {showAddToCart && (
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={!inStock}
                  className="gap-2"
                >
                  {added ? (
                    <>
                      <Check className="h-5 w-5" />
                      Added!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  // Split and Gallery layouts
  return (
    <section
      className={cn(
        bgClasses[backgroundColor as keyof typeof bgClasses],
        paddingTopClasses[paddingTop],
        paddingBottomClasses[paddingBottom],
        className
      )}
    >
      <div className="container">
        <div className={cn('grid gap-8 lg:gap-12', layout === 'gallery' ? 'lg:grid-cols-3' : 'lg:grid-cols-2')}>
          {/* Images */}
          <div className={cn(layout === 'gallery' ? 'lg:col-span-2' : '')}>
            {/* Main Image */}
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted mb-4">
              {currentImage?.url ? (
                <Image
                  src={currentImage.url}
                  alt={currentImage.alt || product.name}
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
            {showGallery && images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, index) => {
                  const thumb = img.image as Media | undefined
                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={cn(
                        'relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-colors',
                        selectedImage === index ? 'border-primary' : 'border-transparent hover:border-muted-foreground'
                      )}
                    >
                      {thumb?.url && (
                        <Image
                          src={thumb.url}
                          alt={thumb.alt || `${product.name} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Content */}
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
            </div>

            {/* Description */}
            {showDescription && product.description && (
              <div className="prose prose-sm max-w-none mb-6">
                <RichText data={product.description} />
              </div>
            )}

            {/* Stock info */}
            {(product.trackInventory ?? false) && (
              <p className={cn('text-sm mb-4', inStock ? 'text-green-600' : 'text-destructive')}>
                {inStock ? `${product.stock} in stock` : 'Out of stock'}
              </p>
            )}

            {/* Add to cart */}
            {showAddToCart && (
              <div className="flex items-center gap-4 mt-auto">
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <Button
                  size="lg"
                  className="flex-1 gap-2"
                  onClick={handleAddToCart}
                  disabled={!inStock}
                >
                  {added ? (
                    <>
                      <Check className="h-5 w-5" />
                      Added!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>
            )}

            {/* SKU */}
            {product.sku && (
              <p className="text-xs text-muted-foreground mt-4">
                SKU: {product.sku}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
