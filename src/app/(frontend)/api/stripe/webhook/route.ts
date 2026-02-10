import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Stripe from 'stripe'

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2026-01-28.clover' })
  : null

export async function POST(request: NextRequest) {
  if (!stripe) {
    console.error('[Stripe Webhook] Stripe not configured')
    return NextResponse.json(
      { error: 'Stripe not configured' },
      { status: 500 }
    )
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  if (!webhookSecret) {
    console.error('[Stripe Webhook] Webhook secret not configured')
    return NextResponse.json(
      { error: 'Webhook secret not configured' },
      { status: 500 }
    )
  }

  try {
    const body = await request.text()
    const headersList = await headers()
    const signature = headersList.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      )
    }

    // Verify webhook signature
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret)

    const payload = await getPayload({ config: configPromise })

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        const orderId = paymentIntent.metadata?.orderId

        if (orderId) {
          // Update order status to paid
          await payload.update({
            collection: 'orders',
            id: orderId,
            data: {
              status: 'paid',
              paymentIntentId: paymentIntent.id,
            },
          })

          // Reduce stock for ordered items
          const order = await payload.findByID({
            collection: 'orders',
            id: orderId,
          })

          if (order?.items && Array.isArray(order.items)) {
            for (const item of order.items) {
              const productId = typeof item.product === 'object'
                ? item.product?.id
                : item.product || item.snapshotProductId

              if (productId) {
                const product = await payload.findByID({
                  collection: 'products',
                  id: productId,
                })

                if (product?.trackInventory) {
                  const newStock = Math.max(0, (product.stock ?? 0) - (item.quantity ?? 1))
                  await payload.update({
                    collection: 'products',
                    id: productId,
                    data: {
                      stock: newStock,
                    },
                  })
                }
              }
            }
          }

          console.log(`[Stripe Webhook] Order ${orderId} marked as paid`)
        }
        break
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        const orderId = paymentIntent.metadata?.orderId

        if (orderId) {
          // Update order status to cancelled
          await payload.update({
            collection: 'orders',
            id: orderId,
            data: {
              status: 'cancelled',
            },
          })

          console.log(`[Stripe Webhook] Order ${orderId} marked as cancelled (payment failed)`)
        }
        break
      }

      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge
        const paymentIntentId = charge.payment_intent as string

        if (paymentIntentId) {
          // Find order by payment intent ID
          const { docs: orders } = await payload.find({
            collection: 'orders',
            where: {
              paymentIntentId: {
                equals: paymentIntentId,
              },
            },
            limit: 1,
          })

          if (orders.length > 0) {
            await payload.update({
              collection: 'orders',
              id: orders[0].id,
              data: {
                status: 'refunded',
              },
            })

            console.log(`[Stripe Webhook] Order ${orders[0].id} marked as refunded`)
          }
        }
        break
      }

      default:
        console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('[Stripe Webhook] Error:', error)

    if (error instanceof Stripe.errors.StripeSignatureVerificationError) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}
