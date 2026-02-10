import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Navigation',
          fields: [
            {
              name: 'navigation',
              type: 'relationship',
              relationTo: 'navigation',
              admin: {
                description: 'Select a navigation menu to display in the header',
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
                  RowLabel: '@/Header/RowLabel#RowLabel',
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
          label: 'Branding',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Header logo (optional, uses site settings logo if not set)',
              },
            },
            {
              name: 'logoHeight',
              type: 'number',
              defaultValue: 40,
              admin: {
                description: 'Logo height in pixels',
              },
            },
          ],
        },
        {
          label: 'CTA Button',
          fields: [
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action Button',
              fields: [
                {
                  name: 'enabled',
                  type: 'checkbox',
                  defaultValue: false,
                  label: 'Show CTA Button',
                },
                {
                  name: 'label',
                  type: 'text',
                  admin: {
                    condition: (_, siblingData) => siblingData?.enabled,
                  },
                },
                {
                  name: 'link',
                  type: 'text',
                  admin: {
                    condition: (_, siblingData) => siblingData?.enabled,
                  },
                },
                {
                  name: 'style',
                  type: 'select',
                  defaultValue: 'primary',
                  options: [
                    { label: 'Primary', value: 'primary' },
                    { label: 'Secondary', value: 'secondary' },
                    { label: 'Outline', value: 'outline' },
                  ],
                  admin: {
                    condition: (_, siblingData) => siblingData?.enabled,
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Settings',
          fields: [
            {
              name: 'transparentMode',
              type: 'checkbox',
              defaultValue: false,
              label: 'Transparent Mode',
              admin: {
                description: 'Make header transparent on hero sections',
              },
            },
            {
              name: 'sticky',
              type: 'checkbox',
              defaultValue: true,
              label: 'Sticky Header',
              admin: {
                description: 'Keep header fixed at top when scrolling',
              },
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
