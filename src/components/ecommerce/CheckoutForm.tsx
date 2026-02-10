'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/stores/cart'
import { AddressForm } from './AddressForm'
import { OrderSummary } from './OrderSummary'
import { StripeCheckout } from './StripeCheckout'
import { PayPalCheckout } from './PayPalCheckout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Loader2, CreditCard, ArrowRight, ArrowLeft } from 'lucide-react'
import type { Address, PaymentMethod } from '@/lib/payments/types'

type CheckoutStep = 'info' | 'shipping' | 'payment'

interface CheckoutFormProps {
  onComplete?: (orderId: string) => void
}

export function CheckoutForm({ onComplete }: CheckoutFormProps) {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)

  const [step, setStep] = useState<CheckoutStep>('info')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Form state
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [shippingAddress, setShippingAddress] = useState<Address>({
    firstName: '',
    lastName: '',
    line1: '',
    city: '',
    postalCode: '',
    country: '',
  })
  const [billingAddress, setBillingAddress] = useState<Address>({
    firstName: '',
    lastName: '',
    line1: '',
    city: '',
    postalCode: '',
    country: '',
  })
  const [sameAsShipping, setSameAsShipping] = useState(true)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('stripe')

  // Payment state
  const [orderId, setOrderId] = useState<string | null>(null)
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [paypalOrderId, setPaypalOrderId] = useState<string | null>(null)

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !name) {
      setError('Please fill in all required fields')
      return
    }
    setError(null)
    setStep('shipping')
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!shippingAddress.line1 || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.country) {
      setError('Please fill in all required address fields')
      return
    }
    setError(null)
    setStep('payment')
  }

  const handleCheckout = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name,
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
          shippingAddress,
          billingAddress: sameAsShipping ? shippingAddress : billingAddress,
          paymentMethod,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Checkout failed')
      }

      setOrderId(data.orderId)

      if (paymentMethod === 'stripe' && data.clientSecret) {
        setClientSecret(data.clientSecret)
      } else if (paymentMethod === 'paypal' && data.paymentId) {
        setPaypalOrderId(data.paymentId)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePaymentSuccess = () => {
    clearCart()
    if (onComplete && orderId) {
      onComplete(orderId)
    } else {
      router.push(`/shop/checkout/success?order=${orderId}`)
    }
  }

  const handlePaymentError = (errorMessage: string) => {
    setError(errorMessage)
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Your cart is empty</p>
        <Button asChild>
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main checkout form */}
      <div className="lg:col-span-2 space-y-8">
        {error && (
          <div className="p-4 bg-destructive/10 text-destructive rounded-lg">
            {error}
          </div>
        )}

        {/* Step 1: Contact Info */}
        {step === 'info' && (
          <form onSubmit={handleInfoSubmit} className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Continue to Shipping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        )}

        {/* Step 2: Shipping Address */}
        {step === 'shipping' && (
          <form onSubmit={handleShippingSubmit} className="space-y-6">
            <AddressForm
              title="Shipping Address"
              defaultValues={shippingAddress}
              onChange={setShippingAddress}
            />

            <div className="flex items-center space-x-2">
              <Checkbox
                id="sameAsShipping"
                checked={sameAsShipping}
                onCheckedChange={(checked) => setSameAsShipping(checked === true)}
              />
              <Label htmlFor="sameAsShipping">
                Billing address same as shipping
              </Label>
            </div>

            {!sameAsShipping && (
              <AddressForm
                title="Billing Address"
                defaultValues={billingAddress}
                onChange={setBillingAddress}
              />
            )}

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep('info')}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button type="submit" className="flex-1" size="lg">
                Continue to Payment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        )}

        {/* Step 3: Payment */}
        {step === 'payment' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Payment Method</h2>

            {!clientSecret && !paypalOrderId && (
              <>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="stripe" id="stripe" />
                    <Label htmlFor="stripe" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        <span>Credit / Debit Card</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Pay securely with Stripe
                      </p>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="paypal" id="paypal" />
                    <Label htmlFor="paypal" className="flex-1 cursor-pointer">
                      <div className="font-semibold">PayPal</div>
                      <p className="text-sm text-muted-foreground">
                        Pay with your PayPal account
                      </p>
                    </Label>
                  </div>
                </RadioGroup>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep('shipping')}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    onClick={handleCheckout}
                    className="flex-1"
                    size="lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Proceed to Payment
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </>
            )}

            {/* Stripe Payment Form */}
            {clientSecret && paymentMethod === 'stripe' && (
              <StripeCheckout
                clientSecret={clientSecret}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            )}

            {/* PayPal Payment */}
            {paypalOrderId && paymentMethod === 'paypal' && (
              <PayPalCheckout
                orderId={paypalOrderId}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            )}
          </div>
        )}
      </div>

      {/* Order Summary Sidebar */}
      <div className="lg:sticky lg:top-24 h-fit">
        <OrderSummary />
      </div>
    </div>
  )
}
