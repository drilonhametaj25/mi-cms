'use client'

import React from 'react'
import Image from 'next/image'
import { useCartStore, formatPrice } from '@/stores/cart'
import type { Media } from '@/payload-types'

interface OrderSummaryProps {
  showItems?: boolean
  className?: string
}

export function OrderSummary({ showItems = true, className = '' }: OrderSummaryProps) {
  const items = useCartStore((state) => state.items)
  const getTotal = useCartStore((state) => state.getTotal)

  const subtotal = getTotal()
  const currency = items[0]?.product.currency || 'EUR'

  // TODO: Implement shipping and tax calculation
  const shipping = 0
  const tax = 0
  const total = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <div className={`p-4 bg-muted rounded-lg ${className}`}>
        <p className="text-center text-muted-foreground">Your cart is empty</p>
      </div>
    )
  }

  return (
    <div className={`bg-card border rounded-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

      {showItems && (
        <div className="space-y-4 mb-6">
          {items.map((item) => {
            const firstImage = item.product.images?.[0]?.image as Media | undefined
            const price = item.product.salePrice ?? item.product.price
            const itemCurrency = item.product.currency || 'EUR'

            return (
              <div key={item.product.id} className="flex gap-3">
                {firstImage?.url && (
                  <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={firstImage.url}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{item.product.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Qty: {item.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">
                    {formatPrice(price * item.quantity, itemCurrency)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="border-t pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPrice(subtotal, currency)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span>
            {shipping === 0 ? (
              <span className="text-green-600">Free</span>
            ) : (
              formatPrice(shipping, currency)
            )}
          </span>
        </div>

        {tax > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span>{formatPrice(tax, currency)}</span>
          </div>
        )}

        <div className="flex justify-between font-semibold text-lg pt-2 border-t">
          <span>Total</span>
          <span>{formatPrice(total, currency)}</span>
        </div>
      </div>
    </div>
  )
}
