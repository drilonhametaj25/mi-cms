import type { Template } from './index'

export const restaurantTemplate: Template = {
  name: 'Restaurant',
  description: 'Restaurant and food business template with menu, gallery, and reservations',
  pages: [
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'La Cucina | Fine Italian Dining',
        description: 'Experience authentic Italian cuisine in a warm, welcoming atmosphere. Reserve your table today.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Experience Authentic Italian Cuisine',
          subtitle: 'Fresh ingredients, time-honored recipes, and a passion for hospitality. Join us for an unforgettable dining experience.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/reservations',
                label: 'Reserve a Table',
                appearance: 'default',
              },
            },
            {
              link: {
                type: 'custom',
                url: '/menu',
                label: 'View Menu',
                appearance: 'outline',
              },
            },
          ],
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
                      children: [{ type: 'text', text: 'Our Story' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'For over 25 years, La Cucina has been serving authentic Italian dishes made with love and the finest ingredients. Our recipes have been passed down through generations, bringing the flavors of Italy to your table.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'iconList',
          heading: 'What Makes Us Special',
          items: [
            { icon: 'leaf', title: 'Fresh Ingredients', description: 'Locally sourced, farm-to-table produce.' },
            { icon: 'chef-hat', title: 'Expert Chefs', description: 'Trained in the traditions of Italian cooking.' },
            { icon: 'wine', title: 'Fine Wines', description: 'Curated selection from Italian vineyards.' },
            { icon: 'heart', title: 'Made with Love', description: 'Every dish prepared with passion.' },
          ],
        },
        {
          blockType: 'gallery',
          heading: 'Our Dishes',
          images: [],
        },
        {
          blockType: 'testimonial',
          heading: 'What Our Guests Say',
          testimonials: [
            {
              quote: 'The best Italian food outside of Italy. The pasta is made fresh daily and you can taste the difference.',
              author: 'Maria G.',
              role: 'Food Critic',
            },
            {
              quote: 'A hidden gem! The atmosphere is perfect for a romantic dinner and the service is impeccable.',
              author: 'James L.',
              role: 'Regular Guest',
            },
          ],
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
                      tag: 'h2',
                      children: [{ type: 'text', text: 'Hours & Location' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Tuesday - Thursday: 5pm - 10pm\nFriday - Saturday: 5pm - 11pm\nSunday: 4pm - 9pm\nMonday: Closed' }],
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
                      tag: 'h2',
                      children: [{ type: 'text', text: 'Contact' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: '123 Main Street\nNew York, NY 10001\n\nPhone: (555) 123-4567\nEmail: info@lacucina.com' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'callToAction',
          heading: 'Ready to Dine With Us?',
          text: 'Reserve your table today and experience the best of Italian cuisine.',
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
    {
      title: 'Menu',
      slug: 'menu',
      meta: {
        title: 'Menu | La Cucina',
        description: 'Explore our authentic Italian menu featuring pasta, seafood, and more.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Our Menu',
          subtitle: 'Authentic Italian dishes made with fresh, quality ingredients.',
        },
        {
          blockType: 'tabs',
          heading: '',
          tabs: [
            {
              label: 'Antipasti',
              content: {
                root: {
                  type: 'root',
                  children: [
                    { type: 'heading', tag: 'h3', children: [{ type: 'text', text: 'Bruschetta - $12' }] },
                    { type: 'paragraph', children: [{ type: 'text', text: 'Grilled bread with fresh tomatoes, basil, and olive oil.' }] },
                    { type: 'heading', tag: 'h3', children: [{ type: 'text', text: 'Carpaccio - $16' }] },
                    { type: 'paragraph', children: [{ type: 'text', text: 'Thinly sliced beef with arugula and parmesan.' }] },
                  ],
                },
              },
            },
            {
              label: 'Pasta',
              content: {
                root: {
                  type: 'root',
                  children: [
                    { type: 'heading', tag: 'h3', children: [{ type: 'text', text: 'Spaghetti Carbonara - $22' }] },
                    { type: 'paragraph', children: [{ type: 'text', text: 'Classic Roman pasta with guanciale, egg, and pecorino.' }] },
                    { type: 'heading', tag: 'h3', children: [{ type: 'text', text: 'Lasagna - $24' }] },
                    { type: 'paragraph', children: [{ type: 'text', text: 'Layers of fresh pasta with meat ragu and bechamel.' }] },
                  ],
                },
              },
            },
            {
              label: 'Secondi',
              content: {
                root: {
                  type: 'root',
                  children: [
                    { type: 'heading', tag: 'h3', children: [{ type: 'text', text: 'Ossobuco - $38' }] },
                    { type: 'paragraph', children: [{ type: 'text', text: 'Braised veal shank with gremolata.' }] },
                    { type: 'heading', tag: 'h3', children: [{ type: 'text', text: 'Branzino - $34' }] },
                    { type: 'paragraph', children: [{ type: 'text', text: 'Grilled Mediterranean sea bass with herbs.' }] },
                  ],
                },
              },
            },
          ],
        },
      ],
    },
    {
      title: 'About',
      slug: 'about',
      meta: {
        title: 'About | La Cucina',
        description: 'Learn about our story, our chefs, and our passion for Italian cuisine.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Our Story',
          subtitle: 'A family tradition of Italian hospitality.',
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
                      children: [{ type: 'text', text: 'La Cucina was founded in 1998 by the Rossi family, who brought their love of authentic Italian cooking from Naples to New York. What started as a small neighborhood trattoria has grown into one of the city\'s most beloved Italian restaurants.' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Today, we continue the tradition of serving classic Italian dishes made with fresh, seasonal ingredients and recipes passed down through generations. Our chefs trained in Italy and bring their expertise to every dish.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'team',
          heading: 'Meet Our Team',
          members: [],
        },
      ],
    },
    {
      title: 'Gallery',
      slug: 'gallery',
      meta: {
        title: 'Gallery | La Cucina',
        description: 'See our beautiful restaurant and delicious dishes.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Gallery',
          subtitle: 'A glimpse into La Cucina.',
        },
        {
          blockType: 'gallery',
          heading: 'Our Restaurant',
          images: [],
        },
        {
          blockType: 'gallery',
          heading: 'Our Dishes',
          images: [],
        },
      ],
    },
    {
      title: 'Reservations',
      slug: 'reservations',
      meta: {
        title: 'Reservations | La Cucina',
        description: 'Book your table at La Cucina.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Make a Reservation',
          subtitle: 'Join us for an unforgettable dining experience.',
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
                      children: [{ type: 'text', text: 'To make a reservation, please call us at (555) 123-4567 or email reservations@lacucina.com. We recommend booking at least 2 days in advance for weekend dining.' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'For parties of 8 or more, please contact us directly to discuss private dining options.' }],
                    },
                  ],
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
      { label: 'Menu', link: { type: 'custom', url: '/menu' } },
      { label: 'About', link: { type: 'custom', url: '/about' } },
      { label: 'Gallery', link: { type: 'custom', url: '/gallery' } },
      { label: 'Reservations', link: { type: 'custom', url: '/reservations' } },
    ],
  },
  header: {
    transparentMode: true,
    sticky: true,
    cta: {
      enabled: true,
      label: 'Reserve a Table',
      link: '/reservations',
      style: 'primary',
    },
  },
  footer: {
    columns: [
      {
        title: 'Menu',
        links: [
          { label: 'Antipasti', link: { type: 'custom', url: '/menu#antipasti' } },
          { label: 'Pasta', link: { type: 'custom', url: '/menu#pasta' } },
          { label: 'Secondi', link: { type: 'custom', url: '/menu#secondi' } },
          { label: 'Desserts', link: { type: 'custom', url: '/menu#desserts' } },
        ],
      },
      {
        title: 'Visit Us',
        links: [
          { label: 'About', link: { type: 'custom', url: '/about' } },
          { label: 'Gallery', link: { type: 'custom', url: '/gallery' } },
          { label: 'Reservations', link: { type: 'custom', url: '/reservations' } },
        ],
      },
    ],
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com' },
      { platform: 'facebook', url: 'https://facebook.com' },
    ],
    copyright: '© {year} La Cucina. All rights reserved.',
    description: 'Authentic Italian cuisine in the heart of the city.',
  },
}
