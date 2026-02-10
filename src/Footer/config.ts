import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Columns',
          fields: [
            {
              name: 'columns',
              type: 'array',
              label: 'Footer Columns',
              maxRows: 4,
              admin: {
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'links',
                  type: 'array',
                  label: 'Links',
                  maxRows: 8,
                  fields: [
                    {
                      name: 'label',
                      type: 'text',
                      required: true,
                    },
                    link({
                      appearances: false,
                      disableLabel: true,
                    }),
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Navigation',
          fields: [
            {
              name: 'navigation',
              type: 'relationship',
              relationTo: 'navigation',
              admin: {
                description: 'Optional: Select a navigation menu for footer links',
              },
            },
            {
              name: 'navItems',
              type: 'array',
              label: 'Legacy Nav Items',
              admin: {
                description: 'Fallback navigation items (used if no navigation menu is selected)',
                initCollapsed: true,
                components: {
                  RowLabel: '@/Footer/RowLabel#RowLabel',
                },
              },
              fields: [
                link({
                  appearances: false,
                }),
              ],
              maxRows: 6,
            },
          ],
        },
        {
          label: 'Social & Contact',
          fields: [
            {
              name: 'showSocialLinks',
              type: 'checkbox',
              defaultValue: true,
              label: 'Show Social Links',
              admin: {
                description: 'Display social links from Site Settings',
              },
            },
            {
              name: 'socialLinks',
              type: 'array',
              label: 'Social Links (Override)',
              admin: {
                description: 'Override site settings social links',
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Facebook', value: 'facebook' },
                    { label: 'Twitter / X', value: 'twitter' },
                    { label: 'Instagram', value: 'instagram' },
                    { label: 'LinkedIn', value: 'linkedin' },
                    { label: 'YouTube', value: 'youtube' },
                    { label: 'TikTok', value: 'tiktok' },
                    { label: 'GitHub', value: 'github' },
                    { label: 'Discord', value: 'discord' },
                  ],
                },
                {
                  name: 'url',
                  type: 'text',
                  required: true,
                  label: 'URL',
                },
              ],
            },
          ],
        },
        {
          label: 'Branding & Legal',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Footer logo (optional)',
              },
            },
            {
              name: 'description',
              type: 'textarea',
              admin: {
                description: 'Short description or tagline for the footer',
              },
            },
            {
              name: 'copyright',
              type: 'text',
              defaultValue: '© {year} Company. All rights reserved.',
              admin: {
                description: 'Copyright text. Use {year} for current year.',
              },
            },
            {
              name: 'legalLinks',
              type: 'array',
              label: 'Legal Links',
              admin: {
                description: 'Privacy Policy, Terms of Service, etc.',
              },
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  required: true,
                },
                link({
                  appearances: false,
                  disableLabel: true,
                }),
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
