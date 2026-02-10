/**
 * Seed E-commerce Data Script
 *
 * Creates a complete e-commerce experience with:
 * - Product categories
 * - Sample products
 * - E-commerce template pages
 *
 * Usage: npx tsx src/scripts/seed-ecommerce.ts
 */

import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getTemplate } from '../templates'
import type { Page } from '../payload-types'

interface CategoryData {
  name: string
  slug: string
  description: string
}

interface ProductData {
  name: string
  slug: string
  shortDescription: string
  price: number
  salePrice?: number
  categorySlug: string
  featured: boolean
  sku: string
}

const categories: CategoryData[] = [
  {
    name: 'Clothing',
    slug: 'clothing',
    description: 'Stylish apparel for every occasion',
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Complete your look with our accessories',
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Beautiful items for your space',
  },
  {
    name: 'Gifts',
    slug: 'gifts',
    description: 'Perfect presents for loved ones',
  },
]

const products: ProductData[] = [
  // Clothing
  {
    name: 'Classic Cotton T-Shirt',
    slug: 'classic-cotton-tshirt',
    shortDescription: 'Premium cotton t-shirt with a relaxed fit. Perfect for everyday wear.',
    price: 29.99,
    categorySlug: 'clothing',
    featured: true,
    sku: 'CLO-TSH-001',
  },
  {
    name: 'Slim Fit Jeans',
    slug: 'slim-fit-jeans',
    shortDescription: 'Modern slim fit jeans in classic indigo. Comfortable stretch denim.',
    price: 79.99,
    categorySlug: 'clothing',
    featured: false,
    sku: 'CLO-JNS-001',
  },
  {
    name: 'Wool Blend Sweater',
    slug: 'wool-blend-sweater',
    shortDescription: 'Cozy wool blend sweater for cooler days. Available in multiple colors.',
    price: 89.99,
    salePrice: 69.99,
    categorySlug: 'clothing',
    featured: true,
    sku: 'CLO-SWT-001',
  },
  // Accessories
  {
    name: 'Leather Wallet',
    slug: 'leather-wallet',
    shortDescription: 'Handcrafted genuine leather wallet with RFID protection.',
    price: 49.99,
    categorySlug: 'accessories',
    featured: true,
    sku: 'ACC-WLT-001',
  },
  {
    name: 'Canvas Backpack',
    slug: 'canvas-backpack',
    shortDescription: 'Durable canvas backpack with laptop compartment. Perfect for work or travel.',
    price: 69.99,
    categorySlug: 'accessories',
    featured: false,
    sku: 'ACC-BAG-001',
  },
  {
    name: 'Minimalist Watch',
    slug: 'minimalist-watch',
    shortDescription: 'Elegant minimalist watch with genuine leather strap.',
    price: 149.99,
    salePrice: 119.99,
    categorySlug: 'accessories',
    featured: true,
    sku: 'ACC-WCH-001',
  },
  // Home & Living
  {
    name: 'Ceramic Vase Set',
    slug: 'ceramic-vase-set',
    shortDescription: 'Set of 3 handcrafted ceramic vases. Modern minimalist design.',
    price: 45.99,
    categorySlug: 'home-living',
    featured: false,
    sku: 'HOM-VAS-001',
  },
  {
    name: 'Linen Throw Blanket',
    slug: 'linen-throw-blanket',
    shortDescription: 'Soft linen throw blanket. Perfect for the sofa or bedroom.',
    price: 79.99,
    categorySlug: 'home-living',
    featured: true,
    sku: 'HOM-BLK-001',
  },
  {
    name: 'Scented Candle Collection',
    slug: 'scented-candle-collection',
    shortDescription: 'Set of 3 soy wax candles with natural fragrances.',
    price: 34.99,
    categorySlug: 'home-living',
    featured: false,
    sku: 'HOM-CND-001',
  },
  // Gifts
  {
    name: 'Gift Box - Wellness',
    slug: 'gift-box-wellness',
    shortDescription: 'Curated wellness gift box with bath bombs, candles, and skincare.',
    price: 89.99,
    categorySlug: 'gifts',
    featured: true,
    sku: 'GFT-WEL-001',
  },
  {
    name: 'Gift Box - Gourmet',
    slug: 'gift-box-gourmet',
    shortDescription: 'Artisan food gift box with chocolates, coffee, and treats.',
    price: 59.99,
    categorySlug: 'gifts',
    featured: false,
    sku: 'GFT-GOU-001',
  },
  {
    name: 'Digital Gift Card',
    slug: 'digital-gift-card',
    shortDescription: 'Digital gift card delivered instantly via email.',
    price: 50.0,
    categorySlug: 'gifts',
    featured: false,
    sku: 'GFT-CRD-001',
  },
]

