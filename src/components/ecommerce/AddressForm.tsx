'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Address } from '@/lib/payments/types'

interface AddressFormProps {
  title: string
  defaultValues?: Partial<Address>
  onChange: (address: Address) => void
  disabled?: boolean
}

export function AddressForm({
  title,
  defaultValues,
  onChange,
  disabled = false,
}: AddressFormProps) {
  const { register, watch } = useForm<Address>({
    defaultValues: {
      firstName: '',
      lastName: '',
      line1: '',
      line2: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
      phone: '',
      ...defaultValues,
    },
  })

  // Watch all fields and call onChange when any field changes
  React.useEffect(() => {
    const subscription = watch((value) => {
      onChange(value as Address)
    })
    return () => subscription.unsubscribe()
  }, [watch, onChange])

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{title}</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            {...register('firstName', { required: true })}
            disabled={disabled}
            placeholder="John"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            {...register('lastName', { required: true })}
            disabled={disabled}
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="line1">Address Line 1</Label>
        <Input
          id="line1"
          {...register('line1', { required: true })}
          disabled={disabled}
          placeholder="123 Main Street"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="line2">Address Line 2 (Optional)</Label>
        <Input
          id="line2"
          {...register('line2')}
          disabled={disabled}
          placeholder="Apt 4B"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            {...register('city', { required: true })}
            disabled={disabled}
            placeholder="New York"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">State/Province</Label>
          <Input
            id="state"
            {...register('state')}
            disabled={disabled}
            placeholder="NY"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="postalCode">Postal Code</Label>
          <Input
            id="postalCode"
            {...register('postalCode', { required: true })}
            disabled={disabled}
            placeholder="10001"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Input
            id="country"
            {...register('country', { required: true })}
            disabled={disabled}
            placeholder="United States"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone (Optional)</Label>
        <Input
          id="phone"
          type="tel"
          {...register('phone')}
          disabled={disabled}
          placeholder="+1 (555) 123-4567"
        />
      </div>
    </div>
  )
}
