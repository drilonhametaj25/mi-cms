/**
 * Seed Restaurant Premium Template with Awwwards-Style Animations
 *
 * Creates a stunning restaurant site with:
 * - AnimatedHero with elegant split text
 * - Marquee with scrolling atmosphere text
 * - Counter with restaurant stats
 * - StaggeredGrid for menu items
 * - KineticTypography for chef quotes
 * - SplitScreen for story
 * - TiltCard for chef/team
 *
 * Usage: npx tsx src/scripts/seed-restaurant-premium.ts
 */

import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Page, Media } from '../payload-types'
import https from 'https'
import fs from 'fs'
import path from 'path'

// Restaurant food photography from Unsplash
const RESTAURANT_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
    alt: 'Elegant gourmet dish',
    filename: 'gourmet-dish.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80',
    alt: 'Fresh pasta dish',
    filename: 'pasta-dish.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80',
    alt: 'Grilled steak',
    filename: 'steak-dish.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=1200&q=80',
    alt: 'Artistic dessert',
    filename: 'dessert-dish.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1200&q=80',
    alt: 'Professional chef',
    filename: 'chef-portrait.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&q=80',
    alt: 'Restaurant interior',
    filename: 'restaurant-interior.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80',
    alt: 'Fine dining appetizer',
    filename: 'appetizer-dish.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&q=80',
    alt: 'Fresh salad',
    filename: 'salad-dish.jpg',
  },
]

// Download image from URL
async function downloadImage(url: string, filepath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath)
    https
      .get(url, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          const redirectUrl = response.headers.location
          if (redirectUrl) {
            file.close()
            fs.unlinkSync(filepath)
            downloadImage(redirectUrl, filepath).then(resolve).catch(reject)
            return
          }
        }
        response.pipe(file)
        file.on('finish', () => {
          file.close()
          resolve()
        })
      })
      .on('error', (err) => {
        fs.unlink(filepath, () => {})
        reject(err)
      })
  })
}

// Create media entries with restaurant images
async function createRestaurantMedia(
  payload: Awaited<ReturnType<typeof getPayload>>,
): Promise<Media[]> {
  const tempDir = path.resolve(process.cwd(), 'temp-images')

  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true })
  }

  const createdMedia: Media[] = []

  for (const img of RESTAURANT_IMAGES) {
    try {
      const existing = await payload.find({
        collection: 'media',
        where: { alt: { equals: img.alt } },
        limit: 1,
      })

      if (existing.docs.length > 0) {
        console.log(`  ⚠️  Image "${img.alt}" already exists`)
        createdMedia.push(existing.docs[0])
        continue
      }

      const tempPath = path.join(tempDir, img.filename)
      console.log(`  📥 Downloading: ${img.filename}...`)
      await downloadImage(img.url, tempPath)

      const media = await payload.create({
        collection: 'media',
        data: {
          alt: img.alt,
        },
        filePath: tempPath,
      })

      console.log(`  ✅ Uploaded: ${img.alt}`)
      createdMedia.push(media)

      fs.unlinkSync(tempPath)
    } catch (error) {
      console.error(`  ❌ Error with image "${img.alt}":`, error)
    }
  }

  if (fs.existsSync(tempDir)) {
    fs.rmdirSync(tempDir, { recursive: true })
  }

  return createdMedia
}

// Elegant animation config for restaurant
const elegantAnim = (preset: string, scrub = false) => ({
  enabled: true,
  preset,
  intensity: 'dramatic' as const,
  trigger: 'scroll' as const,
  duration: 1.4,
  delay: 0,
  easing: 'power2.out',
  scrub,
})

