import type { CollectionConfig, Field } from 'payload'
import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'

// Link fields for navigation items
const linkFields: Field[] = [
  {
    type: 'row',
    fields: [
      {
        name: 'type',
        type: 'radio',
        admin: {
          layout: 'horizontal',
          width: '50%',
        },
        defaultValue: 'custom',
        options: [
          { label: 'Internal', value: 'reference' },
          { label: 'Custom URL', value: 'custom' },
        ],
      },
      {
        name: 'newTab',
        type: 'checkbox',
        admin: {
          width: '50%',
          style: { alignSelf: 'flex-end' },
        },
        label: 'Open in new tab',
      },
    ],
  },
  {
    name: 'reference',
    type: 'relationship',
    relationTo: ['pages', 'posts'],
    admin: {
      condition: (_, siblingData) => siblingData?.type === 'reference',
    },
    label: 'Document to link to',
  },
  {
    name: 'url',
    type: 'text',
    admin: {
      condition: (_, siblingData) => siblingData?.type === 'custom',
    },
    label: 'Custom URL',
  },
]

// Child nav item fields (no further nesting)
const childItemFields: Field[] = [
  {
    name: 'label',
    type: 'text',
    required: true,
  },
  {
    name: 'description',
    type: 'textarea',
    admin: {
      description: 'Optional description for mega menu style dropdowns',
    },
  },
  {
    name: 'link',
    type: 'group',
    fields: linkFields,
  },
  {
    name: 'icon',
    type: 'text',
    admin: {
      description: 'Optional icon name (e.g., "home", "info")',
    },
  },
]

// Top-level nav item fields with children support
const navItemFields: Field[] = [
  {
    name: 'label',
    type: 'text',
    required: true,
  },
  {
    name: 'link',
    type: 'group',
    fields: linkFields,
  },
  {
    name: 'children',
    type: 'array',
    label: 'Dropdown Items',
    maxRows: 8,
    fields: childItemFields,
    admin: {
      initCollapsed: true,
      description: 'Add items for dropdown menu',
    },
  },
]

export const Navigation: CollectionConfig = {
  slug: 'navigation',
  admin: {
    useAsTitle: 'name',
    group: 'Globals',
    defaultColumns: ['name', 'updatedAt'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Name for this navigation menu (e.g., "Main Navigation", "Footer Navigation")',
      },
    },
    {
      name: 'items',
      type: 'array',
      label: 'Navigation Items',
      maxRows: 10,
      fields: navItemFields,
      admin: {
        initCollapsed: false,
        components: {
          RowLabel: '@/collections/Navigation/RowLabel#RowLabel',
        },
      },
    },
  ],
}
