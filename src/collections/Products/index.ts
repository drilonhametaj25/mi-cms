import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { slugField } from 'payload'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { syncToStripe } from './hooks/syncToStripe'
import { populateCreatedBy } from './hooks/populateCreatedBy'
import { revalidateProduct, revalidateProductDelete } from './hooks/revalidateProduct'

export const Products: CollectionConfig = {
  slug: 'products',
  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['name', 'price', 'stock', 'status', 'updatedAt'],
    useAsTitle: 'name',
    group: 'E-commerce',
  },
  hooks: {
    beforeChange: [populateCreatedBy],
    afterChange: [syncToStripe, revalidateProduct],
    afterDelete: [revalidateProductDelete],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'shortDescription',
              type: 'textarea',
              admin: {
                description: 'Brief description shown in product cards',
              },
            },
            {
              name: 'description',
              type: 'richText',
              admin: {
                description: 'Full product description',
              },
            },
            {
              name: 'images',
              type: 'array',
              minRows: 1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
                {
                  name: 'alt',
                  type: 'text',
                },
              ],
            },
          ],
        },
        {
          label: 'Pricing',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'price',
                  type: 'number',
                  required: true,
                  min: 0,
                  admin: {
                    description: 'Regular price',
                    width: '33%',
                  },
                },
                {
                  name: 'salePrice',
                  type: 'number',
                  min: 0,
                  admin: {
                    description: 'Sale price (leave empty if not on sale)',
                    width: '33%',
                  },
                },
                {
                  name: 'compareAtPrice',
                  type: 'number',
                  min: 0,
                  admin: {
                    description: 'Original price for strikethrough display',
                    width: '33%',
                  },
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
          label: 'Inventory',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'sku',
                  type: 'text',
                  admin: {
                    description: 'Stock Keeping Unit',
                    width: '50%',
                  },
                },
                {
                  name: 'stock',
                  type: 'number',
                  defaultValue: 0,
                  min: 0,
                  admin: {
                    description: 'Available quantity',
                    width: '50%',
                  },
                },
              ],
            },
            {
              name: 'trackInventory',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description: 'Track stock levels',
              },
            },
          ],
        },
        {
          label: 'Organization',
          fields: [
            {
              name: 'productType',
              type: 'select',
              defaultValue: 'physical',
              options: [
                { label: 'Physical', value: 'physical' },
                { label: 'Digital', value: 'digital' },
              ],
              admin: {
                description: 'Type of product (affects shipping)',
              },
            },
            {
              name: 'categories',
              type: 'relationship',
              relationTo: 'product-categories',
              hasMany: true,
            },
            {
              name: 'featured',
              type: 'checkbox',
              defaultValue: false,
              admin: {
                description: 'Show in featured products',
              },
            },
            {
              name: 'status',
              type: 'select',
              defaultValue: 'draft',
              options: [
                { label: 'Draft', value: 'draft' },
                { label: 'Active', value: 'active' },
                { label: 'Archived', value: 'archived' },
              ],
              admin: {
                position: 'sidebar',
              },
            },
          ],
        },
        {
          label: 'Stripe',
          fields: [
            {
              name: 'stripeProductId',
              type: 'text',
              admin: {
                readOnly: true,
                description: 'Stripe Product ID (auto-synced)',
              },
            },
            {
              name: 'stripePriceId',
              type: 'text',
              admin: {
                readOnly: true,
                description: 'Stripe Price ID (auto-synced)',
              },
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    slugField(),
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'User who created this product',
      },
    },
  ],
}
