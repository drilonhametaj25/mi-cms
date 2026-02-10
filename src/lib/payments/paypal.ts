import type {
  PaymentProvider,
  CreatePaymentParams,
  PaymentResult,
  CaptureResult,
  WebhookResult,
} from './types'

const PAYPAL_API_BASE = process.env.NODE_ENV === 'production'
  ? 'https://api-m.paypal.com'
  : 'https://api-m.sandbox.paypal.com'

/**
 * Get PayPal access token
 */
async function getAccessToken(): Promise<string | null> {
  const clientId = process.env.PAYPAL_CLIENT_ID
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    console.error('[PayPal] Client credentials not configured')
    return null
  }

  try {
    const response = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
      },
      body: 'grant_type=client_credentials',
    })

    const data = await response.json()
    return data.access_token
  } catch (error) {
    console.error('[PayPal] Error getting access token:', error)
    return null
  }
}

/**
 * PayPal payment provider implementation
 */
export const paypalProvider: PaymentProvider = {
  async createPaymentIntent(params: CreatePaymentParams): Promise<PaymentResult> {
    const accessToken = await getAccessToken()

    if (!accessToken) {
      return {
        success: false,
        paymentId: '',
        error: 'PayPal not configured',
      }
    }

    try {
      const response = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          intent: 'CAPTURE',
          purchase_units: [
            {
              reference_id: params.orderId,
              amount: {
                currency_code: params.currency.toUpperCase(),
                value: (params.amount / 100).toFixed(2), // Convert from cents
              },
              custom_id: params.orderId,
            },
          ],
          payment_source: {
            paypal: {
              experience_context: {
                payment_method_preference: 'IMMEDIATE_PAYMENT_REQUIRED',
                brand_name: 'MiCMS Shop',
                locale: 'en-US',
                landing_page: 'LOGIN',
                shipping_preference: 'GET_FROM_FILE',
                user_action: 'PAY_NOW',
                return_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/shop/checkout/success`,
                cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/shop/checkout`,
              },
            },
          },
        }),
      })

      const data = await response.json()

      if (data.id) {
        // Find approval URL
        const approvalUrl = data.links?.find(
          (link: { rel: string; href: string }) => link.rel === 'payer-action'
        )?.href

        return {
          success: true,
          paymentId: data.id,
          approvalUrl,
        }
      }

      return {
        success: false,
        paymentId: '',
        error: data.message || 'Failed to create PayPal order',
      }
    } catch (error) {
      console.error('[PayPal] Error creating order:', error)
      return {
        success: false,
        paymentId: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  },

  async capturePayment(paymentId: string): Promise<CaptureResult> {
    const accessToken = await getAccessToken()

    if (!accessToken) {
      return {
        success: false,
        transactionId: '',
        error: 'PayPal not configured',
      }
    }

    try {
      const response = await fetch(
        `${PAYPAL_API_BASE}/v2/checkout/orders/${paymentId}/capture`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      const data = await response.json()

      if (data.status === 'COMPLETED') {
        const capture = data.purchase_units?.[0]?.payments?.captures?.[0]

        return {
          success: true,
          transactionId: capture?.id || paymentId,
        }
      }

      return {
        success: false,
        transactionId: '',
        error: data.message || 'Failed to capture payment',
      }
    } catch (error) {
      console.error('[PayPal] Error capturing payment:', error)
      return {
        success: false,
        transactionId: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  },

  async handleWebhook(payload: Buffer | string, signature: string): Promise<WebhookResult> {
    // PayPal webhook verification is more complex
    // In production, you should verify the webhook signature
    // See: https://developer.paypal.com/docs/api-basics/notifications/webhooks/rest/

    try {
      const body = typeof payload === 'string' ? JSON.parse(payload) : JSON.parse(payload.toString())

      const eventType = body.event_type
      const resource = body.resource

      // Extract order ID from the resource
      const orderId = resource?.custom_id || resource?.purchase_units?.[0]?.custom_id

      return {
        success: true,
        eventType,
        orderId,
        paymentIntentId: resource?.id,
      }
    } catch (error) {
      console.error('[PayPal] Webhook error:', error)
      return {
        success: false,
        eventType: '',
        error: error instanceof Error ? error.message : 'Webhook processing failed',
      }
    }
  },
}

/**
 * Get PayPal order details
 */
export async function getPayPalOrder(orderId: string) {
  const accessToken = await getAccessToken()

  if (!accessToken) return null

  try {
    const response = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })

    return await response.json()
  } catch (error) {
    console.error('[PayPal] Error getting order:', error)
    return null
  }
}

/**
 * Create a PayPal refund
 */
export async function createPayPalRefund(captureId: string, amount?: number, currency?: string) {
  const accessToken = await getAccessToken()

  if (!accessToken) {
    return { success: false, error: 'PayPal not configured' }
  }

  try {
    const body: Record<string, unknown> = {}

    if (amount && currency) {
      body.amount = {
        value: amount.toFixed(2),
        currency_code: currency.toUpperCase(),
      }
    }

    const response = await fetch(
      `${PAYPAL_API_BASE}/v2/payments/captures/${captureId}/refund`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(body),
      }
    )

    const data = await response.json()

    if (data.status === 'COMPLETED') {
      return {
        success: true,
        refundId: data.id,
        amount: parseFloat(data.amount?.value || '0'),
      }
    }

    return {
      success: false,
      error: data.message || 'Refund failed',
    }
  } catch (error) {
    console.error('[PayPal] Error creating refund:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
