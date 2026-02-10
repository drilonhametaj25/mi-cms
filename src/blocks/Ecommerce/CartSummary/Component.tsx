'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore, formatPrice } from '@/stores/cart'
import { Button } from '@/components/ui/button'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import type { Media } from '@/payload-types'
import { cn } from '@/utilities/ui'

interface CartSummaryBlockProps {
  heading?: string | null
  emptyCartMessage?: string | null
  emptyCartCta?: string | null
  shopLink?: string | null
  showImages?: boolean
  showQuantityControls?: boolean
  showRemoveButton?: boolean
  showSubtotal?: boolean
  showCheckoutButton?: boolean
  checkoutButtonText?: string | null
  compactMode?: boolean
  maxItems?: number | null
}

export const CartSummaryBlock: React.FC<CartSummaryBlockProps> = ({
  heading = 'Your Cart',
  emptyCartMessage = 'Your cart is empty',
  emptyCartCta = 'Start Shopping',
  shopLink = '/shop',
  showImages = true,
  showQuantityControls = true,
  showRemoveButton = true,
  showSubtotal = true,
  showCheckoutButton = true,
  checkoutButtonText = 'Proceed to Checkout',
  compactMode = false,
  maxItems = 0,
}) => {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const getTotal = useCartStore((state) => state.getTotal)
  const getItemCount = useCartStore((state) => state.getItemCount)

  const total = getTotal()
  const itemCount = getItemCount()
  const currency = items[0]?.product.currency || 'EUR'

  // Apply max items limit
  const displayItems = maxItems && maxItems > 0 ? items.slice(0, maxItems) : items
  const hiddenItemsCount = maxItems && maxItems > 0 ? Math.max(0, items.length - maxItems) : 0

  // Empty cart state
  if (items.length === 0) {
    return (
      <div className={cn('border rounded-lg bg-card', compactMode ? 'p-4' : 'p-6')}>
        {heading && (
          <h3 className={cn('font-semibold mb-4', compactMode ? 'text-base' : 'text-lg')}>
            {heading}
          </h3>
        )}

        <div className={cn('text-center', compactMode ? 'py-4' : 'py-8')}>
          <ShoppingBag
            className={cn(
              'mx-auto text-muted-foreground mb-3',
              compactMode ? 'h-8 w-8' : 'h-12 w-12',
            )}
          />
          <p className="text-muted-foreground mb-4">{emptyCartMessage}</p>
          <Button asChild size={compactMode ? 'sm' : 'default'}>
            <Link href={shopLink || '/shop'}>{emptyCartCta}</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('border rounded-lg bg-card', compactMode ? 'p-4' : 'p-6')}>
      {/* Header */}
      {heading && (
        <div className="flex items-center justify-between mb-4">
          <h3 className={cn('font-semibold', compactMode ? 'text-base' : 'text-lg')}>
            {heading}
          </h3>
          <span className="text-sm text-muted-foreground">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </span>
        </div>
      )}

      {/* Items */}
      <div className={cn('space-y-3', compactMode ? 'max-h-64 overflow-y-auto' : '')}>
        {displayItems.map((item) => {
          const firstImage = item.product.images?.[0]?.image as Media | undefined
          const price = item.product.salePrice ?? item.product.price
          const itemCurrency = item.product.currency || 'EUR'

          return (
            <div
              key={item.product.id}
              className={cn(
                'flex gap-3',
                compactMode ? 'items-start' : 'items-center',
              )}
            >
              {/* Image */}
              {showImages && (
                <div
                  className={cn(
                    'relative rounded overflow-hidden flex-shrink-0 bg-muted',
                    compactMode ? 'w-12 h-12' : 'w-16 h-16',
                  )}
                >
                  {firstImage?.url ? (
                    <Image
                      src={firstImage.url}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                      No img
                    </div>
                  )}
                </div>
              )}

              {/* Details */}
              <div className="flex-1 min-w-0">
                <Link
                  href={`/shop/${item.product.slug}`}
                  className={cn(
                    'font-medium hover:text-primary transition-colors line-clamp-1',
                    compactMode ? 'text-sm' : 'text-base',
                  )}
                >
                  {item.product.name}
                </Link>

                <div className="flex items-center justify-between mt-1">
                  {showQuantityControls ? (
                    <div className="flex items-center border rounded">
                      <button
                        className="px-2 py-0.5 hover:bg-muted transition-colors"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2 text-sm">{item.quantity}</span>
                      <button
                        className="px-2 py-0.5 hover:bg-muted transition-colors"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Qty: {item.quantity}
                    </span>
                  )}

                  <div className="flex items-center gap-2">
                    <span className={cn('font-semibold', compactMode ? 'text-sm' : '')}>
                      {formatPrice(price * item.quantity, itemCurrency)}
                    </span>

                    {showRemoveButton && (
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {/* Hidden items indicator */}
        {hiddenItemsCount > 0 && (
          <p className="text-sm text-muted-foreground text-center pt-2">
            +{hiddenItemsCount} more {hiddenItemsCount === 1 ? 'item' : 'items'}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className={cn('border-t', compactMode ? 'mt-3 pt-3' : 'mt-4 pt-4')}>
        {showSubtotal && (
          <div className="flex items-center justify-between mb-3">
            <span className="text-muted-foreground">Subtotal</span>
            <span className={cn('font-semibold', compactMode ? 'text-base' : 'text-lg')}>
              {formatPrice(total, currency)}
            </span>
          </div>
        )}

        {showCheckoutButton && (
          <Button asChild className="w-full" size={compactMode ? 'sm' : 'default'}>
            <Link href="/shop/checkout">
              {checkoutButtonText}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}

        <Button
          asChild
          variant="ghost"
          className="w-full mt-2"
          size={compactMode ? 'sm' : 'default'}
        >
          <Link href="/shop/cart">View Full Cart</Link>
        </Button>
      </div>
    </div>
  )
}

export default CartSummaryBlock
