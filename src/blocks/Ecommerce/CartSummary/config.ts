import type { Block } from 'payload'

export const CartSummary: Block = {
  slug: 'cartSummary',
  labels: {
    singular: 'Cart Summary',
    plural: 'Cart Summaries',
  },
  interfaceName: 'CartSummaryBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Your Cart',
    },
    {
      name: 'emptyCartMessage',
      type: 'text',
      defaultValue: 'Your cart is empty',
    },
    {
      name: 'emptyCartCta',
      type: 'text',
      defaultValue: 'Start Shopping',
    },
    {
      name: 'shopLink',
      type: 'text',
      defaultValue: '/shop',
      admin: {
        description: 'Link for the "Start Shopping" button when cart is empty',
      },
    },
    {
      name: 'showImages',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Product Images',
    },
    {
      name: 'showQuantityControls',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Quantity Controls',
    },
    {
      name: 'showRemoveButton',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Remove Button',
    },
    {
      name: 'showSubtotal',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Subtotal',
    },
    {
      name: 'showCheckoutButton',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Checkout Button',
    },
    {
      name: 'checkoutButtonText',
      type: 'text',
      defaultValue: 'Proceed to Checkout',
    },
    {
      name: 'compactMode',
      type: 'checkbox',
      defaultValue: false,
      label: 'Compact Mode',
      admin: {
        description: 'Use a more compact layout suitable for sidebars or widgets',
      },
    },
    {
      name: 'maxItems',
      type: 'number',
      defaultValue: 0,
      min: 0,
      admin: {
        description: 'Maximum items to show (0 = show all)',
      },
    },
  ],
}
