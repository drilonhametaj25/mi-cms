import Stripe from 'stripe'
import type {
  PaymentProvider,
  CreatePaymentParams,
  PaymentResult,
  WebhookResult,
  SyncProductParams,
  SyncProductResult,
} from './types'

// Initialize Stripe with secret key
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2026-01-28.clover' })
  : null

/**
 * Stripe payment provider implementation
 */
export const stripeProvider: PaymentProvider = {
  async createPaymentIntent(params: CreatePaymentParams): Promise<PaymentResult> {
    if (!stripe) {
      return {
        success: false,
        paymentId: '',
        error: 'Stripe not configured',
      }
    }

    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: params.amount,
        currency: params.currency.toLowerCase(),
        metadata: {
          orderId: params.orderId,
          ...params.metadata,
        },
        receipt_email: params.customerEmail,
        automatic_payment_methods: {
          enabled: true,
        },
      })

      return {
        success: true,
        paymentId: paymentIntent.id,
        clientSecret: paymentIntent.client_secret!,
      }
    } catch (error) {
      console.error('[Stripe] Error creating payment intent:', error)
      return {
        success: false,
        paymentId: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  },

  async handleWebhook(payload: Buffer | string, signature: string): Promise<WebhookResult> {
    if (!stripe) {
      return {
        success: false,
        eventType: '',
        error: 'Stripe not configured',
      }
    }

    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
    if (!webhookSecret) {
      return {
        success: false,
        eventType: '',
        error: 'Webhook secret not configured',
      }
    }

    try {
      const event = stripe.webhooks.constructEvent(
        payload,
        signature,
        webhookSecret
      )

      const paymentIntent = event.data.object as Stripe.PaymentIntent
      const orderId = paymentIntent.metadata?.orderId

      return {
        success: true,
        eventType: event.type,
        orderId,
        paymentIntentId: paymentIntent.id,
      }
    } catch (error) {
      console.error('[Stripe] Webhook error:', error)
      return {
        success: false,
        eventType: '',
        error: error instanceof Error ? error.message : 'Webhook verification failed',
      }
    }
  },
}

/**
 * Sync a product to Stripe
 */
export async function syncProductToStripe(params: SyncProductParams): Promise<SyncProductResult> {
  if (!stripe) {
    return {
      success: false,
      error: 'Stripe not configured',
    }
  }

  try {
    // Create Stripe product
    const product = await stripe.products.create({
      name: params.name,
      description: params.description,
      images: params.images,
      metadata: {
        payloadProductId: params.id,
        ...params.metadata,
      },
    })

    // Create Stripe price
    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: Math.round(params.price * 100), // Convert to cents
      currency: params.currency.toLowerCase(),
      metadata: {
        payloadProductId: params.id,
      },
    })

    return {
      success: true,
      stripeProductId: product.id,
      stripePriceId: price.id,
    }
  } catch (error) {
    console.error('[Stripe] Error syncing product:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to sync product',
    }
  }
}

/**
 * Update a Stripe product
 */
export async function updateStripeProduct(
  stripeProductId: string,
  params: Partial<SyncProductParams>
): Promise<SyncProductResult> {
  if (!stripe) {
    return {
      success: false,
      error: 'Stripe not configured',
    }
  }

  try {
    await stripe.products.update(stripeProductId, {
      name: params.name,
      description: params.description,
      images: params.images,
      metadata: params.metadata,
    })

    return {
      success: true,
      stripeProductId,
    }
  } catch (error) {
    console.error('[Stripe] Error updating product:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update product',
    }
  }
}

/**
 * Create a new Stripe price (prices are immutable)
 */
export async function createStripePrice(
  stripeProductId: string,
  price: number,
  currency: string,
  productId: string
): Promise<{ success: boolean; stripePriceId?: string; error?: string }> {
  if (!stripe) {
    return {
      success: false,
      error: 'Stripe not configured',
    }
  }

  try {
    const newPrice = await stripe.prices.create({
      product: stripeProductId,
      unit_amount: Math.round(price * 100),
      currency: currency.toLowerCase(),
      metadata: {
        payloadProductId: productId,
      },
    })

    return {
      success: true,
      stripePriceId: newPrice.id,
    }
  } catch (error) {
    console.error('[Stripe] Error creating price:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create price',
    }
  }
}

/**
 * Archive a Stripe price
 */
export async function archiveStripePrice(stripePriceId: string): Promise<boolean> {
  if (!stripe) return false

  try {
    await stripe.prices.update(stripePriceId, { active: false })
    return true
  } catch (error) {
    console.error('[Stripe] Error archiving price:', error)
    return false
  }
}

/**
 * Retrieve a payment intent
 */
export async function retrievePaymentIntent(paymentIntentId: string) {
  if (!stripe) return null

  try {
    return await stripe.paymentIntents.retrieve(paymentIntentId)
  } catch (error) {
    console.error('[Stripe] Error retrieving payment intent:', error)
    return null
  }
}

/**
 * Create a refund
 */
export async function createRefund(paymentIntentId: string, amount?: number) {
  if (!stripe) {
    return { success: false, error: 'Stripe not configured' }
  }

  try {
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amount ? Math.round(amount * 100) : undefined,
    })

    return {
      success: true,
      refundId: refund.id,
      amount: refund.amount / 100,
    }
  } catch (error) {
    console.error('[Stripe] Error creating refund:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create refund',
    }
  }
}
