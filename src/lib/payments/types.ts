/**
 * Payment types and interfaces
 */

export type PaymentMethod = 'stripe' | 'paypal'

export interface CreatePaymentParams {
  amount: number // in cents
  currency: string
  orderId: string
  customerEmail: string
  customerName?: string
  metadata?: Record<string, string>
}

export interface PaymentResult {
  success: boolean
  paymentId: string
  clientSecret?: string // Stripe
  approvalUrl?: string // PayPal
  error?: string
}

export interface CaptureResult {
  success: boolean
  transactionId: string
  error?: string
}

export interface RefundResult {
  success: boolean
  refundId: string
  amount: number
  error?: string
}

export interface WebhookResult {
  success: boolean
  eventType: string
  orderId?: string
  paymentIntentId?: string
  error?: string
}

export interface PaymentProvider {
  createPaymentIntent(params: CreatePaymentParams): Promise<PaymentResult>
  capturePayment?(paymentId: string): Promise<CaptureResult>
  refundPayment?(paymentId: string, amount?: number): Promise<RefundResult>
  handleWebhook(payload: Buffer | string, signature: string): Promise<WebhookResult>
}

export interface SyncProductParams {
  id: string
  name: string
  description?: string
  price: number
  currency: string
  images?: string[]
  metadata?: Record<string, string>
}

export interface SyncProductResult {
  success: boolean
  stripeProductId?: string
  stripePriceId?: string
  error?: string
}

export interface Address {
  firstName: string
  lastName: string
  line1: string
  line2?: string
  city: string
  state?: string
  postalCode: string
  country: string
  phone?: string
}

export interface CheckoutData {
  email: string
  name: string
  items: CheckoutItem[]
  shippingAddress: Address
  billingAddress?: Address
  paymentMethod: PaymentMethod
  userId?: string
}

export interface CheckoutItem {
  productId: string
  quantity: number
}

export interface CheckoutResult {
  success: boolean
  orderId: string
  clientSecret?: string // Stripe
  approvalUrl?: string // PayPal
  error?: string
}
