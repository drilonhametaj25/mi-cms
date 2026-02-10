import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const SocialLinks: Block = {
  slug: 'socialLinks',
  interfaceName: 'SocialLinksBlock',
  labels: {
    singular: 'Social Links',
    plural: 'Social Links',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Subtitle',
    },
    {
      name: 'links',
      type: 'array',
      label: 'Social Links',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'platform',
          type: 'select',
          label: 'Platform',
          required: true,
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Twitter/X', value: 'twitter' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'TikTok', value: 'tiktok' },
            { label: 'GitHub', value: 'github' },
            { label: 'Discord', value: 'discord' },
            { label: 'Telegram', value: 'telegram' },
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'Email', value: 'email' },
            { label: 'Website', value: 'website' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          label: 'Custom Label',
          admin: {
            description: 'Override default platform name',
          },
        },
      ],
    },
    {
      name: 'style',
      type: 'select',
      label: 'Display Style',
      defaultValue: 'icons',
      options: [
        { label: 'Icons Only', value: 'icons' },
        { label: 'Icons with Labels', value: 'icons-labels' },
        { label: 'Buttons', value: 'buttons' },
      ],
    },
    {
      name: 'size',
      type: 'select',
      label: 'Icon Size',
      defaultValue: 'medium',
      options: [
        { label: 'Small', value: 'small' },
        { label: 'Medium', value: 'medium' },
        { label: 'Large', value: 'large' },
      ],
    },
    {
      name: 'alignment',
      type: 'select',
      label: 'Alignment',
      defaultValue: 'center',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    spacing,
    animationConfig,
  ],
}
