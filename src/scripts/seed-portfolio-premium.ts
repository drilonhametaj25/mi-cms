/**
 * Seed Portfolio Premium Template with Awwwards-Style Animations
 *
 * Creates a stunning portfolio site for creative developers/designers with:
 * - AnimatedHero with split text animations
 * - Marquee with scrolling skills
 * - Counter with animated statistics
 * - HorizontalScroll case study showcase
 * - TiltCards for services
 * - ParallaxSection for immersive backgrounds
 * - StaggeredGrid for projects
 * - SplitScreen for about sections
 * - InteractiveSlider for testimonials
 *
 * Usage: npx tsx src/scripts/seed-portfolio-premium.ts
 */

import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Page, Media } from '../payload-types'
import https from 'https'
import fs from 'fs'
import path from 'path'

// Portfolio images from Unsplash
const PORTFOLIO_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=1200&q=80',
    alt: 'Web design project mockup',
    filename: 'project-web.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80',
    alt: 'Mobile app design mockup',
    filename: 'project-mobile.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80',
    alt: 'Branding project design',
    filename: 'project-branding.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    alt: 'E-commerce project dashboard',
    filename: 'project-ecommerce.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
    alt: 'Professional portrait',
    filename: 'portrait-dev.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
    alt: 'Modern creative workspace',
    filename: 'workspace-modern.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    alt: 'Code on screen',
    filename: 'code-detail.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80',
    alt: 'Design tools and workspace',
    filename: 'design-tools.jpg',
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
  const tempDir = path.resolve(process.cwd(), 'temp-images')

  // Create temp directory if needed
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true })
  }

  const createdMedia: Media[] = []

  for (const img of PORTFOLIO_IMAGES) {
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

// Animation config helper - fast and dynamic for portfolio
const portfolioAnim = (preset: string, scrub = false) => ({
  enabled: true,
  preset,
  intensity: 'dramatic' as const,
  trigger: 'scroll' as const,
  duration: 1.0, // faster for dynamic portfolio feel
  delay: 0,
  easing: 'power3.out',
  scrub,
})

async function seedPortfolioPremium() {
  console.log('\n🎨 Seeding Portfolio Premium Template with Awwwards-Style Animations\n')
  console.log('='.repeat(60))

  try {
    const payload = await getPayload({ config })

    // Create placeholder images first
    console.log('\n🖼️  Creating placeholder images...')
    const placeholderMedia = await createPlaceholderMedia(payload)
    const getMediaId = (index: number) =>
      placeholderMedia[index % placeholderMedia.length]?.id || null

    // Create navigation
    console.log('\n📋 Creating navigation...')
    let navigation
    try {
      const existingNav = await payload.find({
        collection: 'navigation',
        where: { name: { equals: 'Portfolio Premium' } },
        limit: 1,
      })
      if (existingNav.docs.length > 0) {
        navigation = existingNav.docs[0]
        console.log('  ⚠️  Navigation already exists')
      } else {
        navigation = await payload.create({
          collection: 'navigation',
          data: {
            name: 'Portfolio Premium',
            items: [
              { label: 'Home', link: { type: 'custom', url: '/', newTab: false } },
              { label: 'Work', link: { type: 'custom', url: '/work', newTab: false } },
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
    console.log('\n⚙️  Updating header...')
    try {
      await payload.updateGlobal({
        slug: 'header',
        data: {
          navigation: navigation?.id,
          transparentMode: true,
          sticky: true,
          cta: {
            enabled: true,
            label: 'Get in Touch',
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
              title: 'Portfolio',
              links: [
                { label: 'Work', link: { type: 'custom', url: '/work', newTab: false } },
                { label: 'About', link: { type: 'custom', url: '/about', newTab: false } },
                { label: 'Contact', link: { type: 'custom', url: '/contact', newTab: false } },
              ],
            },
            {
              title: 'Connect',
              links: [
                { label: 'GitHub', link: { type: 'custom', url: 'https://github.com', newTab: true } },
                { label: 'LinkedIn', link: { type: 'custom', url: 'https://linkedin.com', newTab: true } },
                { label: 'Twitter', link: { type: 'custom', url: 'https://twitter.com', newTab: true } },
              ],
            },
          ],
          socialLinks: [
            { platform: 'github', url: 'https://github.com' },
            { platform: 'linkedin', url: 'https://linkedin.com' },
            { platform: 'twitter', url: 'https://twitter.com' },
            { platform: 'instagram', url: 'https://instagram.com' },
          ],
          copyright: '© {year} Alex Rivera. Crafted with passion.',
          description: 'Creative Developer & Designer based in San Francisco.',
        },
      })
      console.log('  ✅ Footer updated')
    } catch {
      console.log('  ⚠️  Error updating footer')
    }

    // Create pages
    const pages = [
      // HOME PAGE - Personal Portfolio
      {
        title: 'Home',
        slug: 'home',
        meta: {
          title: 'Alex Rivera | Creative Developer & Designer',
          description:
            'I create stunning digital experiences that blend beautiful design with powerful technology. React, Next.js, GSAP specialist.',
        },
        layout: [
          // 1. AnimatedHero - Personal intro with split text
          {
            blockType: 'animatedHero',
            title: 'Alex Rivera',
            subtitle:
              'Creative Developer & Designer crafting digital experiences that inspire. Specializing in React, Next.js, and motion design.',
            splitTextStyle: 'chars',
            buttons: [
              {
                link: {
                  type: 'custom',
                  url: '/work',
                  label: 'View My Work',
                  appearance: 'default',
                },
              },
              {
                link: {
                  type: 'custom',
                  url: '/contact',
                  label: 'Get in Touch',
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
            anim: portfolioAnim('splitTextReveal'),
          },

          // 2. Marquee - Skills/Tech stack
          {
            blockType: 'marquee',
            contentType: 'text',
            textItems: [
              { text: 'REACT', highlight: true },
              { text: 'NEXT.JS', highlight: false },
              { text: 'TYPESCRIPT', highlight: false },
              { text: 'GSAP', highlight: true },
              { text: 'THREE.JS', highlight: false },
              { text: 'FIGMA', highlight: false },
              { text: 'FRAMER', highlight: true },
              { text: 'TAILWIND', highlight: false },
            ],
            direction: 'left',
            speed: 'medium',
            pauseOnHover: true,
            gap: 60,
            duplicateCount: 3,
            separator: '★',
            textSize: 'large',
            strokeText: true,
            anim: portfolioAnim('marqueeLoop'),
          },

          // 3. StaggeredGrid - Selected Work
          {
            blockType: 'stagGrid',
            title: 'Selected Work',
            subtitle: 'Projects I\'m proud of',
            items: [
              {
                image: getMediaId(0),
                title: 'Fintech Dashboard',
                description: 'React + TypeScript analytics platform',
                link: { type: 'custom', url: '/work/fintech', label: 'View Project', newTab: false },
              },
              {
                image: getMediaId(1),
                title: 'Health App',
                description: 'React Native wellness companion',
                link: { type: 'custom', url: '/work/health', label: 'View Project', newTab: false },
              },
              {
                image: getMediaId(2),
                title: 'Creative Agency',
                description: 'Next.js + GSAP showcase site',
                link: { type: 'custom', url: '/work/agency', label: 'View Project', newTab: false },
              },
              {
                image: getMediaId(3),
                title: 'E-commerce Platform',
                description: 'Headless commerce with Shopify',
                link: { type: 'custom', url: '/work/shop', label: 'View Project', newTab: false },
              },
            ],
            columns: '2',
            staggerDirection: 'center',
            staggerDelay: 0.08,
            itemAnimation: 'scaleIn',
            hoverEffect: 'lift',
            anim: portfolioAnim('staggerCascade'),
          },

          // 4. Counter - Stats
          {
            blockType: 'counter',
            title: 'By The Numbers',
            counters: [
              { value: 50, suffix: '+', label: 'Projects Delivered', decimals: 0 },
              { value: 30, suffix: '+', label: 'Happy Clients', decimals: 0 },
              { value: 8, suffix: '', label: 'Years Experience', decimals: 0 },
              { value: 15, suffix: '+', label: 'Awards Won', decimals: 0 },
            ],
            layout: 'row',
            easing: 'spring',
            countDuration: 2,
            staggerStart: true,
            showDividers: true,
            anim: portfolioAnim('counterSpring'),
          },

          // 5. ParallaxSection - Quote
          {
            blockType: 'parallax',
            layers: [
              {
                image: getMediaId(5),
                depth: 0.5,
                zIndex: 1,
                scale: 1.1,
              },
            ],
            content: {
              root: {
                type: 'root',
                children: [
                  {
                    type: 'heading',
                    tag: 'h2',
                    children: [
                      {
                        type: 'text',
                        text: '"Design is not just what it looks like. Design is how it works."',
                      },
                    ],
                  },
                  {
                    type: 'paragraph',
                    children: [{ type: 'text', text: '— Steve Jobs' }],
                  },
                ],
              },
            },
            height: 'viewport',
            contentPosition: 'center',
            overlay: true,
            overlayOpacity: 60,
            anim: portfolioAnim('parallaxMultiLayer', true),
          },

          // 6. SplitScreen - About Preview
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
              title: 'About Me',
              content: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: "I'm a creative developer with 8+ years of experience building beautiful, performant web experiences. Based in San Francisco, I work with startups and agencies worldwide.",
                        },
                      ],
                    },
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: 'My passion lies at the intersection of design and technology—crafting interfaces that are both visually stunning and technically solid.',
                        },
                      ],
                    },
                  ],
                },
              },
              backgroundColor: '#0a0a0a',
              textColor: 'light',
            },
            splitDirection: 'horizontal',
            splitRatio: '50-50',
            animationTrigger: 'scroll',
            revealStyle: 'slide',
            height: '80vh',
            gap: 0,
            anim: portfolioAnim('splitReveal'),
          },

          // 7. CTA
          {
            blockType: 'cta',
            heading: "Let's Create Something Amazing",
            text: "Have a project in mind? I'd love to hear about it.",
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

      // WORK PAGE - Portfolio
      {
        title: 'Work',
        slug: 'work',
        meta: {
          title: 'Work | Alex Rivera',
          description:
            'Explore my portfolio of web development and design projects. From startups to enterprise, React to Three.js.',
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: 'Selected Work',
            subtitle: 'A collection of projects that define my craft',
            splitTextStyle: 'words',
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: portfolioAnim('splitTextReveal'),
          },

          // HorizontalScroll - Featured Case Study
          {
            blockType: 'hScroll',
            panels: [
              {
                title: 'Fintech Dashboard',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'A comprehensive analytics platform for a leading fintech startup. Built with React, TypeScript, and D3.js for real-time data visualization.',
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
                title: 'The Challenge',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'Create an intuitive interface for complex financial data. Users needed to quickly understand trends, identify anomalies, and make data-driven decisions.',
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
                title: 'The Solution',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'Designed a modular dashboard with customizable widgets, real-time updates via WebSockets, and AI-powered insights. Reduced user decision time by 40%.',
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
                title: 'The Results',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: '50% increase in user engagement, 99.9% uptime, Featured in TechCrunch and Product Hunt. The client raised $20M Series A after launch.',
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
            progressStyle: 'bar',
            snap: true,
            showNavigationArrows: true,
            anim: portfolioAnim('horizontalPin', true),
          },

          // All Projects Grid
          {
            blockType: 'stagGrid',
            title: 'All Projects',
            items: [
              {
                image: getMediaId(0),
                title: 'Fintech Dashboard',
                description: 'React + TypeScript + D3.js',
                link: { type: 'custom', url: '/work/fintech', label: 'View', newTab: false },
              },
              {
                image: getMediaId(1),
                title: 'Health & Wellness App',
                description: 'React Native + Firebase',
                link: { type: 'custom', url: '/work/health', label: 'View', newTab: false },
              },
              {
                image: getMediaId(2),
                title: 'Creative Agency Site',
                description: 'Next.js + GSAP + Framer Motion',
                link: { type: 'custom', url: '/work/agency', label: 'View', newTab: false },
              },
              {
                image: getMediaId(3),
                title: 'E-commerce Platform',
                description: 'Shopify + Hydrogen + Tailwind',
                link: { type: 'custom', url: '/work/shop', label: 'View', newTab: false },
              },
              {
                image: getMediaId(6),
                title: 'Developer Portfolio',
                description: 'Next.js + Three.js + GSAP',
                link: { type: 'custom', url: '/work/portfolio', label: 'View', newTab: false },
              },
              {
                image: getMediaId(7),
                title: 'SaaS Landing Page',
                description: 'Astro + React + Tailwind',
                link: { type: 'custom', url: '/work/saas', label: 'View', newTab: false },
              },
            ],
            columns: '3',
            staggerDirection: 'top-left',
            staggerDelay: 0.06,
            itemAnimation: 'fadeIn',
            hoverEffect: 'glow',
            anim: portfolioAnim('staggerCascade'),
          },
        ],
      },

      // ABOUT PAGE
      {
        title: 'About',
        slug: 'about',
        meta: {
          title: 'About | Alex Rivera',
          description:
            'Learn about my journey as a creative developer. 8+ years crafting digital experiences for startups and agencies worldwide.',
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: 'About Me',
            subtitle: 'The story behind the work',
            splitTextStyle: 'chars',
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: portfolioAnim('splitTextReveal'),
          },

          // SplitScreen - Full Bio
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
              title: 'Hello, I\'m Alex',
              content: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: "I'm a creative developer and designer based in San Francisco. With over 8 years of experience, I've had the privilege of working with startups, agencies, and Fortune 500 companies.",
                        },
                      ],
                    },
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: 'My journey started with a fascination for how design and code come together to create meaningful experiences. Today, I specialize in React, Next.js, and motion design with GSAP.',
                        },
                      ],
                    },
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: "When I'm not coding, you'll find me exploring new design trends, contributing to open source, or hiking the California trails.",
                        },
                      ],
                    },
                  ],
                },
              },
              backgroundColor: '#0a0a0a',
              textColor: 'light',
            },
            splitDirection: 'horizontal',
            splitRatio: '40-60',
            animationTrigger: 'scroll',
            revealStyle: 'slide',
            height: '80vh',
            gap: 0,
            anim: portfolioAnim('splitReveal'),
          },

          // TiltCard - Services
          {
            blockType: 'tiltCard',
            title: 'What I Do',
            subtitle: 'Services I offer',
            cards: [
              {
                image: getMediaId(0),
                title: 'Web Development',
                description:
                  'Custom web applications built with React, Next.js, and TypeScript. Performance-focused and scalable.',
                icon: 'code',
              },
              {
                image: getMediaId(2),
                title: 'UI/UX Design',
                description:
                  'User-centered design from wireframes to high-fidelity prototypes. Figma expert.',
                icon: 'palette',
              },
              {
                image: getMediaId(6),
                title: 'Motion Design',
                description:
                  'Bring interfaces to life with GSAP, Framer Motion, and CSS animations.',
                icon: 'play',
              },
              {
                image: getMediaId(7),
                title: 'Consulting',
                description:
                  'Technical guidance for teams and startups. Code reviews, architecture, and mentoring.',
                icon: 'users',
              },
            ],
            columns: '4',
            tiltIntensity: 'medium',
            glareEffect: true,
            cardStyle: 'glass',
            imagePosition: 'background',
            anim: portfolioAnim('tilt3D'),
          },

          // Counter - Career Stats
          {
            blockType: 'counter',
            title: 'Career Highlights',
            counters: [
              { value: 8, suffix: '+', label: 'Years Coding', decimals: 0 },
              { value: 50, suffix: '+', label: 'Projects Shipped', decimals: 0 },
              { value: 15, suffix: '+', label: 'Awards Won', decimals: 0 },
              { value: 100, suffix: '%', label: 'Remote', decimals: 0 },
            ],
            layout: 'grid-4',
            easing: 'spring',
            countDuration: 2,
            staggerStart: true,
            anim: portfolioAnim('counterSpring'),
          },

          // InteractiveSlider - Testimonials
          {
            blockType: 'iSlider',
            slides: [
              {
                image: getMediaId(0),
                title: '"Alex transformed our vision into reality"',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: 'Working with Alex was a game-changer. His attention to detail and technical expertise helped us launch ahead of schedule.',
                          },
                        ],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: '— Sarah Chen, CEO at TechFlow' }],
                      },
                    ],
                  },
                },
                overlayStyle: 'dark',
              },
              {
                image: getMediaId(2),
                title: '"Exceptional talent and professionalism"',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: "Alex's ability to blend design and development is rare. He delivered a website that exceeded our expectations.",
                          },
                        ],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: '— Michael Park, Founder at Bloom' }],
                      },
                    ],
                  },
                },
                overlayStyle: 'dark',
              },
              {
                image: getMediaId(3),
                title: '"A true creative partner"',
                content: {
                  root: {
                    type: 'root',
                    children: [
                      {
                        type: 'paragraph',
                        children: [
                          {
                            type: 'text',
                            text: "The animations Alex created brought our brand to life. Users constantly compliment the smooth, polished experience.",
                          },
                        ],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: '— Emma Wilson, CMO at Luxe' }],
                      },
                    ],
                  },
                },
                overlayStyle: 'dark',
              },
            ],
            transition: 'fade',
            autoplay: true,
            autoplaySpeed: 5,
            aspectRatio: '16:9',
            navigation: 'dots',
            enableDrag: true,
            enableKeyboard: true,
            contentPosition: 'bottom-center',
            anim: portfolioAnim('cinematicSlide'),
          },
        ],
      },

      // CONTACT PAGE
      {
        title: 'Contact',
        slug: 'contact',
        meta: {
          title: 'Contact | Alex Rivera',
          description:
            "Let's work together. I'm available for freelance projects, consulting, and full-time opportunities.",
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: "Let's Talk",
            subtitle:
              "Have a project in mind? I'm currently available for freelance work and consulting. Let's create something amazing together.",
            splitTextStyle: 'chars',
            buttons: [
              {
                link: {
                  type: 'custom',
                  url: 'mailto:hello@alexrivera.dev',
                  label: 'hello@alexrivera.dev',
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
            anim: portfolioAnim('splitTextReveal'),
          },

          // Contact Info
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
                        children: [{ type: 'text', text: 'hello@alexrivera.dev' }],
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
                        children: [{ type: 'text', text: 'San Francisco, CA\nAvailable Worldwide' }],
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
                        children: [{ type: 'text', text: 'Availability' }],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: 'Currently accepting new projects\nResponse within 24h' }],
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
              { text: 'OPEN FOR PROJECTS', highlight: true },
              { text: "LET'S COLLABORATE", highlight: false },
              { text: 'AVAILABLE WORLDWIDE', highlight: false },
              { text: 'REMOTE FRIENDLY', highlight: true },
            ],
            direction: 'right',
            speed: 'slow',
            pauseOnHover: false,
            gap: 80,
            duplicateCount: 2,
            separator: '★',
            textSize: 'xlarge',
            strokeText: false,
            anim: portfolioAnim('marqueeLoop'),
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
    console.log('\n✨ Portfolio Premium seeding complete!\n')
    console.log(`  Pages: ${pagesCreated} new (${pages.length} total)`)
    console.log('\n📍 Visit the site to see the animations:')
    console.log('   - Homepage: http://localhost:3000/')
    console.log('   - Work: http://localhost:3000/work')
    console.log('   - About: http://localhost:3000/about')
    console.log('   - Contact: http://localhost:3000/contact')
    console.log('\n🎨 Premium blocks with GSAP animations:')
    console.log('   - AnimatedHero: Split text reveal (chars/words)')
    console.log('   - Marquee: Scrolling skills/tech stack')
    console.log('   - StaggeredGrid: Project cards with lift effect')
    console.log('   - Counter: Animated stats (spring easing)')
    console.log('   - ParallaxSection: Immersive quote section')
    console.log('   - SplitScreen: About preview with slide reveal')
    console.log('   - HorizontalScroll: Case study walkthrough')
    console.log('   - TiltCard: Services with 3D tilt + glare')
    console.log('   - InteractiveSlider: Client testimonials')
    console.log('\n')
  } catch (error) {
    console.error('❌ Error seeding portfolio premium:', error)
    process.exit(1)
  }

  process.exit(0)
}

seedPortfolioPremium()
