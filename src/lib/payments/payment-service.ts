import { stripeProvider } from './stripe'
import { paypalProvider } from './paypal'
import type {
  PaymentProvider,
  PaymentMethod,
  CreatePaymentParams,
  PaymentResult,
  WebhookResult,
} from './types'

/**
 * Payment providers registry
 */
const providers: Record<PaymentMethod, PaymentProvider> = {
  stripe: stripeProvider,
  paypal: paypalProvider,
}

/**
 * Get a payment provider by method
 */
export function getPaymentProvider(method: PaymentMethod): PaymentProvider {
  const provider = providers[method]

  if (!provider) {
    throw new Error(`Unknown payment method: ${method}`)
  }

  return provider
}

/**
 * Create a payment with the specified provider
 */
export async function createPayment(
  method: PaymentMethod,
  params: CreatePaymentParams
): Promise<PaymentResult> {
  const provider = getPaymentProvider(method)
  return provider.createPaymentIntent(params)
}

/**
 * Handle a webhook from the specified provider
 */
export async function handleWebhook(
  method: PaymentMethod,
  payload: Buffer | string,
  signature: string
): Promise<WebhookResult> {
  const provider = getPaymentProvider(method)
  return provider.handleWebhook(payload, signature)
}

/**
 * Calculate order totals
 */
export function calculateOrderTotals(
  items: Array<{ price: number; quantity: number }>,
  taxRate: number = 0,
  shippingCost: number = 0
): {
  subtotal: number
  tax: number
  shipping: number
  total: number
} {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * taxRate
  const shipping = shippingCost
  const total = subtotal + tax + shipping

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    shipping: Math.round(shipping * 100) / 100,
    total: Math.round(total * 100) / 100,
  }
}

/**
 * Convert amount to cents (for Stripe)
 */
export function toCents(amount: number): number {
  return Math.round(amount * 100)
}

/**
 * Convert cents to decimal amount
 */
export function fromCents(cents: number): number {
  return cents / 100
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount)
}

/**
 * Validate payment method
 */
export function isValidPaymentMethod(method: string): method is PaymentMethod {
  return method === 'stripe' || method === 'paypal'
}
