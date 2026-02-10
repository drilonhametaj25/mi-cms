// Payment types
export type {
  PaymentMethod,
  PaymentProvider,
  CreatePaymentParams,
  PaymentResult,
  CaptureResult,
  RefundResult,
  WebhookResult,
  SyncProductParams,
  SyncProductResult,
  Address,
  CheckoutData,
  CheckoutItem,
  CheckoutResult,
} from './types'

// Stripe
export { stripeProvider } from './stripe'
export {
  syncProductToStripe,
  updateStripeProduct,
  createStripePrice,
  archiveStripePrice,
  retrievePaymentIntent,
  createRefund as createStripeRefund,
} from './stripe'

// PayPal
export { paypalProvider } from './paypal'
export {
  getPayPalOrder,
  createPayPalRefund,
} from './paypal'

// Payment service
export {
  getPaymentProvider,
  createPayment,
  handleWebhook,
  calculateOrderTotals,
  toCents,
  fromCents,
  formatCurrency,
  isValidPaymentMethod,
} from './payment-service'
