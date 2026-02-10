import type { Template } from './index'

export const ecommerceTemplate: Template = {
  name: 'E-commerce',
  description: 'Online store template with product showcase and shopping features',
  pages: [
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'Shop | Quality Products, Great Prices',
        description: 'Discover our curated collection of quality products.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Shop the Latest Collection',
          subtitle: 'Discover quality products crafted with care. Free shipping on orders over $50.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/shop',
                label: 'Shop Now',
                appearance: 'default',
              },
            },
          ],
        },
        {
          blockType: 'productCarousel',
          heading: 'Featured Products',
          category: null,
          limit: 8,
        },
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
                      children: [{ type: 'text', text: 'Shop by Category' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'iconList',
          heading: '',
          items: [
            { icon: 'shirt', title: 'Clothing', description: 'Stylish apparel for every occasion.' },
            { icon: 'watch', title: 'Accessories', description: 'Complete your look with our accessories.' },
            { icon: 'home', title: 'Home & Living', description: 'Beautiful items for your space.' },
            { icon: 'gift', title: 'Gifts', description: 'Perfect presents for loved ones.' },
          ],
        },
        {
          blockType: 'productGrid',
          heading: 'New Arrivals',
          limit: 4,
          columns: '4',
        },
        {
          blockType: 'testimonial',
          title: 'What Our Customers Say',
          quotes: [
            {
              text: 'Amazing quality and fast shipping! I love shopping here.',
              author: 'Emily R.',
              role: 'Verified Buyer',
            },
            {
              text: 'Great customer service and beautiful products. Highly recommend!',
              author: 'Michael T.',
              role: 'Verified Buyer',
            },
          ],
        },
        {
          blockType: 'iconList',
          heading: 'Why Shop With Us',
          items: [
            { icon: 'truck', title: 'Free Shipping', description: 'On orders over $50' },
            { icon: 'refresh-cw', title: 'Easy Returns', description: '30-day return policy' },
            { icon: 'shield', title: 'Secure Payment', description: '100% secure checkout' },
            { icon: 'headphones', title: '24/7 Support', description: 'Here to help anytime' },
          ],
        },
        {
          blockType: 'newsletter',
          heading: 'Join Our Newsletter',
          description: 'Subscribe for exclusive offers and 10% off your first order.',
          buttonLabel: 'Subscribe',
        },
      ],
    },
    {
      title: 'Shop',
      slug: 'shop',
      meta: {
        title: 'All Products | Shop',
        description: 'Browse our complete collection of products.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'All Products',
          subtitle: 'Browse our complete collection.',
        },
        {
          blockType: 'productGrid',
          columns: '4',
          limit: 12,
        },
      ],
    },
    {
      title: 'About',
      slug: 'about',
      meta: {
        title: 'About Us | Shop',
        description: 'Learn about our story and values.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Our Story',
          subtitle: 'Quality products, sustainable practices.',
        },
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
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'We started this shop with a simple mission: bring quality products to customers who care about craftsmanship and sustainability. Every item in our store is carefully selected to meet our high standards.' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'We work directly with artisans and manufacturers who share our values, ensuring fair wages and environmentally responsible practices throughout our supply chain.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'stats',
          heading: 'Our Impact',
          stats: [
            { value: '10K+', label: 'Happy Customers' },
            { value: '500+', label: 'Products' },
            { value: '50+', label: 'Artisan Partners' },
            { value: '100%', label: 'Sustainable' },
          ],
        },
      ],
    },
    {
      title: 'Contact',
      slug: 'contact',
      meta: {
        title: 'Contact | Shop',
        description: 'Get in touch with our team.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Contact Us',
          subtitle: "We're here to help.",
        },
        {
          blockType: 'content',
          columns: [
            {
              size: 'half',
              richText: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'heading',
                      tag: 'h3',
                      children: [{ type: 'text', text: 'Customer Service' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Email: support@shop.com\nPhone: +1 (555) 123-4567\nHours: Mon-Fri 9am-6pm EST' }],
                    },
                  ],
                },
              },
            },
            {
              size: 'half',
              richText: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'heading',
                      tag: 'h3',
                      children: [{ type: 'text', text: 'Returns & Exchanges' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'We offer a 30-day return policy for all unused items in original packaging. See our returns page for more details.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'faq',
          title: 'Frequently Asked Questions',
          items: [
            {
              question: 'How long does shipping take?',
              answer: {
                root: {
                  type: 'root',
                  children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Standard shipping takes 5-7 business days. Express shipping is available for 2-3 day delivery.' }] }],
                },
              },
            },
            {
              question: 'What is your return policy?',
              answer: {
                root: {
                  type: 'root',
                  children: [{ type: 'paragraph', children: [{ type: 'text', text: 'We accept returns within 30 days of purchase for items in original condition.' }] }],
                },
              },
            },
            {
              question: 'Do you ship internationally?',
              answer: {
                root: {
                  type: 'root',
                  children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes! We ship to over 50 countries worldwide.' }] }],
                },
              },
            },
          ],
        },
      ],
    },
  ],
  navigation: {
    name: 'Main Navigation',
    items: [
      { label: 'Home', link: { type: 'custom', url: '/' } },
      {
        label: 'Shop',
        link: { type: 'custom', url: '/shop' },
        children: [
          { label: 'All Products', link: { type: 'custom', url: '/shop' } },
          { label: 'New Arrivals', link: { type: 'custom', url: '/shop?sort=newest' } },
          { label: 'Best Sellers', link: { type: 'custom', url: '/shop?sort=popular' } },
          { label: 'Sale', link: { type: 'custom', url: '/shop?sale=true' } },
        ],
      },
      { label: 'About', link: { type: 'custom', url: '/about' } },
      { label: 'Contact', link: { type: 'custom', url: '/contact' } },
    ],
  },
  header: {
    transparentMode: false,
    sticky: true,
    cta: {
      enabled: true,
      label: 'Shop Now',
      link: '/shop',
      style: 'primary',
    },
  },
  footer: {
    columns: [
      {
        title: 'Shop',
        links: [
          { label: 'All Products', link: { type: 'custom', url: '/shop' } },
          { label: 'New Arrivals', link: { type: 'custom', url: '/shop?sort=newest' } },
          { label: 'Best Sellers', link: { type: 'custom', url: '/shop?sort=popular' } },
          { label: 'Sale', link: { type: 'custom', url: '/shop?sale=true' } },
        ],
      },
      {
        title: 'Customer Service',
        links: [
          { label: 'Contact Us', link: { type: 'custom', url: '/contact' } },
          { label: 'FAQs', link: { type: 'custom', url: '/contact#faq' } },
          { label: 'Shipping Info', link: { type: 'custom', url: '/shipping' } },
          { label: 'Returns', link: { type: 'custom', url: '/returns' } },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About Us', link: { type: 'custom', url: '/about' } },
          { label: 'Sustainability', link: { type: 'custom', url: '/sustainability' } },
        ],
      },
    ],
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com' },
      { platform: 'facebook', url: 'https://facebook.com' },
      { platform: 'twitter', url: 'https://twitter.com' },
    ],
    copyright: '© {year} Shop. All rights reserved.',
    description: 'Quality products, crafted with care.',
  },
}
