import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { generateOrderNumber } from './hooks/generateOrderNumber'
import { sendOrderConfirmation } from './hooks/sendOrderConfirmation'

export const Orders: CollectionConfig = {
  slug: 'orders',
  access: {
    // Anyone can create orders (guest checkout)
    create: () => true,
    // Only authenticated users can read (admin sees all, users see their own)
    read: authenticated,
    // Only admins can update
    update: authenticated,
    // Only admins can delete
    delete: authenticated,
  },
  admin: {
    defaultColumns: ['orderNumber', 'customerEmail', 'total', 'status', 'createdAt'],
    useAsTitle: 'orderNumber',
    group: 'E-commerce',
  },
  hooks: {
    beforeChange: [generateOrderNumber],
    afterChange: [sendOrderConfirmation],
  },
  fields: [
    {
      name: 'orderNumber',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        readOnly: true,
        description: 'Auto-generated order number',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Customer',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'customerEmail',
                  type: 'email',
                  required: true,
                  admin: { width: '50%' },
                },
                {
                  name: 'customerName',
                  type: 'text',
                  required: true,
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'user',
              type: 'relationship',
              relationTo: 'users',
              admin: {
                description: 'Linked user account (empty for guest checkout)',
              },
            },
          ],
        },
        {
          label: 'Items',
          fields: [
            {
              name: 'items',
              type: 'array',
              required: true,
              minRows: 1,
              admin: {
                description: 'Order line items',
              },
              fields: [
                {
                  name: 'product',
                  type: 'relationship',
                  relationTo: 'products',
                  admin: {
                    description: 'Reference to the product',
                  },
                },
                {
                  name: 'snapshotProductId',
                  type: 'text',
                  required: true,
                  admin: {
                    description: 'Product ID at time of order (snapshot)',
                  },
                },
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                  admin: {
                    description: 'Product title at time of order',
                  },
                },
                {
                  name: 'price',
                  type: 'number',
                  required: true,
                  min: 0,
                  admin: {
                    description: 'Price at time of order',
                  },
                },
                {
                  name: 'quantity',
                  type: 'number',
                  required: true,
                  min: 1,
                  defaultValue: 1,
                },
              ],
            },
          ],
        },
        {
          label: 'Totals',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'subtotal',
                  type: 'number',
                  required: true,
                  min: 0,
                  admin: { width: '25%' },
                },
                {
                  name: 'tax',
                  type: 'number',
                  defaultValue: 0,
                  min: 0,
                  admin: { width: '25%' },
                },
                {
                  name: 'shipping',
                  type: 'number',
                  defaultValue: 0,
                  min: 0,
                  admin: { width: '25%' },
                },
                {
                  name: 'total',
                  type: 'number',
                  required: true,
                  min: 0,
                  admin: { width: '25%' },
                },
              ],
            },
            {
              name: 'currency',
              type: 'select',
              defaultValue: 'EUR',
              options: [
                { label: 'EUR (€)', value: 'EUR' },
                { label: 'USD ($)', value: 'USD' },
                { label: 'GBP (£)', value: 'GBP' },
              ],
            },
          ],
        },
        {
          label: 'Shipping',
          fields: [
            {
              name: 'shippingAddress',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'firstName',
                      type: 'text',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'lastName',
                      type: 'text',
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  name: 'line1',
                  type: 'text',
                  label: 'Address Line 1',
                },
                {
                  name: 'line2',
                  type: 'text',
                  label: 'Address Line 2',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'city',
                      type: 'text',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'state',
                      type: 'text',
                      label: 'State/Province',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'postalCode',
                      type: 'text',
                      admin: { width: '33%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'country',
                      type: 'text',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'phone',
                      type: 'text',
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Billing',
          fields: [
            {
              name: 'billingAddress',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'firstName',
                      type: 'text',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'lastName',
                      type: 'text',
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  name: 'line1',
                  type: 'text',
                  label: 'Address Line 1',
                },
                {
                  name: 'line2',
                  type: 'text',
                  label: 'Address Line 2',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'city',
                      type: 'text',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'state',
                      type: 'text',
                      label: 'State/Province',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'postalCode',
                      type: 'text',
                      admin: { width: '33%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'country',
                      type: 'text',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'phone',
                      type: 'text',
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Payment',
          fields: [
            {
              name: 'paymentMethod',
              type: 'select',
              options: [
                { label: 'Stripe', value: 'stripe' },
                { label: 'PayPal', value: 'paypal' },
              ],
            },
            {
              name: 'paymentIntentId',
              type: 'text',
              admin: {
                readOnly: true,
                description: 'Stripe PaymentIntent ID or PayPal Order ID',
              },
            },
          ],
        },
      ],
    },
    // Sidebar fields
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      required: true,
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Paid', value: 'paid' },
        { label: 'Shipped', value: 'shipped' },
        { label: 'Delivered', value: 'delivered' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Refunded', value: 'refunded' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
}
