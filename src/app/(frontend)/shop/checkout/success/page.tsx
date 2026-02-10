import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { CheckCircle, Package, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/stores/cart'

export const metadata: Metadata = {
  title: 'Order Confirmed | MiCMS Shop',
  description: 'Thank you for your order',
}

interface Props {
  searchParams: Promise<{ order?: string }>
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const { order: orderId } = await searchParams

  let order = null

  if (orderId) {
    try {
      const payload = await getPayload({ config: configPromise })
      order = await payload.findByID({
        collection: 'orders',
        id: orderId,
      })
    } catch (error) {
      console.error('Error fetching order:', error)
    }
  }

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto text-center">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />

        <h1 className="text-3xl font-bold mb-2">Thank You for Your Order!</h1>

        <p className="text-muted-foreground mb-8">
          Your order has been confirmed and is being processed.
          {order?.customerEmail && (
            <>
              {' '}
              We&apos;ve sent a confirmation email to{' '}
              <span className="font-medium text-foreground">{order.customerEmail}</span>.
            </>
          )}
        </p>

        {order && (
          <div className="bg-card border rounded-lg p-6 mb-8 text-left">
            <div className="flex items-center gap-2 mb-4">
              <Package className="h-5 w-5 text-muted-foreground" />
              <h2 className="font-semibold">Order Details</h2>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Order Number</span>
                <span className="font-medium">{order.orderNumber}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium capitalize">{order.status}</span>
              </div>

              {order.items && Array.isArray(order.items) && (
                <div className="border-t pt-3 mt-3">
                  <p className="text-sm text-muted-foreground mb-2">Items</p>
                  <ul className="space-y-2">
                    {order.items.map((item: { title: string; quantity: number; price: number }, index: number) => (
                      <li key={index} className="flex justify-between text-sm">
                        <span>
                          {item.title} x {item.quantity}
                        </span>
                        <span>{formatPrice(item.price * item.quantity, order.currency || 'EUR')}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(order.total, order.currency || 'EUR')}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/shop">
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          {order && (
            <Button variant="outline" asChild>
              <Link href={`/account/orders/${order.id}`}>View Order Details</Link>
            </Button>
          )}
        </div>

        <p className="text-sm text-muted-foreground mt-8">
          If you have any questions about your order, please contact our support team.
        </p>
      </div>
    </div>
  )
}
