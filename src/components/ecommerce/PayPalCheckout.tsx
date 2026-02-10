'use client'

import React, { useState } from 'react'
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js'
import { Loader2 } from 'lucide-react'

interface PayPalCheckoutProps {
  orderId: string
  onSuccess: () => void
  onError: (error: string) => void
  onCancel?: () => void
}

const paypalClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID

function PayPalButtonsWrapper({ orderId, onSuccess, onError, onCancel }: PayPalCheckoutProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  return (
    <div className="space-y-4">
      {isProcessing && (
        <div className="flex items-center justify-center py-4">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          <span className="ml-2 text-muted-foreground">Processing payment...</span>
        </div>
      )}

      <PayPalButtons
        style={{
          layout: 'vertical',
          color: 'gold',
          shape: 'rect',
          label: 'pay',
        }}
        disabled={isProcessing}
        forceReRender={[orderId]}
        createOrder={async () => {
          // The order is already created on our server
          // Return the PayPal order ID
          return orderId
        }}
        onApprove={async (data) => {
          setIsProcessing(true)

          try {
            // Capture the payment on our server
            const response = await fetch('/api/paypal/capture', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                orderId: data.orderID,
              }),
            })

            const result = await response.json()

            if (result.success) {
              onSuccess()
            } else {
              onError(result.error || 'Payment capture failed')
            }
          } catch (error) {
            onError(error instanceof Error ? error.message : 'Payment failed')
          } finally {
            setIsProcessing(false)
          }
        }}
        onError={(err) => {
          console.error('[PayPal] Error:', err)
          onError('PayPal payment failed. Please try again.')
        }}
        onCancel={() => {
          if (onCancel) {
            onCancel()
          }
        }}
      />

      <p className="text-xs text-muted-foreground text-center">
        You will be redirected to PayPal to complete your payment securely.
      </p>
    </div>
  )
}

export function PayPalCheckout(props: PayPalCheckoutProps) {
  if (!paypalClientId) {
    return (
      <div className="p-4 bg-destructive/10 text-destructive rounded-lg">
        <p>PayPal is not configured. Please contact support.</p>
      </div>
    )
  }

  return (
    <PayPalScriptProvider
      options={{
        clientId: paypalClientId,
        currency: 'EUR',
        intent: 'capture',
      }}
    >
      <PayPalButtonsWrapper {...props} />
    </PayPalScriptProvider>
  )
}
