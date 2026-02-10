/**
 * Seed Agency Premium Template with Awwwards-Style Animations
 *
 * Creates a stunning portfolio/agency site with:
 * - AnimatedHero with split text animations
 * - Marquee with scrolling text
 * - Counter with animated statistics
 * - HorizontalScroll portfolio showcase
 * - KineticTypography for testimonials
 * - TiltCards for services
 * - ParallaxSection for immersive backgrounds
 * - StaggeredGrid for case studies
 *
 * Usage: npx tsx src/scripts/seed-agency-premium.ts
 */

import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Page, Media } from '../payload-types'
import https from 'https'
import fs from 'fs'
import path from 'path'

// Placeholder images from Unsplash
const PLACEHOLDER_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80',
    alt: 'Abstract gradient design',
    filename: 'abstract-gradient.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&q=80',
    alt: 'Colorful abstract shapes',
    filename: 'abstract-shapes.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=1200&q=80',
    alt: 'Modern abstract art',
    filename: 'modern-art.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1579547621113-e4bb2a19bdd6?w=1200&q=80',
    alt: 'Minimalist design',
    filename: 'minimalist.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1200&q=80',
    alt: 'Creative workspace',
    filename: 'workspace.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=1200&q=80',
    alt: 'Digital design',
    filename: 'digital-design.jpg',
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

// Create media entries with placeholder images
async function createPlaceholderMedia(
  payload: Awaited<ReturnType<typeof getPayload>>,
): Promise<Media[]> {
  const mediaDir = path.resolve(process.cwd(), 'public/media')
  const tempDir = path.resolve(process.cwd(), 'temp-images')

  // Create temp directory if needed
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true })
  }

  const createdMedia: Media[] = []

  for (const img of PLACEHOLDER_IMAGES) {
    try {
      // Check if media already exists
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

      // Download image
      const tempPath = path.join(tempDir, img.filename)
      console.log(`  📥 Downloading: ${img.filename}...`)
      await downloadImage(img.url, tempPath)

      // Upload to Payload
      const media = await payload.create({
        collection: 'media',
        data: {
          alt: img.alt,
        },
        filePath: tempPath,
      })

      console.log(`  ✅ Uploaded: ${img.alt}`)
      createdMedia.push(media)

      // Clean up temp file
      fs.unlinkSync(tempPath)
    } catch (error) {
      console.error(`  ❌ Error with image "${img.alt}":`, error)
    }
  }

  // Clean up temp directory
  if (fs.existsSync(tempDir)) {
    fs.rmdirSync(tempDir, { recursive: true })
  }

  return createdMedia
}

// Animation config helper
const dramaticAnim = (preset: string, scrub = false) => ({
  enabled: true,
  preset,
  intensity: 'dramatic' as const,
  trigger: 'scroll' as const,
  duration: 1.2,
  delay: 0,
  easing: 'power3.out',
  scrub,
})

