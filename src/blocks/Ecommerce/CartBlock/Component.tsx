'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CartBlockType, Media } from '@/payload-types'
import { useCartStore, formatPrice } from '@/stores/cart'
import { cn } from '@/utilities/ui'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

type Props = CartBlockType & {
  className?: string
}

export const CartBlock: React.FC<Props> = ({
  style = 'page',
  showThumbnails = true,
  showQuantityControls = true,
  showSubtotal = true,
  emptyCartMessage = 'Your cart is empty',
  checkoutLink = '/checkout',
  spacing,
  className,
}) => {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const getTotal = useCartStore((state) => state.getTotal)
  const clearCart = useCartStore((state) => state.clearCart)

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'

  const total = getTotal()
  const checkoutUrl = checkoutLink || '/checkout'

  if (items.length === 0) {
    return (
      <section
        className={cn('container', paddingTopClasses[paddingTop], paddingBottomClasses[paddingBottom], className)}
      >
        <div className="text-center py-12">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-lg text-muted-foreground mb-6">{emptyCartMessage}</p>
          <Button asChild>
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </section>
    )
  }

  if (style === 'mini') {
    return (
      <section
        className={cn(paddingTopClasses[paddingTop], paddingBottomClasses[paddingBottom], className)}
      >
        <div className="max-w-sm mx-auto bg-card border rounded-lg p-4 shadow-lg">
          <h3 className="font-medium mb-4">Cart ({items.length})</h3>

          <div className="space-y-3 max-h-64 overflow-y-auto">
            {items.map((item) => {
              const firstImage = item.product.images?.[0]?.image as Media | undefined
              const price = item.product.salePrice ?? item.product.price
              const currency = item.product.currency || 'EUR'

              return (
                <div key={item.product.id} className="flex items-center gap-3">
                  {showThumbnails && firstImage?.url && (
                    <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
                      <Image
                        src={firstImage.url}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.quantity} x {formatPrice(price, currency)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => removeItem(item.product.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )
            })}
          </div>

          <div className="border-t mt-4 pt-4">
            <div className="flex justify-between font-medium mb-4">
              <span>Total</span>
              <span>{formatPrice(total, items[0]?.product.currency || 'EUR')}</span>
            </div>
            <Button asChild className="w-full">
              <Link href={checkoutUrl}>
                Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  // Page and Compact styles
  return (
    <section
      className={cn('container', paddingTopClasses[paddingTop], paddingBottomClasses[paddingBottom], className)}
    >
      <div className={cn('grid gap-8', style === 'page' ? 'lg:grid-cols-3' : '')}>
        {/* Cart Items */}
        <div className={cn(style === 'page' ? 'lg:col-span-2' : '')}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Shopping Cart</h2>
            <Button variant="ghost" size="sm" onClick={clearCart}>
              Clear Cart
            </Button>
          </div>

          <div className="space-y-4">
            {items.map((item) => {
              const firstImage = item.product.images?.[0]?.image as Media | undefined
              const price = item.product.salePrice ?? item.product.price
              const currency = item.product.currency || 'EUR'

              return (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 border rounded-lg bg-card"
                >
                  {/* Image */}
                  {showThumbnails && (
                    <div className="relative w-24 h-24 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                      {firstImage?.url ? (
                        <Image
                          src={firstImage.url}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                          No image
                        </div>
                      )}
                    </div>
                  )}

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="font-medium hover:text-primary transition-colors"
                    >
                      {item.product.name}
                    </Link>

                    <p className="text-sm text-muted-foreground mt-1">
                      {formatPrice(price, currency)} each
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 mt-3">
                      {showQuantityControls ? (
                        <div className="flex items-center border rounded-md">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-10 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <span className="text-sm">Qty: {item.quantity}</span>
                      )}

                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </div>

                  {/* Line Total */}
                  {showSubtotal && (
                    <div className="text-right">
                      <p className="font-semibold">
                        {formatPrice(price * item.quantity, currency)}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Summary */}
        {style === 'page' && (
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="border rounded-lg bg-card p-6">
              <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(total, items[0]?.product.currency || 'EUR')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-muted-foreground">Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(total, items[0]?.product.currency || 'EUR')}</span>
                </div>
              </div>

              <Button asChild size="lg" className="w-full">
                <Link href={checkoutUrl}>
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Taxes and shipping calculated at checkout
              </p>
            </div>
          </div>
        )}

        {style === 'compact' && (
          <div className="flex items-center justify-between border-t pt-6 mt-6">
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-2xl font-bold">
                {formatPrice(total, items[0]?.product.currency || 'EUR')}
              </p>
            </div>
            <Button asChild size="lg">
              <Link href={checkoutUrl}>
                Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
