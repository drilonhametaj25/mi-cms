import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Newsletter: Block = {
  slug: 'newsletter',
  interfaceName: 'NewsletterBlock',
  labels: {
    singular: 'Newsletter',
    plural: 'Newsletters',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
      defaultValue: 'Subscribe to our newsletter',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      defaultValue: 'Get the latest updates delivered to your inbox.',
    },
    {
      name: 'placeholder',
      type: 'text',
      label: 'Email Placeholder',
      defaultValue: 'Enter your email',
    },
    {
      name: 'buttonText',
      type: 'text',
      label: 'Button Text',
      defaultValue: 'Subscribe',
    },
    {
      name: 'successMessage',
      type: 'text',
      label: 'Success Message',
      defaultValue: 'Thank you for subscribing!',
    },
    {
      name: 'style',
      type: 'select',
      label: 'Style',
      defaultValue: 'inline',
      options: [
        { label: 'Inline', value: 'inline' },
        { label: 'Stacked', value: 'stacked' },
        { label: 'Card', value: 'card' },
      ],
    },
    {
      name: 'showPrivacyNote',
      type: 'checkbox',
      label: 'Show Privacy Note',
      defaultValue: true,
    },
    {
      name: 'privacyNote',
      type: 'text',
      label: 'Privacy Note',
      defaultValue: 'We respect your privacy. Unsubscribe at any time.',
      admin: {
        condition: (_, siblingData) => siblingData?.showPrivacyNote,
      },
    },
    {
      name: 'formAction',
      type: 'text',
      label: 'Form Action URL',
      admin: {
        description: 'URL to submit the newsletter form (e.g., Mailchimp, ConvertKit)',
      },
    },
    spacing,
    animationConfig,
  ],
}
