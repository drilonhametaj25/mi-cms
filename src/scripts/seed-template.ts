/**
 * Seed Template CLI Script
 *
 * Usage: npx tsx src/scripts/seed-template.ts <template-name>
 *
 * Available templates:
 * - agency
 * - portfolio
 * - blog
 * - ecommerce
 * - saas
 * - restaurant
 * - corporate
 */

import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getTemplateNames, getTemplate } from '../templates'
import type { Page } from '../payload-types'

async function seedTemplate(templateName: string) {
  console.log(`\n🚀 Seeding template: ${templateName}\n`)

  const template = getTemplate(templateName)

  if (!template) {
    console.error(`❌ Template "${templateName}" not found.`)
    console.log('\nAvailable templates:')
    getTemplateNames().forEach((name) => {
      console.log(`  - ${name}`)
    })
    process.exit(1)
  }

  try {
    const payload = await getPayload({ config })

    console.log('📦 Creating navigation menu...')

    // Create navigation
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

    console.log(`  ✅ Navigation created: "${navigation.name}" (ID: ${navigation.id})`)

    console.log('\n⚙️ Updating header global...')

    // Update header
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

    console.log('\n🦶 Updating footer global...')

    // Update footer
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
        copyright: template.footer.copyright || '© {year} Company. All rights reserved.',
        description: template.footer.description,
      },
    })

    console.log('  ✅ Footer updated')

    console.log('\n📄 Creating pages...')

    // Create pages
    for (const page of template.pages) {
      try {
        // Check if page with this slug already exists
        const existing = await payload.find({
          collection: 'pages',
          where: {
            slug: { equals: page.slug },
          },
          limit: 1,
        })

        if (existing.docs.length > 0) {
          console.log(`  ⚠️  Page "${page.title}" (/${page.slug}) already exists, skipping...`)
          continue
        }

        const createdPage = await payload.create({
          collection: 'pages',
          draft: false,
          data: {
            title: page.title,
            slug: page.slug,
            hero: {
              type: 'none',
            },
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

        console.log(`  ✅ Page created: "${createdPage.title}" (/${createdPage.slug})`)
      } catch (error) {
        console.error(`  ❌ Error creating page "${page.title}":`, error)
      }
    }

    console.log('\n✨ Template seeded successfully!\n')
    console.log(`Template: ${template.name}`)
    console.log(`Description: ${template.description}`)
    console.log(`Pages created: ${template.pages.length}`)
    console.log('\n')
  } catch (error) {
    console.error('❌ Error seeding template:', error)
    process.exit(1)
  }

  process.exit(0)
}

// Main
const args = process.argv.slice(2)
const templateArg = args[0]

if (!templateArg) {
  console.log('\n📋 MiCMS Template Seeder\n')
  console.log('Usage: npx tsx src/scripts/seed-template.ts <template-name>\n')
  console.log('Available templates:')
  getTemplateNames().forEach((name) => {
    const template = getTemplate(name)
    console.log(`  - ${name}: ${template?.description}`)
  })
  console.log('\n')
  process.exit(0)
}

seedTemplate(templateArg)
