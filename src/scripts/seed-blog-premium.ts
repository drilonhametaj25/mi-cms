/**
 * Seed Blog Premium Template with Awwwards-Style Animations
 *
 * Creates a stunning blog/magazine site with:
 * - Blog blocks: FeaturedPosts, PostCarousel, LatestPosts, PostGrid, CategoryFilter
 * - Premium blocks: AnimatedHero, Marquee, Counter, KineticTypography, SplitScreen
 * - 6 demo posts with categories
 * - Smooth animations optimized for reading experience
 *
 * Usage: npx tsx src/scripts/seed-blog-premium.ts
 */

import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Page, Media, Post, Category } from '../payload-types'
import https from 'https'
import fs from 'fs'
import path from 'path'

// Blog images from Unsplash
const BLOG_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80',
    alt: 'Creative workspace for blogging',
    filename: 'blog-workspace.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    alt: 'Code on screen for development',
    filename: 'blog-code.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80',
    alt: 'Design tools and workspace',
    filename: 'blog-design.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80',
    alt: 'Typography and lettering examples',
    filename: 'blog-typography.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=1200&q=80',
    alt: 'Color palette and swatches',
    filename: 'blog-colors.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    alt: 'Analytics dashboard on screen',
    filename: 'blog-analytics.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
    alt: 'Author portrait professional',
    filename: 'blog-author-1.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&q=80',
    alt: 'Author portrait creative',
    filename: 'blog-author-2.jpg',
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

  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true })
  }

  const createdMedia: Media[] = []

  for (const img of BLOG_IMAGES) {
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
        data: { alt: img.alt },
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

// Animation config helper - smooth for reading experience
const blogAnim = (preset: string, scrub = false) => ({
  enabled: true,
  preset,
  intensity: 'medium' as const,
  trigger: 'scroll' as const,
  duration: 1.2,
  delay: 0,
  easing: 'power2.out',
  scrub,
})

async function seedBlogPremium() {
  console.log('\n📝 Seeding Blog Premium Template with Awwwards-Style Animations\n')
  console.log('='.repeat(60))

  try {
    const payload = await getPayload({ config })

    // 1. Create placeholder images
    console.log('\n🖼️  Creating placeholder images...')
    const placeholderMedia = await createPlaceholderMedia(payload)
    const getMediaId = (index: number) =>
      placeholderMedia[index % placeholderMedia.length]?.id || null

    // 2. Create Categories
    console.log('\n📂 Creating categories...')
    const categoryData = [
      { title: 'Design', slug: 'design', description: 'UI/UX, visual design, and creative inspiration' },
      { title: 'Development', slug: 'development', description: 'Coding tutorials, frameworks, and best practices' },
      { title: 'Creativity', slug: 'creativity', description: 'Creative thinking, inspiration, and innovation' },
      { title: 'Tutorials', slug: 'tutorials', description: 'Step-by-step guides and how-tos' },
    ]

    const categories: Category[] = []
    for (const cat of categoryData) {
      try {
        const existing = await payload.find({
          collection: 'categories',
          where: { slug: { equals: cat.slug } },
          limit: 1,
        })
        if (existing.docs.length > 0) {
          console.log(`  ⚠️  Category "${cat.title}" already exists`)
          categories.push(existing.docs[0])
        } else {
          const created = await payload.create({
            collection: 'categories',
            data: cat,
          })
          console.log(`  ✅ Category created: "${cat.title}"`)
          categories.push(created)
        }
      } catch (error) {
        console.error(`  ❌ Error with category "${cat.title}":`, error)
      }
    }

    // 3. Create Posts
    console.log('\n📄 Creating blog posts...')
    const postsData = [
      {
        title: 'The Future of Web Design in 2026',
        slug: 'future-web-design-2026',
        categoryIndex: 0, // Design
        imageIndex: 0,
        excerpt: 'Exploring the trends and technologies shaping the future of web design.',
        content: 'As we look ahead to 2026, the web design landscape continues to evolve at a rapid pace. From AI-powered design tools to immersive 3D experiences, the possibilities are endless. In this article, we explore the key trends that will define the future of web design.',
      },
      {
        title: '10 GSAP Animation Techniques Every Developer Should Know',
        slug: 'gsap-animation-techniques',
        categoryIndex: 1, // Development
        imageIndex: 1,
        excerpt: 'Master these essential GSAP techniques to create stunning web animations.',
        content: 'GSAP (GreenSock Animation Platform) is the industry-standard library for creating performant animations. Whether you are building a portfolio site or a complex web application, these 10 techniques will elevate your animation game.',
      },
      {
        title: 'Building Accessible Interfaces: A Complete Guide',
        slug: 'building-accessible-interfaces',
        categoryIndex: 3, // Tutorials
        imageIndex: 2,
        excerpt: 'Learn how to create web interfaces that are accessible to everyone.',
        content: 'Accessibility is not just a nice-to-have—it is essential. This comprehensive guide covers everything from semantic HTML to ARIA attributes, helping you build interfaces that work for all users regardless of their abilities.',
      },
      {
        title: 'The Art of Typography in Digital Design',
        slug: 'art-of-typography',
        categoryIndex: 0, // Design
        imageIndex: 3,
        excerpt: 'Discover how typography can transform your digital designs.',
        content: 'Typography is the backbone of design. The right typeface can convey emotion, establish hierarchy, and create memorable experiences. Learn how to master the art of typography in your digital projects.',
      },
      {
        title: 'Color Theory for Developers: From Basics to Advanced',
        slug: 'color-theory-developers',
        categoryIndex: 2, // Creativity
        imageIndex: 4,
        excerpt: 'Understanding color theory will make you a better developer and designer.',
        content: 'Color is a powerful tool that can influence user behavior and emotion. This guide breaks down color theory concepts in a way that is practical for developers, from basic color wheels to advanced palette generation techniques.',
      },
      {
        title: 'Design Systems at Scale: Lessons from Top Companies',
        slug: 'design-systems-at-scale',
        categoryIndex: 1, // Development
        imageIndex: 5,
        excerpt: 'How leading tech companies build and maintain their design systems.',
        content: 'Design systems are the foundation of consistent, scalable product design. Learn from the experiences of companies like Airbnb, Google, and Shopify as they share their strategies for building and maintaining design systems at scale.',
      },
    ]

    const posts: Post[] = []
    for (const postData of postsData) {
      try {
        const existing = await payload.find({
          collection: 'posts',
          where: { slug: { equals: postData.slug } },
          limit: 1,
        })
        if (existing.docs.length > 0) {
          console.log(`  ⚠️  Post "${postData.title}" already exists, updating heroImage...`)
          const updated = await payload.update({
            collection: 'posts',
            id: existing.docs[0].id,
            context: { disableRevalidate: true },
            data: {
              heroImage: getMediaId(postData.imageIndex),
            },
          })
          console.log(`  ✅ Post updated with heroImage: "${postData.title}"`)
          posts.push(updated)
        } else {
          const created = await payload.create({
            collection: 'posts',
            context: { disableRevalidate: true },
            data: {
              title: postData.title,
              slug: postData.slug,
              heroImage: getMediaId(postData.imageIndex),
              categories: [categories[postData.categoryIndex]?.id].filter(Boolean),
              publishedAt: new Date().toISOString(),
              _status: 'published',
              content: {
                root: {
                  type: 'root',
                  version: 1,
                  direction: 'ltr' as const,
                  format: '' as const,
                  indent: 0,
                  children: [
                    {
                      type: 'paragraph',
                      version: 1,
                      direction: 'ltr' as const,
                      format: '' as const,
                      indent: 0,
                      children: [{ type: 'text', text: postData.excerpt, version: 1 }],
                    },
                    {
                      type: 'paragraph',
                      version: 1,
                      direction: 'ltr' as const,
                      format: '' as const,
                      indent: 0,
                      children: [{ type: 'text', text: postData.content, version: 1 }],
                    },
                  ],
                },
              },
              meta: {
                title: postData.title,
                description: postData.excerpt,
              },
            },
          })
          console.log(`  ✅ Post created: "${postData.title}"`)
          posts.push(created)
        }
      } catch (error) {
        console.error(`  ❌ Error with post "${postData.title}":`, error)
      }
    }

    // 4. Create Navigation
    console.log('\n📋 Creating navigation...')
    let navigation
    try {
      const existingNav = await payload.find({
        collection: 'navigation',
        where: { name: { equals: 'Blog Premium' } },
        limit: 1,
      })
      if (existingNav.docs.length > 0) {
        navigation = existingNav.docs[0]
        console.log('  ⚠️  Navigation already exists')
      } else {
        navigation = await payload.create({
          collection: 'navigation',
          data: {
            name: 'Blog Premium',
            items: [
              { label: 'Home', link: { type: 'custom', url: '/', newTab: false } },
              { label: 'Categories', link: { type: 'custom', url: '/categories', newTab: false } },
              { label: 'About', link: { type: 'custom', url: '/about', newTab: false } },
              { label: 'Subscribe', link: { type: 'custom', url: '/subscribe', newTab: false } },
            ],
          },
        })
        console.log('  ✅ Navigation created')
      }
    } catch {
      console.log('  ⚠️  Error creating navigation, continuing...')
    }

    // 5. Update Header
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
            label: 'Subscribe',
            link: '/subscribe',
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
              title: 'Explore',
              links: [
                { label: 'Home', link: { type: 'custom', url: '/', newTab: false } },
                { label: 'Categories', link: { type: 'custom', url: '/categories', newTab: false } },
                { label: 'About', link: { type: 'custom', url: '/about', newTab: false } },
              ],
            },
            {
              title: 'Connect',
              links: [
                { label: 'Subscribe', link: { type: 'custom', url: '/subscribe', newTab: false } },
                { label: 'Contact', link: { type: 'custom', url: 'mailto:hello@creativejournal.com', newTab: false } },
              ],
            },
          ],
          socialLinks: [
            { platform: 'twitter', url: 'https://twitter.com' },
            { platform: 'instagram', url: 'https://instagram.com' },
            { platform: 'linkedin', url: 'https://linkedin.com' },
            { platform: 'github', url: 'https://github.com' },
          ],
          copyright: '© {year} The Creative Journal. All rights reserved.',
          description: 'Insights and inspiration on design, technology, and creativity.',
        },
      })
      console.log('  ✅ Footer updated')
    } catch {
      console.log('  ⚠️  Error updating footer')
    }

    // 6. Create Pages
    const pages = [
      // HOME PAGE
      {
        title: 'Home',
        slug: 'home',
        meta: {
          title: 'The Creative Journal | Design, Tech & Creativity',
          description: 'Insights and inspiration on design, technology, and creativity. Join our community of thinkers and makers.',
        },
        layout: [
          // 1. AnimatedHero
          {
            blockType: 'animatedHero',
            title: 'The Creative Journal',
            subtitle: 'Insights on Design, Tech & Creativity. A space for thinkers, makers, and dreamers.',
            splitTextStyle: 'words',
            buttons: [
              {
                link: {
                  type: 'custom',
                  url: '/categories',
                  label: 'Start Reading',
                  appearance: 'default',
                },
              },
              {
                link: {
                  type: 'custom',
                  url: '/subscribe',
                  label: 'Subscribe',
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
            anim: blogAnim('splitTextReveal'),
          },

          // 2. Marquee - Trending Topics
          {
            blockType: 'marquee',
            contentType: 'text',
            textItems: [
              { text: 'DESIGN', highlight: true },
              { text: 'TECHNOLOGY', highlight: false },
              { text: 'CREATIVITY', highlight: false },
              { text: 'INNOVATION', highlight: true },
              { text: 'INSPIRATION', highlight: false },
              { text: 'TUTORIALS', highlight: false },
            ],
            direction: 'left',
            speed: 'medium',
            pauseOnHover: true,
            gap: 60,
            duplicateCount: 3,
            separator: '★',
            textSize: 'large',
            strokeText: true,
            anim: blogAnim('marqueeLoop'),
          },

          // 3. FeaturedPosts
          {
            blockType: 'featuredPosts',
            posts: posts.slice(0, 3).map((p) => p.id),
            layout: 'hero-side',
            heading: 'Featured Stories',
            showExcerpt: true,
            showAuthor: true,
            showDate: true,
            showCategory: true,
          },

          // 4. LatestPosts
          {
            blockType: 'latestPosts',
            heading: 'Latest Articles',
            description: 'Fresh insights and ideas from our contributors',
            limit: 6,
            columns: '3',
            showExcerpt: true,
            showAuthor: true,
            showDate: true,
            showCategory: true,
            showReadMore: true,
            readMoreLink: '/categories',
          },

          // 5. Counter - Blog Stats
          {
            blockType: 'counter',
            title: 'Our Growing Community',
            counters: [
              { value: 200, suffix: '+', label: 'Articles Published', decimals: 0 },
              { value: 50, suffix: 'K+', label: 'Monthly Readers', decimals: 0 },
              { value: 5, suffix: '+', label: 'Years of Content', decimals: 0 },
              { value: 10, suffix: '+', label: 'Contributors', decimals: 0 },
            ],
            layout: 'row',
            easing: 'spring',
            countDuration: 2,
            staggerStart: true,
            showDividers: true,
            anim: blogAnim('counterSpring'),
          },

          // 6. PostCarousel
          {
            blockType: 'postCarousel',
            source: 'recent',
            count: 6,
            heading: 'Popular This Week',
            autoplay: true,
            showDots: true,
            showArrows: true,
            autoplaySpeed: 5000,
          },

          // 7. CTA
          {
            blockType: 'cta',
            heading: 'Never Miss a Story',
            text: 'Subscribe to our newsletter and get the latest articles delivered to your inbox.',
            links: [
              {
                link: {
                  type: 'custom',
                  url: '/subscribe',
                  label: 'Subscribe Now',
                  appearance: 'default',
                },
              },
            ],
          },
        ],
      },

      // CATEGORIES PAGE
      {
        title: 'Categories',
        slug: 'categories',
        meta: {
          title: 'Explore Topics | The Creative Journal',
          description: 'Browse our collection of articles by topic. Find content on design, development, creativity, and more.',
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: 'Explore Topics',
            subtitle: 'Discover content by category',
            splitTextStyle: 'chars',
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: blogAnim('splitTextReveal'),
          },

          // CategoryFilter
          {
            blockType: 'categoryFilter',
            heading: 'Browse by Category',
            variant: 'pills',
            showAll: true,
            showCounts: true,
          },

          // PostGrid
          {
            blockType: 'postGrid',
            heading: 'All Articles',
            source: 'latest',
            limit: 9,
            columns: '3',
            variant: 'default',
            showExcerpt: true,
            showAuthor: true,
            showDate: true,
            showCategory: true,
          },
        ],
      },

      // ABOUT PAGE
      {
        title: 'About',
        slug: 'about',
        meta: {
          title: 'About The Journal | The Creative Journal',
          description: 'Learn about our mission to share insights on design, technology, and creativity with the world.',
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: 'About The Journal',
            subtitle: 'Our story and mission',
            splitTextStyle: 'words',
            backgroundType: 'color',
            backgroundColor: '#0a0a0a',
            overlay: false,
            alignment: 'center',
            height: 'half',
            textColor: 'light',
            anim: blogAnim('splitTextReveal'),
          },

          // SplitScreen - Story
          {
            blockType: 'split',
            left: {
              contentType: 'image',
              image: getMediaId(0),
              backgroundColor: '#1a1a1a',
              textColor: 'light',
            },
            right: {
              contentType: 'text',
              title: 'Our Mission',
              content: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: 'The Creative Journal was founded with a simple mission: to share knowledge and inspire creativity. We believe that great ideas deserve to be shared, and that everyone has the potential to create something meaningful.',
                        },
                      ],
                    },
                    {
                      type: 'paragraph',
                      children: [
                        {
                          type: 'text',
                          text: 'Our team of writers, designers, and developers come together to create content that educates, inspires, and challenges conventional thinking. Whether you are a seasoned professional or just starting out, there is something here for you.',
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
            anim: blogAnim('splitReveal'),
          },

          // KineticTypography - Quote
          {
            blockType: 'kineticTypo',
            text: 'We believe great ideas deserve to be shared with the world',
            style: 'wave',
            splitBy: 'words',
            textSize: 'xlarge',
            textAlign: 'center',
            scrubbed: false,
            loop: false,
            staggerDelay: 0.05,
            highlightWords: [{ word: 'great' }, { word: 'shared' }],
            anim: blogAnim('kineticScale'),
          },

          // Counter - Milestones
          {
            blockType: 'counter',
            title: 'Our Journey',
            counters: [
              { value: 5, suffix: '+', label: 'Years Active', decimals: 0 },
              { value: 200, suffix: '+', label: 'Articles Published', decimals: 0 },
              { value: 50, suffix: '+', label: 'Countries Reached', decimals: 0 },
              { value: 10, suffix: '+', label: 'Team Members', decimals: 0 },
            ],
            layout: 'grid-4',
            easing: 'spring',
            countDuration: 2,
            staggerStart: true,
            anim: blogAnim('counterSpring'),
          },
        ],
      },

      // SUBSCRIBE PAGE
      {
        title: 'Subscribe',
        slug: 'subscribe',
        meta: {
          title: 'Subscribe | The Creative Journal',
          description: 'Join our newsletter and get the latest articles on design, technology, and creativity delivered to your inbox.',
        },
        layout: [
          // Hero
          {
            blockType: 'animatedHero',
            title: 'Stay Inspired',
            subtitle: 'Join our newsletter and get weekly insights on design, tech, and creativity delivered straight to your inbox.',
            splitTextStyle: 'chars',
            buttons: [
              {
                link: {
                  type: 'custom',
                  url: 'mailto:hello@creativejournal.com',
                  label: 'hello@creativejournal.com',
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
            anim: blogAnim('splitTextReveal'),
          },

          // Content - Benefits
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
                        children: [{ type: 'text', text: 'Weekly Insights' }],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: 'Curated articles and resources delivered every Friday.' }],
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
                        children: [{ type: 'text', text: 'Exclusive Content' }],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: 'Access to subscriber-only articles and resources.' }],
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
                        children: [{ type: 'text', text: 'Community Access' }],
                      },
                      {
                        type: 'paragraph',
                        children: [{ type: 'text', text: 'Join our community of 50,000+ creative professionals.' }],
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
              { text: 'JOIN 50,000+ READERS', highlight: true },
              { text: 'FREE WEEKLY NEWSLETTER', highlight: false },
              { text: 'EXCLUSIVE CONTENT', highlight: false },
              { text: 'NO SPAM', highlight: true },
            ],
            direction: 'right',
            speed: 'slow',
            pauseOnHover: false,
            gap: 80,
            duplicateCount: 2,
            separator: '★',
            textSize: 'xlarge',
            strokeText: false,
            anim: blogAnim('marqueeLoop'),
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
    console.log('\n✨ Blog Premium seeding complete!\n')
    console.log(`  Categories: ${categories.length}`)
    console.log(`  Posts: ${posts.length}`)
    console.log(`  Pages: ${pagesCreated} new (${pages.length} total)`)
    console.log('\n📍 Visit the site to see the blog:')
    console.log('   - Homepage: http://localhost:3000/')
    console.log('   - Categories: http://localhost:3000/categories')
    console.log('   - About: http://localhost:3000/about')
    console.log('   - Subscribe: http://localhost:3000/subscribe')
    console.log('\n📝 Blog blocks:')
    console.log('   - FeaturedPosts: Hero + sidebar layout')
    console.log('   - LatestPosts: 6 posts in 3-column grid')
    console.log('   - PostCarousel: Autoplay carousel')
    console.log('   - PostGrid: All articles grid')
    console.log('   - CategoryFilter: Pills navigation')
    console.log('\n🎨 Premium blocks with GSAP animations:')
    console.log('   - AnimatedHero: Split text reveal (smooth)')
    console.log('   - Marquee: Trending topics')
    console.log('   - Counter: Blog statistics')
    console.log('   - KineticTypography: Animated quote')
    console.log('   - SplitScreen: About story section')
    console.log('\n')
  } catch (error) {
    console.error('❌ Error seeding blog premium:', error)
    process.exit(1)
  }

  process.exit(0)
}

seedBlogPremium()
