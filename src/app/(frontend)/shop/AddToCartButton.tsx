'use client'

import React from 'react'
import { useCartStore } from '@/stores/cart'
import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'
import type { Product } from '@/payload-types'

interface AddToCartButtonProps {
  product: Product
  disabled?: boolean
  className?: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  showText?: boolean
}

export function AddToCartButton({
  product,
  disabled = false,
  className = '',
  variant = 'outline',
  size = 'sm',
  showText = true,
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleClick}
      disabled={disabled}
      className={`gap-1 ${className}`}
    >
      <ShoppingCart className="h-4 w-4" />
      {showText && <span className="sr-only sm:not-sr-only">Add</span>}
    </Button>
  )
}
