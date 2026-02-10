import React from 'react'
import type { Metadata } from 'next'
import { CheckoutForm } from '@/components/ecommerce/CheckoutForm'

export const metadata: Metadata = {
  title: 'Checkout | MiCMS Shop',
  description: 'Complete your purchase',
}

export default function CheckoutPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <CheckoutForm />
    </div>
  )
}