async function seedEcommerce() {
  console.log('\n🛒 Seeding E-commerce Data\n')
  console.log('=' .repeat(50))

  try {
    const payload = await getPayload({ config })

    // Create categories
    console.log('\n📁 Creating product categories...')
    const categoryMap: Record<string, number> = {}

    for (const cat of categories) {
      try {
        // Check if category exists
        const existing = await payload.find({
          collection: 'product-categories',
          where: { slug: { equals: cat.slug } },
          limit: 1,
        })

        if (existing.docs.length > 0) {
          console.log(`  ⚠️  Category "${cat.name}" already exists`)
          categoryMap[cat.slug] = existing.docs[0].id as number
        } else {
          const created = await payload.create({
            collection: 'product-categories',
            data: {
              name: cat.name,
              slug: cat.slug,
              description: cat.description,
            },
          })
          console.log(`  ✅ Created category: ${cat.name}`)
          categoryMap[cat.slug] = created.id as number
        }
      } catch (error) {
        console.error(`  ❌ Error creating category "${cat.name}":`, error)
      }
    }

    // Create products
    console.log('\n📦 Creating products...')
    let productsCreated = 0

    for (const prod of products) {
      try {
        // Check if product exists
        const existing = await payload.find({
          collection: 'products',
          where: { slug: { equals: prod.slug } },
          limit: 1,
        })

        if (existing.docs.length > 0) {
          console.log(`  ⚠️  Product "${prod.name}" already exists`)
          continue
        }

        const categoryId = categoryMap[prod.categorySlug]

        await payload.create({
          collection: 'products',
          data: {
            name: prod.name,
            slug: prod.slug,
            shortDescription: prod.shortDescription,
            price: prod.price,
            salePrice: prod.salePrice,
            currency: 'EUR',
            sku: prod.sku,
            stock: 100,
            trackInventory: true,
            productType: 'physical',
            categories: categoryId ? [categoryId] : [],
            featured: prod.featured,
            status: 'active',
          },
        })
        console.log(`  ✅ Created product: ${prod.name} (€${prod.price})`)
        productsCreated++
      } catch (error) {
        console.error(`  ❌ Error creating product "${prod.name}":`, error)
      }
    }

    // Seed ecommerce template
    console.log('\n📄 Seeding E-commerce template...')
    const template = getTemplate('ecommerce')

    if (!template) {
      console.error('❌ E-commerce template not found!')
      process.exit(1)
    }

    // Create navigation
    console.log('\n📋 Creating navigation menu...')
    const navigation = await payload.create({
      collection: 'navigation',
      data: {
        name: template.navigation.name,
        items: template.navigation.items.map((item) => ({
          label: item.label,
          link: {
            type: item.link.type,
            url: item.link.url,
            newTab: item.link.newTab || false,
          },
          children: item.children?.map((child) => ({
            label: child.label,
            link: {
              type: child.link.type,
              url: child.link.url,
              newTab: child.link.newTab || false,
            },
          })),
        })),
      },
    })
    console.log(`  ✅ Navigation created: "${navigation.name}"`)

    // Update header
    console.log('\n⚙️ Updating header global...')
    await payload.updateGlobal({
      slug: 'header',
      data: {
        navigation: navigation.id,
        transparentMode: template.header.transparentMode || false,
        sticky: template.header.sticky !== false,
        cta: template.header.cta
          ? {
              enabled: template.header.cta.enabled,
              label: template.header.cta.label,
              link: template.header.cta.link,
              style: template.header.cta.style,
            }
          : undefined,
      },
    })
    console.log('  ✅ Header updated')

    // Update footer
    console.log('\n🦶 Updating footer global...')
    await payload.updateGlobal({
      slug: 'footer',
      data: {
        columns: template.footer.columns?.map((col) => ({
          title: col.title,
          links: col.links.map((link) => ({
            label: link.label,
            link: {
              type: link.link.type,
              url: link.link.url,
              newTab: link.link.newTab || false,
            },
          })),
        })),
        socialLinks: template.footer.socialLinks,
        copyright: template.footer.copyright || '© {year} Shop. All rights reserved.',
        description: template.footer.description,
      },
    })
    console.log('  ✅ Footer updated')

    // Create pages
    console.log('\n📄 Creating pages...')
    let pagesCreated = 0

    for (const page of template.pages) {
      try {
        // Check if page exists
        const existing = await payload.find({
          collection: 'pages',
          where: { slug: { equals: page.slug } },
          limit: 1,
        })

        if (existing.docs.length > 0) {
          console.log(`  ⚠️  Page "${page.title}" already exists`)
          continue
        }

        await payload.create({
          collection: 'pages',
          draft: false,
          data: {
            title: page.title,
            slug: page.slug,
            hero: { type: 'none' },
            layout: page.layout as unknown as Page['layout'],
            meta: page.meta
              ? {
                  title: page.meta.title,
                  description: page.meta.description,
                }
              : undefined,
            _status: 'published',
          },
        })
        console.log(`  ✅ Page created: "${page.title}" (/${page.slug})`)
        pagesCreated++
      } catch (error) {
        console.error(`  ❌ Error creating page "${page.title}":`, error)
      }
    }

    // Summary
    console.log('\n' + '=' .repeat(50))
    console.log('\n✨ E-commerce seeding complete!\n')
    console.log(`  Categories: ${Object.keys(categoryMap).length}`)
    console.log(`  Products: ${productsCreated}`)
    console.log(`  Pages: ${pagesCreated}`)
    console.log('\n📍 You can now visit:')
    console.log('   - Homepage: http://localhost:3000/')
    console.log('   - Shop: http://localhost:3000/shop')
    console.log('   - Cart: http://localhost:3000/shop/cart')
    console.log('   - Admin: http://localhost:3000/admin')
    console.log('\n')
  } catch (error) {
    console.error('❌ Error seeding e-commerce:', error)
    process.exit(1)
  }

  process.exit(0)
}

seedEcommerce()