async function seedAgencyPremium() {
  console.log('\n🎨 Seeding Agency Premium Template with Awwwards-Style Animations\n')
  console.log('='.repeat(60))

  try {
    const payload = await getPayload({ config })

    // Create placeholder images first
    console.log('\n🖼️ Creating placeholder images...')
    const placeholderMedia = await createPlaceholderMedia(payload)
    const getMediaId = (index: number) =>
      placeholderMedia[index % placeholderMedia.length]?.id || null

    // Create navigation
    console.log('\n📋 Creating navigation...')
    let navigation
    try {
      const existingNav = await payload.find({
        collection: 'navigation',
        where: { name: { equals: 'Agency Premium' } },
        limit: 1,
      })
      if (existingNav.docs.length > 0) {
        navigation = existingNav.docs[0]
        console.log('  ⚠️  Navigation already exists')
      } else {
        navigation = await payload.create({
          collection: 'navigation',
          data: {
            name: 'Agency Premium',
            items: [
              { label: 'Home', link: { type: 'custom', url: '/', newTab: false } },
              { label: 'Work', link: { type: 'custom', url: '/work', newTab: false } },
              { label: 'Services', link: { type: 'custom', url: '/services', newTab: false } },
              { label: 'About', link: { type: 'custom', url: '/about', newTab: false } },
              { label: 'Contact', link: { type: 'custom', url: '/contact', newTab: false } },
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
            label: "Let's Talk",
            link: '/contact',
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
              title: 'Studio',
              links: [
                { label: 'Work', link: { type: 'custom', url: '/work', newTab: false } },
                { label: 'Services', link: { type: 'custom', url: '/services', newTab: false } },
                { label: 'About', link: { type: 'custom', url: '/about', newTab: false } },
              ],
            },
            {
              title: 'Connect',
              links: [
                { label: 'Contact', link: { type: 'custom', url: '/contact', newTab: false } },
                { label: 'Careers', link: { type: 'custom', url: '/careers', newTab: false } },
              ],
            },
          ],
          socialLinks: [
            { platform: 'instagram', url: 'https://instagram.com' },
            { platform: 'twitter', url: 'https://twitter.com' },
            { platform: 'linkedin', url: 'https://linkedin.com' },
            { platform: 'github', url: 'https://github.com' },
          ],
          copyright: '© {year} Studio. Crafted with passion.',
          description: 'Award-winning digital design studio.',
        },
      })
      console.log('  ✅ Footer updated')
    } catch {
      console.log('  ⚠️  Error updating footer')
    }

    // Create pages
    const pages = [
      // HOME PAGE - Awwwards style
      {
        title: 'Home',
        slug: 'home',
        meta: {
          title: 'Studio | Award-Winning Digital Design Agency',
          description:
            'We create digital experiences that matter. Award-winning agency specializing in branding, web design, and digital strategy.',
        },
        layout: [
          // 1. AnimatedHero - Full screen with split text animation
          {
            blockType: 'animatedHero',
            title: 'We Create Digital Experiences That Matter',
            subtitle:
              'Award-winning creative studio crafting bold digital experiences for ambitious brands. Strategy. Design. Development.',
            splitTextStyle: 'chars',
            buttons: [
              {
                link: {
                  type: 'custom',
                  url: '/work',
                  label: 'View Our Work',
                  appearance: 'default',
                },
              },
              {
                link: {
                  type: 'custom',
                  url: '/contact',
                  label: 'Start a Project',
                  appearance: 'outline',
                },
              },
            ],
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'screen',
            textColor: 'light',
            anim: dramaticAnim('splitTextReveal'),
          },

          // 2. Marquee - Scrolling capabilities
          {
            blockType: 'marquee',
            contentType: 'text',
            textItems: [
              { text: 'BRANDING', highlight: true },
              { text: 'WEB DESIGN', highlight: false },
              { text: 'DEVELOPMENT', highlight: false },
              { text: 'UI/UX', highlight: true },
              { text: 'MOTION', highlight: false },
              { text: 'STRATEGY', highlight: false },
            ],
            direction: 'left',
            speed: 'medium',
            pauseOnHover: true,
            gap: 80,
            duplicateCount: 3,
            separator: '—',
            textSize: 'xlarge',
            strokeText: true,
            anim: dramaticAnim('marqueeLoop'),
          },

          // 3. Counter - Impact numbers
          {
            blockType: 'counter',
            title: 'Our Impact',
            subtitle: 'Numbers that speak louder than words',
            counters: [
              { value: 150, suffix: '+', label: 'Projects Delivered', decimals: 0 },
              { value: 50, suffix: '+', label: 'Happy Clients', decimals: 0 },
              { value: 12, suffix: '', label: 'Years Experience', decimals: 0 },
              { value: 25, suffix: '+', label: 'Awards Won', decimals: 0 },
            ],
            layout: 'row',
            easing: 'spring',
            countDuration: 2.5,
            staggerStart: true,
            showDividers: true,
            anim: dramaticAnim('counterSpring'),
          },

          // 4. StaggeredGrid - Featured work preview
          {
            blockType: 'stagGrid',
            title: 'Selected Work',
            subtitle: 'A glimpse into our creative universe',
            items: [
              {
                image: getMediaId(0),
                title: 'Lumina Brand Identity',
                description: 'Complete rebrand for a tech startup',
                link: { type: 'custom', url: '/work/lumina', label: 'View Project', newTab: false },
              },
              {
                image: getMediaId(1),
                title: 'Nexus Platform',
                description: 'SaaS product design and development',
                link: { type: 'custom', url: '/work/nexus', label: 'View Project', newTab: false },
              },
              {
                image: getMediaId(2),
                title: 'Artisan E-commerce',
                description: 'Luxury shopping experience',
                link: {
                  type: 'custom',
                  url: '/work/artisan',
                  label: 'View Project',
                  newTab: false,
                },
              },
              {
                image: getMediaId(3),
                title: 'Flow Finance App',
                description: 'Mobile banking reimagined',
                link: { type: 'custom', url: '/work/flow', label: 'View Project', newTab: false },
              },
            ],
            columns: '2',
            staggerDirection: 'center',
            staggerDelay: 0.1,
            itemAnimation: 'scaleIn',
            hoverEffect: 'lift',
            anim: dramaticAnim('staggerCascade'),
          },

          // 5. TiltCard - Services with 3D tilt
          {
            blockType: 'tiltCard',
            title: 'What We Do',
            subtitle: 'Expertise that drives results',
            cards: [
              {
                image: getMediaId(0),
                title: 'Brand Strategy',
                description:
                  'We build brands that resonate. From positioning to visual identity, we craft the complete brand experience.',
                icon: 'sparkles',
              },
              {
                image: getMediaId(1),
                title: 'Digital Design',
                description:
                  'Stunning websites and apps that convert. User-centered design meets cutting-edge technology.',
                icon: 'palette',
              },
              {
                image: getMediaId(2),
                title: 'Development',
                description:
                  'Clean, scalable code that performs. From React to headless CMS, we build it right.',
                icon: 'code',
              },
              {
                image: getMediaId(3),
                title: 'Motion & 3D',
                description:
                  'Bring your brand to life with motion graphics, 3D visualization, and immersive experiences.',
                icon: 'play',
              },
            ],
            columns: '4',
            tiltIntensity: 'dramatic',
            glareEffect: true,
            cardStyle: 'glass',
            imagePosition: 'background',
            anim: dramaticAnim('tilt3D'),
          },

          // 6. KineticTypography - Testimonial quote
          {
            blockType: 'kineticTypo',
            text: 'Working with Studio was transformative. They understood our vision and delivered beyond expectations.',
            style: 'wave',
            splitBy: 'words',
            textSize: 'display',
            textAlign: 'center',
            scrubbed: false,
            loop: false,
            staggerDelay: 0.05,
            highlightWords: [{ word: 'transformative' }, { word: 'beyond' }],
            anim: dramaticAnim('kineticScale'),
          },

          // 7. Call to Action
          {
            blockType: 'callToAction',
            heading: 'Ready to Create Something Amazing?',
            text: "Let's collaborate and bring your vision to life.",
            links: [
              {
                link: {
                  type: 'custom',
                  url: '/contact',
                  label: 'Start a Project',
                  appearance: 'default',
                },
              },
            ],
          },
        ],
      },

      // WORK PAGE - Portfolio showcase
      {
        title: 'Work',
        slug: 'work',
        meta: {
          title: 'Our Work | Studio',
          description:
            'Explore our portfolio of award-winning digital projects spanning branding, web design, and development.',
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: 'Our Work',
            subtitle: 'A collection of projects we are proud of',
            splitTextStyle: 'words',
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: dramaticAnim('splitTextReveal'),
          },

          // HorizontalScroll - Portfolio showcase
          {
            blockType: 'hScroll',
            panels: [
              {
                title: 'Lumina Brand Identity',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'Complete brand transformation for a leading tech startup. We reimagined their visual identity from the ground up.',
                          },
                        ],
                      },
                    ],
                  },
                },
                backgroundColor: '#1a1a2e',
                textColor: 'light',
              },
              {
                title: 'Nexus Platform',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'SaaS product design featuring intuitive UX and a scalable design system built for the future.',
                          },
                        ],
                      },
                    ],
                  },
                },
                backgroundColor: '#16213e',
                textColor: 'light',
              },
              {
                title: 'Artisan E-commerce',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'A luxury shopping experience that combines stunning visuals with seamless functionality.',
                          },
                        ],
                      },
                    ],
                  },
                },
                backgroundColor: '#0f3460',
                textColor: 'light',
              },
              {
                title: 'Flow Finance',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'Reimagining mobile banking with a focus on simplicity, security, and beautiful design.',
                          },
                        ],
                      },
                    ],
                  },
                },
                backgroundColor: '#533483',
                textColor: 'light',
              },
            ],
            panelWidth: '80vw',
            panelHeight: '100vh',
            showProgress: true,
            progressStyle: 'dots',
            snap: true,
            showNavigationArrows: true,
            anim: dramaticAnim('horizontalPin', true),
          },

          // More work grid
          {
            blockType: 'stagGrid',
            title: 'More Projects',
            items: [
              {
                image: getMediaId(0),
                title: 'Horizon Real Estate',
                description: 'Property platform with 3D tours',
                link: { type: 'custom', url: '/work/horizon', label: 'View', newTab: false },
              },
              {
                image: getMediaId(1),
                title: 'Pulse Health App',
                description: 'Wellness tracking reimagined',
                link: { type: 'custom', url: '/work/pulse', label: 'View', newTab: false },
              },
              {
                image: getMediaId(2),
                title: 'Nova Fashion',
                description: 'Sustainable fashion e-commerce',
                link: { type: 'custom', url: '/work/nova', label: 'View', newTab: false },
              },
              {
                image: getMediaId(3),
                title: 'Craft Coffee',
                description: 'Artisan coffee brand identity',
                link: { type: 'custom', url: '/work/craft', label: 'View', newTab: false },
              },
              {
                image: getMediaId(4),
                title: 'Venture Capital Site',
                description: 'Investment firm rebrand',
                link: { type: 'custom', url: '/work/venture', label: 'View', newTab: false },
              },
              {
                image: getMediaId(5),
                title: 'Learning Platform',
                description: 'EdTech product design',
                link: { type: 'custom', url: '/work/learn', label: 'View', newTab: false },
              },
            ],
            columns: '3',
            staggerDirection: 'top-left',
            staggerDelay: 0.08,
            itemAnimation: 'fadeIn',
            hoverEffect: 'glow',
            anim: dramaticAnim('staggerCascade'),
          },
        ],
      },

      // SERVICES PAGE
      {
        title: 'Services',
        slug: 'services',
        meta: {
          title: 'Services | Studio',
          description:
            'From brand strategy to development, we offer comprehensive digital services to transform your business.',
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: 'Services',
            subtitle: 'Comprehensive solutions for the digital age',
            splitTextStyle: 'chars',
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: dramaticAnim('splitTextReveal'),
          },

          // Services Grid with Tilt
          {
            blockType: 'tiltCard',
            title: 'Our Expertise',
            cards: [
              {
                image: getMediaId(0),
                title: 'Brand Strategy & Identity',
                description:
                  'We help you discover your unique voice and translate it into a compelling visual identity that resonates with your audience.',
                icon: 'target',
              },
              {
                image: getMediaId(1),
                title: 'Web Design & Development',
                description:
                  'Beautiful, performant websites built with modern technologies. From marketing sites to complex web applications.',
                icon: 'globe',
              },
              {
                image: getMediaId(2),
                title: 'UI/UX Design',
                description:
                  'User-centered design that delights. We create intuitive interfaces backed by research and tested with real users.',
                icon: 'layers',
              },
              {
                image: getMediaId(3),
                title: 'E-commerce Solutions',
                description:
                  'Conversion-focused online stores that drive sales. Custom Shopify, WooCommerce, and headless commerce solutions.',
                icon: 'shopping-cart',
              },
              {
                image: getMediaId(4),
                title: 'Motion & Animation',
                description:
                  'Bring your brand to life with micro-interactions, scroll animations, and cinematic motion graphics.',
                icon: 'play-circle',
              },
              {
                image: getMediaId(5),
                title: 'Digital Strategy',
                description:
                  'Data-driven strategy to maximize your digital presence. SEO, analytics, and growth optimization.',
                icon: 'trending-up',
              },
            ],
            columns: '3',
            tiltIntensity: 'medium',
            glareEffect: true,
            cardStyle: 'elevated',
            imagePosition: 'top',
            anim: dramaticAnim('tilt3D'),
          },

          // Process
          {
            blockType: 'content',
            columns: [
              {
                size: 'full',
                richText: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'heading',
                        tag: 'h2',
                        children: [{ type: 'text', text: 'Our Process' }],
                      },
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'Every project follows our proven methodology: Discovery, Strategy, Design, Development, and Launch. We work collaboratively with you at every step.',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            ],
          },

          // CTA
          {
            blockType: 'callToAction',
            heading: 'Have a Project in Mind?',
            text: "Let's discuss how we can help transform your digital presence.",
            links: [
              {
                link: {
                  type: 'custom',
                  url: '/contact',
                  label: 'Get in Touch',
                  appearance: 'default',
                },
              },
            ],
          },
        ],
      },

      // ABOUT PAGE
      {
        title: 'About',
        slug: 'about',
        meta: {
          title: 'About Us | Studio',
          description:
            'We are a team of designers, developers, and strategists passionate about creating meaningful digital experiences.',
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: 'About Us',
            subtitle: 'A team passionate about digital craft',
            splitTextStyle: 'words',
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: dramaticAnim('splitTextReveal'),
          },

          // Split screen - Story
          {
            blockType: 'split',
            left: {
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
                          text: 'Founded in 2012, we started as a small team with big dreams. Today, we are an award-winning studio working with brands across the globe.',
                        },
                      ],
                    },
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: 'We believe great design should be accessible to everyone. Our mission is to help ambitious brands stand out in the digital landscape.',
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
              backgroundColor: '#1a1a1a',
              textColor: 'light',
            },
            splitDirection: 'horizontal',
            splitRatio: '50-50',
            animationTrigger: 'scroll',
            revealStyle: 'slide',
            height: '80vh',
            gap: 0,
            anim: dramaticAnim('splitReveal'),
          },

          // Counter - Stats
          {
            blockType: 'counter',
            title: 'By The Numbers',
            counters: [
              { value: 12, suffix: '', label: 'Years in Business', decimals: 0 },
              { value: 35, suffix: '+', label: 'Team Members', decimals: 0 },
              { value: 150, suffix: '+', label: 'Projects Completed', decimals: 0 },
              { value: 98, suffix: '%', label: 'Client Satisfaction', decimals: 0 },
            ],
            layout: 'grid-4',
            easing: 'easeOut',
            countDuration: 2,
            staggerStart: true,
            anim: dramaticAnim('counterSpring'),
          },

          // Kinetic quote
          {
            blockType: 'kineticTypo',
            text: 'Design is not just what it looks like. Design is how it works.',
            style: 'scale',
            splitBy: 'words',
            textSize: 'xlarge',
            textAlign: 'center',
            scrubbed: true,
            staggerDelay: 0.04,
            highlightWords: [{ word: 'works' }],
            anim: dramaticAnim('kineticScale', true),
          },

          // Values
          {
            blockType: 'iconList',
            heading: 'Our Values',
            items: [
              {
                icon: 'heart',
                title: 'Passion',
                description: 'We love what we do and it shows in every pixel.',
              },
              {
                icon: 'users',
                title: 'Collaboration',
                description: 'We work as partners with our clients, not vendors.',
              },
              {
                icon: 'zap',
                title: 'Innovation',
                description: 'We push boundaries and embrace new technologies.',
              },
              {
                icon: 'award',
                title: 'Excellence',
                description: 'We never settle for good enough.',
              },
            ],
          },
        ],
      },

      // CONTACT PAGE
      {
        title: 'Contact',
        slug: 'contact',
        meta: {
          title: 'Contact | Studio',
          description:
            "Let's start a conversation. Reach out to discuss your next project or just say hello.",
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: "Let's Talk",
            subtitle:
              "Have a project in mind? We'd love to hear about it. Get in touch and let's create something amazing together.",
            splitTextStyle: 'chars',
            buttons: [
              {
                link: {
                  type: 'custom',
                  url: 'mailto:hello@studio.com',
                  label: 'hello@studio.com',
                  appearance: 'outline',
                },
              },
            ],
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'threequarters',
            textColor: 'light',
            anim: dramaticAnim('splitTextReveal'),
          },

          // Contact info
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
                        children: [{ type: 'text', text: 'Email' }],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: 'hello@studio.com' }],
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
                        children: [{ type: 'text', text: 'Phone' }],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: '+1 (555) 123-4567' }],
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
                        children: [{ type: 'text', text: 'New York, NY\nSan Francisco, CA' }],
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
              { text: "LET'S CREATE", highlight: true },
              { text: 'SOMETHING', highlight: false },
              { text: 'AMAZING', highlight: true },
              { text: 'TOGETHER', highlight: false },
            ],
            direction: 'right',
            speed: 'slow',
            pauseOnHover: false,
            gap: 100,
            duplicateCount: 2,
            separator: '★',
            textSize: 'xlarge',
            strokeText: false,
            anim: dramaticAnim('marqueeLoop'),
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
    console.log('\n✨ Agency Premium seeding complete!\n')
    console.log(`  Pages: ${pagesCreated} new (${pages.length} total)`)
    console.log('\n📍 Visit the site to see the animations:')
    console.log('   - Homepage: http://localhost:3000/')
    console.log('   - Work: http://localhost:3000/work')
    console.log('   - Services: http://localhost:3000/services')
    console.log('   - About: http://localhost:3000/about')
    console.log('   - Contact: http://localhost:3000/contact')
    console.log('\n🎨 Premium blocks with GSAP animations:')
    console.log('   - AnimatedHero: Split text reveal on scroll')
    console.log('   - Marquee: Infinite scrolling text')
    console.log('   - Counter: Animated number counting')
    console.log('   - HorizontalScroll: Portfolio horizontal panels')
    console.log('   - KineticTypography: Animated text effects')
    console.log('   - TiltCard: 3D tilt on hover with glare')
    console.log('   - StaggeredGrid: Cascade reveal animations')
    console.log('   - SplitScreen: Slide reveal sections')
    console.log('\n')
  } catch (error) {
    console.error('❌ Error seeding agency premium:', error)
    process.exit(1)
  }

  process.exit(0)
}

seedAgencyPremium()