async function seedRestaurantPremium() {
  console.log('\n🍽️ Seeding Restaurant Premium Template with Awwwards-Style Animations\n')
  console.log('='.repeat(60))

  try {
    const payload = await getPayload({ config })

    // Create restaurant images
    console.log('\n🖼️ Creating restaurant images...')
    const restaurantMedia = await createRestaurantMedia(payload)
    const getMediaId = (index: number) =>
      restaurantMedia[index % restaurantMedia.length]?.id || null

    // Create navigation
    console.log('\n📋 Creating navigation...')
    let navigation
    try {
      const existingNav = await payload.find({
        collection: 'navigation',
        where: { name: { equals: 'Restaurant Premium' } },
        limit: 1,
      })
      if (existingNav.docs.length > 0) {
        navigation = existingNav.docs[0]
        console.log('  ⚠️  Navigation already exists')
      } else {
        navigation = await payload.create({
          collection: 'navigation',
          data: {
            name: 'Restaurant Premium',
            items: [
              { label: 'Home', link: { type: 'custom', url: '/', newTab: false } },
              { label: 'Menu', link: { type: 'custom', url: '/menu', newTab: false } },
              { label: 'About', link: { type: 'custom', url: '/about', newTab: false } },
              { label: 'Reservations', link: { type: 'custom', url: '/reservations', newTab: false } },
            ],
          },
        })
        console.log('  ✅ Navigation created')
      }
    } catch {
      console.log('  ⚠️  Error creating navigation, continuing...')
    }

    // Update header
    console.log('\n⚙️ Updating header...')
    try {
      await payload.updateGlobal({
        slug: 'header',
        data: {
          navigation: navigation?.id,
          transparentMode: true,
          sticky: true,
          cta: {
            enabled: true,
            label: 'Reserve',
            link: '/reservations',
            style: 'primary',
          },
        },
      })
      console.log('  ✅ Header updated')
    } catch {
      console.log('  ⚠️  Error updating header')
    }

    // Update footer
    console.log('\n🦶 Updating footer...')
    try {
      await payload.updateGlobal({
        slug: 'footer',
        data: {
          columns: [
            {
              title: 'Visit Us',
              links: [
                { label: 'Menu', link: { type: 'custom', url: '/menu', newTab: false } },
                { label: 'Reservations', link: { type: 'custom', url: '/reservations', newTab: false } },
                { label: 'Private Events', link: { type: 'custom', url: '/events', newTab: false } },
              ],
            },
            {
              title: 'About',
              links: [
                { label: 'Our Story', link: { type: 'custom', url: '/about', newTab: false } },
                { label: 'Our Team', link: { type: 'custom', url: '/about#team', newTab: false } },
              ],
            },
          ],
          socialLinks: [
            { platform: 'instagram', url: 'https://instagram.com' },
            { platform: 'facebook', url: 'https://facebook.com' },
          ],
          copyright: '© {year} La Maison. All rights reserved.',
          description: 'Fine dining experience in the heart of the city.',
        },
      })
      console.log('  ✅ Footer updated')
    } catch {
      console.log('  ⚠️  Error updating footer')
    }

    // Restaurant pages
    const pages = [
      // HOME PAGE
      {
        title: 'Home',
        slug: 'home',
        meta: {
          title: 'La Maison | Fine Dining Experience',
          description:
            'Experience culinary excellence at La Maison. Award-winning cuisine crafted with passion and the finest ingredients.',
        },
        layout: [
          // 1. AnimatedHero
          {
            blockType: 'animatedHero',
            title: 'A Culinary Journey',
            subtitle:
              'Where passion meets perfection. Experience the art of fine dining in an atmosphere of timeless elegance.',
            splitTextStyle: 'chars',
            buttons: [
              {
                link: {
                  type: 'custom',
                  url: '/menu',
                  label: 'View Menu',
                  appearance: 'default',
                },
              },
              {
                link: {
                  type: 'custom',
                  url: '/reservations',
                  label: 'Reserve a Table',
                  appearance: 'outline',
                },
              },
            ],
            backgroundType: 'color',
            backgroundColor: '#1a1a1a',
            overlay: false,
            alignment: 'center',
            height: 'screen',
            textColor: 'light',
            anim: elegantAnim('splitTextReveal'),
          },

          // 2. Marquee
          {
            blockType: 'marquee',
            contentType: 'text',
            textItems: [
              { text: 'FRESH', highlight: true },
              { text: 'LOCAL', highlight: false },
              { text: 'SEASONAL', highlight: false },
              { text: 'ARTISAN', highlight: true },
              { text: 'HANDCRAFTED', highlight: false },
            ],
            direction: 'left',
            speed: 'slow',
            pauseOnHover: true,
            gap: 100,
            duplicateCount: 3,
            separator: '•',
            textSize: 'large',
            strokeText: false,
            anim: elegantAnim('marqueeLoop'),
          },

          // 3. Counter
          {
            blockType: 'counter',
            title: 'Our Legacy',
            subtitle: 'Decades of culinary excellence',
            counters: [
              { value: 25, suffix: '+', label: 'Years of Excellence', decimals: 0 },
              { value: 150, suffix: '+', label: 'Signature Dishes', decimals: 0 },
              { value: 50000, suffix: '+', label: 'Happy Guests', decimals: 0 },
              { value: 15, suffix: '', label: 'Awards Won', decimals: 0 },
            ],
            layout: 'row',
            easing: 'spring',
            countDuration: 2.5,
            staggerStart: true,
            showDividers: true,
            anim: elegantAnim('counterSpring'),
          },

          // 4. StaggeredGrid - Signature Dishes
          {
            blockType: 'stagGrid',
            title: 'Signature Dishes',
            subtitle: 'Crafted with passion, served with love',
            items: [
              {
                image: getMediaId(1),
                title: 'Handmade Tagliatelle',
                description: 'Fresh pasta with truffle cream sauce',
                link: { type: 'custom', url: '/menu#primi', label: 'View Menu', newTab: false },
              },
              {
                image: getMediaId(2),
                title: 'Wagyu Ribeye',
                description: 'Grade A5 Japanese beef, charcoal grilled',
                link: { type: 'custom', url: '/menu#secondi', label: 'View Menu', newTab: false },
              },
              {
                image: getMediaId(3),
                title: 'Chocolate Symphony',
                description: 'Five textures of Valrhona chocolate',
                link: { type: 'custom', url: '/menu#dolci', label: 'View Menu', newTab: false },
              },
              {
                image: getMediaId(6),
                title: 'Tuna Tartare',
                description: 'Bluefin tuna with avocado and yuzu',
                link: { type: 'custom', url: '/menu#antipasti', label: 'View Menu', newTab: false },
              },
            ],
            columns: '2',
            staggerDirection: 'center',
            staggerDelay: 0.12,
            itemAnimation: 'fadeIn',
            hoverEffect: 'lift',
            anim: elegantAnim('staggerCascade'),
          },

          // 5. KineticTypography - Quote
          {
            blockType: 'kineticTypo',
            text: 'Cooking is an art, and patience a virtue. Every dish tells a story of tradition, innovation, and love.',
            style: 'scale',
            splitBy: 'words',
            textSize: 'xlarge',
            textAlign: 'center',
            scrubbed: false,
            loop: false,
            staggerDelay: 0.06,
            highlightWords: [{ word: 'art' }, { word: 'love' }],
            anim: elegantAnim('kineticScale'),
          },

          // 6. SplitScreen - Story
          {
            blockType: 'split',
            left: {
              contentType: 'image',
              image: getMediaId(4),
              backgroundColor: '#1a1a1a',
              textColor: 'light',
            },
            right: {
              contentType: 'text',
              title: 'Our Story',
              content: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: 'For over 25 years, La Maison has been a destination for those who appreciate the finer things in life. Our journey began with a simple vision: to create a place where every meal becomes a cherished memory.',
                        },
                      ],
                    },
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: 'Led by Executive Chef Marco Rossi, our kitchen combines classical techniques with modern innovation, using only the finest seasonal ingredients sourced from local farms and artisan producers.',
                        },
                      ],
                    },
                  ],
                },
              },
              backgroundColor: '#ffffff',
              textColor: 'dark',
            },
            splitDirection: 'horizontal',
            splitRatio: '50-50',
            animationTrigger: 'scroll',
            revealStyle: 'slide',
            height: '80vh',
            gap: 0,
            anim: elegantAnim('splitReveal'),
          },

          // 7. CTA
          {
            blockType: 'callToAction',
            heading: 'Reserve Your Table',
            text: 'Join us for an unforgettable dining experience.',
            links: [
              {
                link: {
                  type: 'custom',
                  url: '/reservations',
                  label: 'Make a Reservation',
                  appearance: 'default',
                },
              },
            ],
          },
        ],
      },

      // MENU PAGE
      {
        title: 'Menu',
        slug: 'menu',
        meta: {
          title: 'Our Menu | La Maison',
          description: 'Explore our carefully curated menu featuring seasonal ingredients and timeless recipes.',
        },
        layout: [
          {
            blockType: 'animatedHero',
            title: 'Our Menu',
            subtitle: 'Crafted with passion, served with love',
            splitTextStyle: 'words',
            backgroundType: 'color',
            backgroundColor: '#1a1a1a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: elegantAnim('splitTextReveal'),
          },

          // Antipasti
          {
            blockType: 'stagGrid',
            title: 'Antipasti',
            subtitle: 'Start your journey',
            items: [
              {
                image: getMediaId(6),
                title: 'Tuna Tartare',
                description: 'Bluefin tuna, avocado, yuzu, crispy wonton',
                link: { type: 'custom', url: '#', label: '€28', newTab: false },
              },
              {
                image: getMediaId(7),
                title: 'Burrata Salad',
                description: 'Creamy burrata, heirloom tomatoes, basil oil',
                link: { type: 'custom', url: '#', label: '€22', newTab: false },
              },
            ],
            columns: '2',
            staggerDirection: 'top-left',
            staggerDelay: 0.1,
            itemAnimation: 'fadeIn',
            hoverEffect: 'lift',
            anim: elegantAnim('staggerCascade'),
          },

          // Primi
          {
            blockType: 'stagGrid',
            title: 'Primi',
            subtitle: 'Handmade pasta',
            items: [
              {
                image: getMediaId(1),
                title: 'Tagliatelle al Tartufo',
                description: 'Fresh pasta, black truffle, parmesan cream',
                link: { type: 'custom', url: '#', label: '€38', newTab: false },
              },
              {
                image: getMediaId(0),
                title: 'Risotto ai Funghi',
                description: 'Carnaroli rice, wild mushrooms, aged parmesan',
                link: { type: 'custom', url: '#', label: '€32', newTab: false },
              },
            ],
            columns: '2',
            staggerDirection: 'top-right',
            staggerDelay: 0.1,
            itemAnimation: 'fadeIn',
            hoverEffect: 'lift',
            anim: elegantAnim('staggerCascade'),
          },

          // Secondi
          {
            blockType: 'stagGrid',
            title: 'Secondi',
            subtitle: 'Main courses',
            items: [
              {
                image: getMediaId(2),
                title: 'Wagyu Ribeye',
                description: 'A5 Japanese beef, bone marrow, red wine jus',
                link: { type: 'custom', url: '#', label: '€85', newTab: false },
              },
              {
                image: getMediaId(0),
                title: 'Mediterranean Sea Bass',
                description: 'Wild caught, olive tapenade, roasted vegetables',
                link: { type: 'custom', url: '#', label: '€48', newTab: false },
              },
            ],
            columns: '2',
            staggerDirection: 'center',
            staggerDelay: 0.1,
            itemAnimation: 'fadeIn',
            hoverEffect: 'lift',
            anim: elegantAnim('staggerCascade'),
          },

          // Dolci
          {
            blockType: 'stagGrid',
            title: 'Dolci',
            subtitle: 'Sweet endings',
            items: [
              {
                image: getMediaId(3),
                title: 'Chocolate Symphony',
                description: 'Five textures of Valrhona chocolate',
                link: { type: 'custom', url: '#', label: '€18', newTab: false },
              },
              {
                image: getMediaId(3),
                title: 'Tiramisu Classico',
                description: 'Our signature recipe, aged 24 hours',
                link: { type: 'custom', url: '#', label: '€16', newTab: false },
              },
            ],
            columns: '2',
            staggerDirection: 'bottom-left',
            staggerDelay: 0.1,
            itemAnimation: 'fadeIn',
            hoverEffect: 'lift',
            anim: elegantAnim('staggerCascade'),
          },
        ],
      },

      // ABOUT PAGE
      {
        title: 'About',
        slug: 'about',
        meta: {
          title: 'Our Story | La Maison',
          description: 'Discover the story behind La Maison and meet our passionate team.',
        },
        layout: [
          {
            blockType: 'animatedHero',
            title: 'Our Story',
            subtitle: 'A passion for excellence since 1998',
            splitTextStyle: 'chars',
            backgroundType: 'color',
            backgroundColor: '#1a1a1a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: elegantAnim('splitTextReveal'),
          },

          // Split - History
          {
            blockType: 'split',
            left: {
              contentType: 'text',
              title: 'The Beginning',
              content: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: 'La Maison was born from a dream shared by two friends: to create a place where culinary art meets warm hospitality. What started as a small bistro has evolved into one of the city\'s most celebrated dining destinations.',
                        },
                      ],
                    },
                  ],
                },
              },
              backgroundColor: '#ffffff',
              textColor: 'dark',
            },
            right: {
              contentType: 'image',
              image: getMediaId(5),
              backgroundColor: '#1a1a1a',
              textColor: 'light',
            },
            splitDirection: 'horizontal',
            splitRatio: '50-50',
            animationTrigger: 'scroll',
            revealStyle: 'slide',
            height: '80vh',
            gap: 0,
            anim: elegantAnim('splitReveal'),
          },

          // Counter - Milestones
          {
            blockType: 'counter',
            title: 'Milestones',
            counters: [
              { value: 1998, suffix: '', label: 'Year Founded', decimals: 0 },
              { value: 3, suffix: '', label: 'Michelin Stars', decimals: 0 },
              { value: 45, suffix: '', label: 'Team Members', decimals: 0 },
              { value: 100, suffix: '%', label: 'Passion', decimals: 0 },
            ],
            layout: 'row',
            easing: 'spring',
            countDuration: 2,
            staggerStart: true,
            showDividers: true,
            anim: elegantAnim('counterSpring'),
          },

          // TiltCard - Chef
          {
            blockType: 'tiltCard',
            title: 'Meet Our Team',
            subtitle: 'The artists behind your experience',
            cards: [
              {
                image: getMediaId(4),
                title: 'Chef Marco Rossi',
                description: 'Executive Chef with 30 years of experience in Michelin-starred kitchens across Europe.',
                icon: 'chef-hat',
              },
              {
                image: getMediaId(4),
                title: 'Sofia Chen',
                description: 'Pastry Chef extraordinaire, trained at Le Cordon Bleu Paris.',
                icon: 'cake',
              },
              {
                image: getMediaId(4),
                title: 'Antoine Dubois',
                description: 'Head Sommelier with expertise in rare and vintage wines.',
                icon: 'wine',
              },
            ],
            columns: '3',
            tiltIntensity: 'medium',
            glareEffect: true,
            cardStyle: 'elevated',
            imagePosition: 'top',
            anim: elegantAnim('tilt3D'),
          },

          // Kinetic Quote
          {
            blockType: 'kineticTypo',
            text: 'We believe that every meal should be a celebration of life, love, and the simple joy of gathering around a table.',
            style: 'wave',
            splitBy: 'words',
            textSize: 'display',
            textAlign: 'center',
            scrubbed: true,
            staggerDelay: 0.05,
            highlightWords: [{ word: 'celebration' }, { word: 'joy' }],
            anim: elegantAnim('kineticScale', true),
          },
        ],
      },

      // RESERVATIONS PAGE
      {
        title: 'Reservations',
        slug: 'reservations',
        meta: {
          title: 'Reserve a Table | La Maison',
          description: 'Book your table at La Maison for an unforgettable dining experience.',
        },
        layout: [
          {
            blockType: 'animatedHero',
            title: 'Reserve a Table',
            subtitle: 'We look forward to welcoming you',
            splitTextStyle: 'chars',
            buttons: [
              {
                link: {
                  type: 'custom',
                  url: 'tel:+1234567890',
                  label: 'Call Us: +1 (234) 567-890',
                  appearance: 'outline',
                },
              },
            ],
            backgroundType: 'color',
            backgroundColor: '#1a1a1a',
            overlay: false,
            alignment: 'center',
            height: 'threequarters',
            textColor: 'light',
            anim: elegantAnim('splitTextReveal'),
          },

          // Info
          {
            blockType: 'content',
            columns: [
              {
                size: 'oneThird',
                richText: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'heading',
                        tag: 'h3',
                        children: [{ type: 'text', text: 'Hours' }],
                      },
                      {
                        type: 'paragraph',
                        children: [
                          { type: 'text', text: 'Tuesday - Sunday\n6:00 PM - 11:00 PM\n\nClosed Mondays' },
                        ],
                      },
                    ],
                  },
                },
              },
              {
                size: 'oneThird',
                richText: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'heading',
                        tag: 'h3',
                        children: [{ type: 'text', text: 'Location' }],
                      },
                      {
                        type: 'paragraph',
                        children: [
                          { type: 'text', text: '123 Gourmet Street\nDowntown District\nNew York, NY 10001' },
                        ],
                      },
                    ],
                  },
                },
              },
              {
                size: 'oneThird',
                richText: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'heading',
                        tag: 'h3',
                        children: [{ type: 'text', text: 'Contact' }],
                      },
                      {
                        type: 'paragraph',
                        children: [
                          { type: 'text', text: 'Phone: +1 (234) 567-890\nEmail: reservations@lamaison.com' },
                        ],
                      },
                    ],
                  },
                },
              },
            ],
          },

          // Marquee
          {
            blockType: 'marquee',
            contentType: 'text',
            textItems: [
              { text: 'WE LOOK FORWARD', highlight: true },
              { text: 'TO SERVING YOU', highlight: false },
            ],
            direction: 'right',
            speed: 'slow',
            pauseOnHover: false,
            gap: 120,
            duplicateCount: 2,
            separator: '★',
            textSize: 'xlarge',
            strokeText: false,
            anim: elegantAnim('marqueeLoop'),
          },
        ],
      },
    ]

    // Create pages
    console.log('\n📄 Creating pages...')
    let pagesCreated = 0

    for (const page of pages) {
      try {
        const existing = await payload.find({
          collection: 'pages',
          where: { slug: { equals: page.slug } },
          limit: 1,
        })

        if (existing.docs.length > 0) {
          console.log(`  ⚠️  Page "${page.title}" already exists, updating...`)
          await payload.update({
            collection: 'pages',
            id: existing.docs[0].id,
            data: {
              title: page.title,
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
          console.log(`  ✅ Page updated: "${page.title}"`)
        } else {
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
        }
      } catch (error) {
        console.error(`  ❌ Error with page "${page.title}":`, error)
      }
    }

    // Summary
    console.log('\n' + '='.repeat(60))
    console.log('\n✨ Restaurant Premium seeding complete!\n')
    console.log(`  Pages: ${pagesCreated} new (${pages.length} total)`)
    console.log('\n📍 Visit the site to see the animations:')
    console.log('   - Homepage: http://localhost:3000/')
    console.log('   - Menu: http://localhost:3000/menu')
    console.log('   - About: http://localhost:3000/about')
    console.log('   - Reservations: http://localhost:3000/reservations')
    console.log('\n🍽️ Premium blocks with elegant animations:')
    console.log('   - AnimatedHero: Split text "A Culinary Journey"')
    console.log('   - Marquee: "FRESH • LOCAL • SEASONAL..."')
    console.log('   - Counter: 25+ Years, 150+ Dishes')
    console.log('   - StaggeredGrid: Signature dishes with photos')
    console.log('   - KineticTypography: Chef quote')
    console.log('   - SplitScreen: Restaurant story')
    console.log('   - TiltCard: Chef & team')
    console.log('\n')
  } catch (error) {
    console.error('❌ Error seeding restaurant premium:', error)
    process.exit(1)
  }

  process.exit(0)
}

seedRestaurantPremium()
