'use client'

import React, { useState } from 'react'
import { useCartStore, formatPrice } from '@/stores/cart'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Minus, Plus, Check } from 'lucide-react'
import type { Product } from '@/payload-types'

interface ProductActionsProps {
  product: Product
  inStock: boolean
}

export function ProductActions({ product, inStock }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="flex items-center gap-4">
      {/* Quantity Selector */}
      <div className="flex items-center border rounded-md">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          disabled={!inStock}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-12 text-center">{quantity}</span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setQuantity(quantity + 1)}
          disabled={!inStock}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Add to Cart Button */}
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
  )
}
