import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const eventType = body.event_type
    const resource = body.resource

    console.log(`[PayPal Webhook] Received event: ${eventType}`)

    const payload = await getPayload({ config: configPromise })

    switch (eventType) {
      case 'CHECKOUT.ORDER.APPROVED': {
        // Order approved, ready to capture
        const orderId = resource?.purchase_units?.[0]?.custom_id

        if (orderId) {
          console.log(`[PayPal Webhook] Order ${orderId} approved, ready for capture`)
        }
        break
      }

      case 'PAYMENT.CAPTURE.COMPLETED': {
        // Payment captured successfully
        const orderId = resource?.custom_id || resource?.purchase_units?.[0]?.custom_id
        const captureId = resource?.id

        if (orderId) {
          // Update order status to paid
          await payload.update({
            collection: 'orders',
            id: orderId,
            data: {
              status: 'paid',
              paymentIntentId: captureId,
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

          console.log(`[PayPal Webhook] Order ${orderId} marked as paid`)
        }
        break
      }

      case 'PAYMENT.CAPTURE.DENIED':
      case 'PAYMENT.CAPTURE.DECLINED': {
        // Payment failed
        const orderId = resource?.custom_id

        if (orderId) {
          await payload.update({
            collection: 'orders',
            id: orderId,
            data: {
              status: 'cancelled',
            },
          })

          console.log(`[PayPal Webhook] Order ${orderId} marked as cancelled (payment failed)`)
        }
        break
      }

      case 'PAYMENT.CAPTURE.REFUNDED': {
        // Refund processed
        const parentPaymentId = resource?.links?.find(
          (link: { rel: string }) => link.rel === 'up'
        )?.href?.split('/').pop()

        if (parentPaymentId) {
          // Find order by payment ID
          const { docs: orders } = await payload.find({
            collection: 'orders',
            where: {
              paymentIntentId: {
                equals: parentPaymentId,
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

            console.log(`[PayPal Webhook] Order ${orders[0].id} marked as refunded`)
          }
        }
        break
      }

      default:
        console.log(`[PayPal Webhook] Unhandled event type: ${eventType}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('[PayPal Webhook] Error:', error)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}
