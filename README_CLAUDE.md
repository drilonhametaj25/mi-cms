# 🚀 PROMPT MASTER: MiCMS Platform — Payload CMS + Next.js + GSAP/Framer Motion + Stripe/PayPal

> **Progetto:** MiCMS — CMS Open Source Premium con Builder Visuale, Animazioni Award-Winning e E-commerce Integrato
> **Stack:** Payload CMS 3.x + Next.js 15 (App Router) + GSAP + Framer Motion + Stripe + PayPal + Tailwind CSS + Lenis
> **Licenza Output:** MIT (derivato da Payload CMS MIT)
> **Metodologia:** Architecture-First + Vertical Slice Development (vedi sezione Contratti Architetturali)

---

## ISTRUZIONI OPERATIVE PER CLAUDE CODE

### ⚠️ LEGGI SEMPRE PRIMA DI OGNI TASK

Prima di scrivere QUALSIASI codice, rispondi a queste 5 domande:
1. Quali file LEGGERAI per contestualizzare?
2. Quali file MODIFICHERAI o CREERAI?
3. Quali tipi/interfacce USERAI da shared?
4. Quali moduli potrebbero ROMPERSI?
5. Come VERIFICHERAI che tutto funziona?

**Aspetta approvazione prima di procedere.**

### Workflow Obbligatorio per Ogni Task

```
STEP 1: ANALISI → Identifica moduli impattati, verifica tipi condivisi, controlla dipendenze
STEP 2: DESIGN  → Proponi tipi, schema DB, API. ATTENDI APPROVAZIONE.
STEP 3: IMPLEMENTA → Codice seguendo design approvato, usa tipi da shared/
STEP 4: VERIFICA → TypeScript compila, test passano, moduli dipendenti OK
STEP 5: DOCUMENTA → Aggiorna /docs se necessario
```

### Convenzioni di Naming

| Contesto | Formato | Esempio |
|----------|---------|---------|
| Variabili/funzioni | camelCase | `createInvoice()` |
| Tipi/Interfacce | PascalCase | `CustomerType` |
| File componenti | PascalCase | `HeroSection.tsx` |
| File utility | kebab-case | `animation-utils.ts` |
| Database/campi | snake_case | `customer_id` |
| CSS classes | kebab-case + BEM dove serve | `hero-section__title` |
| Payload collections | PascalCase slug kebab | `slug: 'blog-posts'` |

### Import Rules

```typescript
// ✅ CORRETTO — usa sempre tipi condivisi
import { Customer, Product } from '@/types/shared';
import { AnimationConfig } from '@/types/shared/animations';

// ❌ SBAGLIATO — mai ridefinire tipi che esistono in shared
interface Customer { ... }
```

---

## 1. VISIONE DEL PROGETTO

### Cos'è MiCMS

Un CMS/Website Builder open-source (MIT) costruito su Payload CMS che permette di creare siti web di qualità Awwwards con:

- **Builder Visuale** — Live Preview di Payload con blocchi drag-and-drop
- **Componenti Base** — Tutti i componenti standard WordPress (header, footer, hero, gallery, forms, ecc.)
- **Componenti Premium** — Animazioni GSAP + Framer Motion livello Awwwards
- **E-commerce** — Stripe + PayPal per vendita prodotti fisici/digitali
- **Blog** — Sistema articoli completo con categorie, tag, autori
- **Template System** — Template pre-costruiti stile Awwwards selezionabili al setup
- **SEO-First** — Ogni componente e pagina ottimizzati per SEO out-of-the-box

### Riferimenti Design (Awwwards Winners)

I template e componenti devono raggiungere questo livello qualitativo:

- **Lusion v3** (SOTY 2024) — WebGL, 3D interattivo, scroll storytelling
- **Don't Board Me** (Users' Choice 2024) — Colori vivaci, micro-interazioni, GSAP fluido
- **Opal Tadpole** (SOTY 2024) — Minimalismo premium, tipografia cinematica
- **Igloo** (Developer SOTY 2024) — Immersive 3D + scroll interaction intuitiva
- **Mana Yerba Mate** (SOTY 2023) — E-commerce creativo, animazioni prodotto
- **KPR** (SOTY 2022) — Layout unconventional, motion design avanzato

### Pattern di Animazione Award-Winning da Implementare

1. **Scroll-triggered reveals** — Elementi che appaiono con fade/slide/scale all'ingresso viewport
2. **Parallax multi-layer** — Background a velocità diverse per profondità
3. **Kinetic typography** — Testo animato con SplitText, scale, rotation
4. **Smooth scrolling** — Lenis per scroll fluido sincronizzato con ScrollTrigger
5. **Page transitions** — Transizioni cinematiche tra pagine (Framer Motion + AnimatePresence)
6. **Cursor follower** — Custom cursor interattivo che reagisce agli elementi
7. **Magnetic buttons** — Bottoni che attraggono il cursore
8. **Image reveal** — Immagini che si svelano con mask/clip-path animati
9. **Horizontal scroll sections** — Sezioni che scrollano orizzontalmente
10. **Staggered grid animations** — Griglie con animazioni sfalsate
11. **Morphing shapes** — SVG che si trasformano allo scroll
12. **Counter animations** — Numeri che contano animati (statistiche)
13. **Marquee/Infinite scroll** — Testo o immagini in loop infinito
14. **3D card tilt** — Carte con effetto tilt 3D al mouse hover
15. **Noise/grain overlay** — Effetto grana cinematica

---

## 2. ARCHITETTURA DEL SISTEMA

### Struttura Directory Completa

```
/micms
├── /docs                              ← CONTRATTI ARCHITETTURALI
│   ├── ARCHITECTURE.md
│   ├── DATA_MODEL.md
│   ├── API_CONTRACTS.md
│   ├── MODULE_DEPENDENCIES.md
│   ├── CONVENTIONS.md
│   └── COMPONENT_CATALOG.md
│
├── /src
│   ├── /app                           ← Next.js App Router
│   │   ├── /(frontend)                ← Route group sito pubblico
│   │   │   ├── /layout.tsx            ← Layout principale con Lenis + providers
│   │   │   ├── /page.tsx              ← Homepage
│   │   │   ├── /[slug]/page.tsx       ← Pagine dinamiche
│   │   │   ├── /blog
│   │   │   │   ├── /page.tsx          ← Lista articoli
│   │   │   │   └── /[slug]/page.tsx   ← Singolo articolo
│   │   │   ├── /shop
│   │   │   │   ├── /page.tsx          ← Catalogo prodotti
│   │   │   │   ├── /[slug]/page.tsx   ← Singolo prodotto
│   │   │   │   ├── /cart/page.tsx     ← Carrello
│   │   │   │   └── /checkout/page.tsx ← Checkout
│   │   │   └── /api
│   │   │       ├── /stripe/webhook/route.ts
│   │   │       ├── /paypal/webhook/route.ts
│   │   │       └── /revalidate/route.ts
│   │   │
│   │   └── /(payload)                 ← Payload Admin Panel
│   │       └── /admin/[[...segments]]/page.tsx
│   │
│   ├── /types
│   │   └── /shared                    ← SINGLE SOURCE OF TRUTH
│   │       ├── index.ts               ← Re-export tutto
│   │       ├── user.ts
│   │       ├── page.ts
│   │       ├── product.ts
│   │       ├── order.ts
│   │       ├── blog.ts
│   │       ├── media.ts
│   │       ├── navigation.ts
│   │       ├── seo.ts
│   │       ├── template.ts
│   │       ├── animations.ts          ← Tipi per config animazioni
│   │       └── common.ts             ← ID, Status, Timestamp, enums
│   │
│   ├── /payload                       ← Configurazione Payload CMS
│   │   ├── payload.config.ts          ← Config principale
│   │   ├── /collections               ← Collezioni Payload
│   │   │   ├── Users.ts
│   │   │   ├── Pages.ts
│   │   │   ├── Products.ts
│   │   │   ├── Orders.ts
│   │   │   ├── BlogPosts.ts
│   │   │   ├── Categories.ts
│   │   │   ├── Tags.ts
│   │   │   ├── Media.ts
│   │   │   ├── Templates.ts
│   │   │   └── Navigation.ts
│   │   ├── /globals                   ← Globals Payload
│   │   │   ├── SiteSettings.ts
│   │   │   ├── Header.ts
│   │   │   ├── Footer.ts
│   │   │   └── SEODefaults.ts
│   │   ├── /blocks                    ← Blocchi per il Page Builder
│   │   │   ├── /base                  ← Componenti base (tipo WordPress)
│   │   │   │   ├── HeroBlock.ts
│   │   │   │   ├── ContentBlock.ts
│   │   │   │   ├── ImageBlock.ts
│   │   │   │   ├── GalleryBlock.ts
│   │   │   │   ├── VideoBlock.ts
│   │   │   │   ├── CTABlock.ts
│   │   │   │   ├── TestimonialBlock.ts
│   │   │   │   ├── FAQBlock.ts
│   │   │   │   ├── PricingBlock.ts
│   │   │   │   ├── TeamBlock.ts
│   │   │   │   ├── ContactFormBlock.ts
│   │   │   │   ├── MapBlock.ts
│   │   │   │   ├── StatsBlock.ts
│   │   │   │   ├── LogoCloudBlock.ts
│   │   │   │   ├── AccordionBlock.ts
│   │   │   │   ├── TabsBlock.ts
│   │   │   │   ├── TimelineBlock.ts
│   │   │   │   ├── BannerBlock.ts
│   │   │   │   ├── DividerBlock.ts
│   │   │   │   ├── SpacerBlock.ts
│   │   │   │   ├── EmbedBlock.ts
│   │   │   │   ├── CodeBlock.ts
│   │   │   │   ├── TableBlock.ts
│   │   │   │   ├── IconListBlock.ts
│   │   │   │   ├── SocialLinksBlock.ts
│   │   │   │   ├── NewsletterBlock.ts
│   │   │   │   └── index.ts
│   │   │   ├── /premium               ← Componenti animati Awwwards
│   │   │   │   ├── AnimatedHeroBlock.ts
│   │   │   │   ├── ParallaxSectionBlock.ts
│   │   │   │   ├── HorizontalScrollBlock.ts
│   │   │   │   ├── KineticTypographyBlock.ts
│   │   │   │   ├── ImageRevealBlock.ts
│   │   │   │   ├── StaggeredGridBlock.ts
│   │   │   │   ├── MarqueeBlock.ts
│   │   │   │   ├── MorphingSVGBlock.ts
│   │   │   │   ├── CounterBlock.ts
│   │   │   │   ├── TiltCardBlock.ts
│   │   │   │   ├── SplitScreenBlock.ts
│   │   │   │   ├── VideoShowcaseBlock.ts
│   │   │   │   ├── BeforeAfterBlock.ts
│   │   │   │   ├── InteractiveSliderBlock.ts
│   │   │   │   ├── ScrollProgressBlock.ts
│   │   │   │   └── index.ts
│   │   │   ├── /ecommerce             ← Blocchi per shop
│   │   │   │   ├── ProductGridBlock.ts
│   │   │   │   ├── FeaturedProductBlock.ts
│   │   │   │   ├── ProductCarouselBlock.ts
│   │   │   │   ├── CartSummaryBlock.ts
│   │   │   │   └── index.ts
│   │   │   └── /blog                  ← Blocchi per blog
│   │   │       ├── LatestPostsBlock.ts
│   │   │       ├── PostGridBlock.ts
│   │   │       ├── CategoryFilterBlock.ts
│   │   │       ├── AuthorBioBlock.ts
│   │   │       └── index.ts
│   │   ├── /fields                    ← Campi Payload riusabili
│   │   │   ├── seo.ts                 ← Meta title, description, OG
│   │   │   ├── animation-config.ts    ← Config animazione per blocco
│   │   │   ├── responsive-settings.ts ← Visibilità/config per device
│   │   │   ├── spacing.ts            ← Padding/margin configurabili
│   │   │   └── rich-text.ts          ← Rich text config con plugin
│   │   ├── /hooks                     ← Payload hooks
│   │   │   ├── revalidate-page.ts
│   │   │   ├── populate-slug.ts
│   │   │   ├── sync-stripe.ts
│   │   │   └── generate-sitemap.ts
│   │   ├── /access                    ← Access control policies
│   │   │   ├── is-admin.ts
│   │   │   ├── is-admin-or-self.ts
│   │   │   └── published-only.ts
│   │   └── /plugins
│   │       ├── seo-plugin.ts
│   │       └── search-plugin.ts
│   │
│   ├── /components                    ← Componenti React (frontend)
│   │   ├── /blocks                    ← Render dei Payload blocks
│   │   │   ├── /base
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── Content.tsx
│   │   │   │   ├── Gallery.tsx
│   │   │   │   ├── ... (1:1 con /payload/blocks/base)
│   │   │   │   └── index.tsx          ← BlockRenderer map
│   │   │   ├── /premium
│   │   │   │   ├── AnimatedHero.tsx
│   │   │   │   ├── ParallaxSection.tsx
│   │   │   │   ├── HorizontalScroll.tsx
│   │   │   │   ├── KineticTypography.tsx
│   │   │   │   ├── ... (1:1 con /payload/blocks/premium)
│   │   │   │   └── index.tsx
│   │   │   ├── /ecommerce
│   │   │   │   ├── ProductGrid.tsx
│   │   │   │   ├── FeaturedProduct.tsx
│   │   │   │   ├── ... (1:1 con /payload/blocks/ecommerce)
│   │   │   │   └── index.tsx
│   │   │   ├── /blog
│   │   │   │   └── ...
│   │   │   └── BlockRenderer.tsx      ← Switch centrale blocco→componente
│   │   ├── /layout
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   └── PageTransition.tsx
│   │   ├── /ecommerce
│   │   │   ├── Cart.tsx
│   │   │   ├── CartItem.tsx
│   │   │   ├── Checkout.tsx
│   │   │   ├── StripeCheckout.tsx
│   │   │   ├── PayPalCheckout.tsx
│   │   │   ├── OrderConfirmation.tsx
│   │   │   └── ProductCard.tsx
│   │   ├── /blog
│   │   │   ├── PostCard.tsx
│   │   │   ├── PostContent.tsx
│   │   │   ├── AuthorCard.tsx
│   │   │   ├── ShareButtons.tsx
│   │   │   └── RelatedPosts.tsx
│   │   ├── /ui                        ← Componenti UI base
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── ... 
│   │   ├── /animations                ← Wrapper animazioni riusabili
│   │   │   ├── FadeIn.tsx
│   │   │   ├── SlideIn.tsx
│   │   │   ├── ScaleIn.tsx
│   │   │   ├── TextReveal.tsx
│   │   │   ├── ParallaxWrapper.tsx
│   │   │   ├── MagneticButton.tsx
│   │   │   ├── CustomCursor.tsx
│   │   │   ├── SmoothScroll.tsx       ← Lenis provider
│   │   │   ├── ScrollProgress.tsx
│   │   │   └── GrainOverlay.tsx
│   │   └── /seo
│   │       ├── MetaTags.tsx
│   │       ├── JsonLd.tsx
│   │       ├── Breadcrumbs.tsx
│   │       └── OpenGraph.tsx
│   │
│   ├── /lib                           ← Utility e servizi
│   │   ├── /animations
│   │   │   ├── gsap-config.ts         ← Setup GSAP + plugin registration
│   │   │   ├── presets.ts             ← Preset animazione riusabili
│   │   │   └── hooks.ts              ← useGSAP, useScrollTrigger, etc.
│   │   ├── /payments
│   │   │   ├── stripe.ts             ← Stripe client + server utils
│   │   │   ├── paypal.ts             ← PayPal client + server utils
│   │   │   └── payment-service.ts    ← Abstraction layer pagamenti
│   │   ├── /seo
│   │   │   ├── metadata.ts           ← generateMetadata helper
│   │   │   ├── sitemap.ts
│   │   │   ├── robots.ts
│   │   │   └── json-ld.ts            ← Schema.org generators
│   │   ├── payload-client.ts          ← Payload Local API helper
│   │   ├── utils.ts                   ← cn(), formatCurrency(), etc.
│   │   └── constants.ts
│   │
│   ├── /templates                     ← Template pre-costruiti
│   │   ├── /starter                   ← Template base minimalista
│   │   │   ├── seed.ts                ← Seed data per il template
│   │   │   ├── preview.png
│   │   │   └── config.json
│   │   ├── /agency                    ← Template agenzia creativa (Awwwards style)
│   │   │   ├── seed.ts
│   │   │   ├── preview.png
│   │   │   └── config.json
│   │   ├── /ecommerce                 ← Template negozio online
│   │   │   ├── seed.ts
│   │   │   ├── preview.png
│   │   │   └── config.json
│   │   ├── /portfolio                 ← Template portfolio creativo
│   │   │   ├── seed.ts
│   │   │   ├── preview.png
│   │   │   └── config.json
│   │   ├── /blog                      ← Template blog/magazine
│   │   │   ├── seed.ts
│   │   │   ├── preview.png
│   │   │   └── config.json
│   │   ├── /saas                      ← Template SaaS landing
│   │   │   ├── seed.ts
│   │   │   ├── preview.png
│   │   │   └── config.json
│   │   └── /restaurant                ← Template ristorante/food
│   │       ├── seed.ts
│   │       ├── preview.png
│   │       └── config.json
│   │
│   └── /schemas                       ← Zod schemas (validazione runtime)
│       ├── customer.ts
│       ├── product.ts
│       ├── order.ts
│       ├── blog-post.ts
│       └── index.ts
│
├── /public
│   ├── /fonts                         ← Font locali per performance
│   └── /images
│
├── payload.config.ts                  ← Entry point Payload
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json                      ← strict: true
├── .env.example
├── package.json
└── README.md
```

---

## 3. CONTRATTI ARCHITETTURALI

### ARCHITECTURE.md — Moduli Core e Dipendenze

```
MODULI CORE:

1. AUTH MODULE
   - Responsabilità: Gestione utenti, ruoli, autenticazione
   - Collection: Users
   - Exports: login(), logout(), me()
   - Dipendenze: Nessuna (modulo base)

2. PAGES MODULE (Page Builder)
   - Responsabilità: Creazione pagine con blocchi, live preview
   - Collection: Pages
   - Exports: getPage(), getPages()
   - Dipendenze: Auth (created_by), Media (immagini), Blocks (tutti)

3. BLOCKS MODULE
   - Responsabilità: Definizione e rendering di tutti i blocchi
   - Sottogruppi: Base, Premium, Ecommerce, Blog
   - Exports: BlockRenderer, blockConfigs
   - Dipendenze: Media, Animations, Products (blocchi ecommerce)

4. ANIMATIONS MODULE
   - Responsabilità: GSAP setup, preset, hooks, Framer Motion config
   - Exports: useGSAP(), presets, AnimationWrapper
   - Dipendenze: Nessuna (modulo utility)

5. ECOMMERCE MODULE
   - Responsabilità: Prodotti, carrello, checkout, ordini
   - Collections: Products, Orders
   - Exports: CartProvider, checkout(), getProducts()
   - Dipendenze: Auth (user), Payments (Stripe/PayPal), Media

6. PAYMENTS MODULE
   - Responsabilità: Integrazione Stripe + PayPal
   - Exports: createPaymentIntent(), createPayPalOrder(), webhookHandlers
   - Dipendenze: Orders (aggiornamento stato)

7. BLOG MODULE
   - Responsabilità: Articoli, categorie, tag, autori
   - Collections: BlogPosts, Categories, Tags
   - Exports: getPosts(), getPost(), getCategories()
   - Dipendenze: Auth (autori), Media, SEO

8. SEO MODULE
   - Responsabilità: Meta tags, sitemap, robots, JSON-LD, Open Graph
   - Exports: generateMetadata(), JsonLd, Sitemap
   - Dipendenze: Pages, BlogPosts, Products (per generare meta)

9. TEMPLATES MODULE
   - Responsabilità: Template pre-costruiti, seed data, selezione template
   - Exports: seedTemplate(), getTemplates()
   - Dipendenze: Pages, Blocks (per popolare contenuto)

10. NAVIGATION MODULE
    - Responsabilità: Menu header/footer, breadcrumbs
    - Collections: Navigation
    - Globals: Header, Footer
    - Dipendenze: Pages (link interni)

FLUSSO DATI:
Auth → tutti i moduli (user context)
Media → Blocks, Pages, Products, BlogPosts (assets)
Blocks → Pages (composizione pagine)
Animations → Blocks Premium (configurazione effetti)
Products → Ecommerce Blocks, Orders (catalogo)
Payments → Orders (stato pagamento)
SEO → Pages, BlogPosts, Products (meta generation)
Templates → Pages + Blocks (seed iniziale)
```

### DATA_MODEL.md — Schema Database

```
COLLECTIONS:

users
├── id: UUID PK
├── email: string UNIQUE
├── password: hash
├── name: string
├── role: enum('admin', 'editor', 'user')
├── avatar: FK → media
├── created_at: timestamp
└── updated_at: timestamp

pages
├── id: UUID PK
├── title: string
├── slug: string UNIQUE
├── status: enum('draft', 'published')
├── layout: json (array di blocks)
├── template: string (template di partenza)
├── meta_title: string
├── meta_description: string
├── og_image: FK → media
├── created_by: FK → users
├── created_at: timestamp
├── updated_at: timestamp
└── published_at: timestamp

products
├── id: UUID PK
├── title: string
├── slug: string UNIQUE
├── description: richtext
├── price: decimal
├── compare_at_price: decimal (prezzo barrato)
├── currency: string DEFAULT 'EUR'
├── sku: string UNIQUE
├── stock_quantity: integer
├── status: enum('draft', 'published', 'archived')
├── product_type: enum('physical', 'digital')
├── images: array FK → media
├── categories: array FK → categories
├── tags: array FK → tags
├── stripe_product_id: string
├── stripe_price_id: string
├── meta_title: string
├── meta_description: string
├── created_by: FK → users
├── created_at: timestamp
└── updated_at: timestamp

orders
├── id: UUID PK
├── order_number: string UNIQUE (auto-generated)
├── customer_email: string
├── customer_name: string
├── items: json (array di {product_id, title, price, quantity})
├── subtotal: decimal
├── tax: decimal
├── shipping: decimal
├── total: decimal
├── currency: string
├── status: enum('pending', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded')
├── payment_method: enum('stripe', 'paypal')
├── payment_intent_id: string
├── shipping_address: json
├── billing_address: json
├── user: FK → users (nullable, guest checkout)
├── created_at: timestamp
└── updated_at: timestamp

blog_posts
├── id: UUID PK
├── title: string
├── slug: string UNIQUE
├── excerpt: string
├── content: richtext (con blocchi inline)
├── featured_image: FK → media
├── status: enum('draft', 'published')
├── author: FK → users
├── categories: array FK → categories
├── tags: array FK → tags
├── read_time: integer (auto-calcolato)
├── meta_title: string
├── meta_description: string
├── og_image: FK → media
├── created_at: timestamp
├── updated_at: timestamp
└── published_at: timestamp

categories
├── id: UUID PK
├── name: string
├── slug: string UNIQUE
├── description: string
├── parent: FK → categories (self-referencing)
└── type: enum('product', 'blog', 'both')

tags
├── id: UUID PK
├── name: string
└── slug: string UNIQUE

media
├── id: UUID PK
├── filename: string
├── alt: string
├── mime_type: string
├── file_size: integer
├── width: integer
├── height: integer
├── url: string
├── sizes: json (thumbnails auto-generati)
├── created_by: FK → users
└── created_at: timestamp

navigation
├── id: UUID PK
├── name: string (es. 'main', 'footer')
├── items: json (array ricorsivo di {label, url, page_id?, children[]})
└── updated_at: timestamp

GLOBALS:
- site_settings: {site_name, tagline, logo, favicon, social_links, analytics_id}
- header: {navigation: FK, cta_button, transparent_on_hero}
- footer: {navigation: FK, copyright, columns[]}
- seo_defaults: {title_suffix, default_og_image, robots_config}
```

### MODULE_DEPENDENCIES.md — Grafo Dipendenze

```
Ordine di implementazione (Vertical Slice):

FASE 1 — Fondamenta (nessuna dipendenza):
  1. Auth Module (Users collection + auth config)
  2. Media Module (Upload, resize, ottimizzazione)
  3. Animations Module (GSAP setup, presets, hooks)

FASE 2 — Content Core (dipende da Fase 1):
  4. SEO Module (fields riusabili, metadata helpers)
  5. Navigation Module (Header, Footer globals)
  6. Blocks Base (tutti i 24 componenti base)
  7. UI Components (Button, Input, Modal, ecc.)

FASE 3 — Page Builder (dipende da Fase 2):
  8. Blocks Premium (15 componenti animati)
  9. Pages Module (Page collection + Live Preview + BlockRenderer)
  10. Templates Module (seed data per ogni template)

FASE 4 — E-commerce (dipende da Fase 2-3):
  11. Products Module (collection + pagine prodotto)
  12. Payments Module (Stripe + PayPal integration)
  13. Orders Module (checkout flow + webhooks)
  14. Ecommerce Blocks (ProductGrid, Cart, ecc.)

FASE 5 — Blog (dipende da Fase 2-3):
  15. Blog Module (posts, categories, tags)
  16. Blog Blocks (LatestPosts, AuthorBio, ecc.)

FASE 6 — Polish:
  17. Template seeding e selezione
  18. Sitemap + robots.txt generation
  19. Performance optimization (lazy loading, code splitting)
  20. Accessibility audit (a11y)
```

---

## 4. TIPI CONDIVISI — SINGLE SOURCE OF TRUTH

### /src/types/shared/common.ts

```typescript
export type ID = string; // UUID
export type Timestamp = string; // ISO 8601
export type Currency = 'EUR' | 'USD' | 'GBP';
export type Status = 'draft' | 'published';
export type UserRole = 'admin' | 'editor' | 'user';
export type ProductType = 'physical' | 'digital';
export type PaymentMethod = 'stripe' | 'paypal';

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
}

export interface SEOFields {
  meta_title?: string;
  meta_description?: string;
  og_image?: MediaRef;
  no_index?: boolean;
}

export interface MediaRef {
  id: ID;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface PaginatedResponse<T> {
  docs: T[];
  totalDocs: number;
  totalPages: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}
```

### /src/types/shared/animations.ts

```typescript
export type EasingType =
  | 'power1.out' | 'power2.out' | 'power3.out' | 'power4.out'
  | 'power1.inOut' | 'power2.inOut' | 'power3.inOut'
  | 'back.out' | 'elastic.out' | 'bounce.out'
  | 'expo.out' | 'expo.inOut'
  | 'circ.out' | 'circ.inOut';

export type AnimationDirection = 'up' | 'down' | 'left' | 'right' | 'none';
export type AnimationTrigger = 'scroll' | 'load' | 'hover' | 'click';

export interface AnimationConfig {
  enabled: boolean;
  trigger: AnimationTrigger;
  direction: AnimationDirection;
  duration: number;       // in seconds (0.3 - 2.0)
  delay: number;          // in seconds
  easing: EasingType;
  stagger?: number;       // per child elements
  scrub?: boolean;        // scroll-linked
  pin?: boolean;          // pin section during animation
  start?: string;         // ScrollTrigger start ("top 80%")
  end?: string;           // ScrollTrigger end ("bottom 20%")
  markers?: boolean;      // debug markers (dev only)
}

export const DEFAULT_ANIMATION: AnimationConfig = {
  enabled: true,
  trigger: 'scroll',
  direction: 'up',
  duration: 0.8,
  delay: 0,
  easing: 'power3.out',
  stagger: 0.1,
  scrub: false,
  pin: false,
  start: 'top 85%',
  end: 'bottom 15%',
  markers: false,
};
```

---

## 5. SPECIFICHE COMPONENTI BASE (24 Blocchi — equivalenti WordPress)

Ogni blocco DEVE avere:
- **Payload block definition** in `/src/payload/blocks/base/`
- **React component** in `/src/components/blocks/base/`
- **Campo `animationConfig`** opzionale per aggiungere animazioni
- **Campo `spacing`** (padding top/bottom configurabile)
- **Campo `responsiveSettings`** (visibilità per device)
- **Ottimizzazione SEO** (headings semantici, alt text, structured data dove applicabile)

### Lista Blocchi Base

| # | Blocco | Descrizione | Campi Principali |
|---|--------|-------------|-----------------|
| 1 | **Hero** | Hero section con titolo, sottotitolo, CTA, background image/video | title, subtitle, cta[], bgType, bgImage, bgVideo, overlay, alignment, height |
| 2 | **Content** | Rich text con media laterale opzionale | richText, media, mediaPosition, width |
| 3 | **Image** | Immagine singola responsive | image, caption, aspectRatio, fullWidth |
| 4 | **Gallery** | Griglia/slider immagini | images[], layout(grid/masonry/slider), columns, gap, lightbox |
| 5 | **Video** | Video embed o self-hosted | source(youtube/vimeo/file), url, poster, autoplay, loop |
| 6 | **CTA** | Call-to-action section | title, description, buttons[], bgColor, style(minimal/bold/card) |
| 7 | **Testimonial** | Recensioni/citazioni | quotes[]{text, author, role, avatar, rating}, layout(carousel/grid) |
| 8 | **FAQ** | Domande frequenti accordion | items[]{question, answer}, schema(JSONLd FAQPage) |
| 9 | **Pricing** | Tabella prezzi | plans[]{name, price, period, features[], cta, highlighted} |
| 10 | **Team** | Griglia team members | members[]{name, role, image, bio, social[]}, columns |
| 11 | **Contact Form** | Form contatto configurabile | fields[]{type, label, required}, submitTo, successMessage |
| 12 | **Map** | Google Maps o Mapbox embed | lat, lng, zoom, style, markers[] |
| 13 | **Stats** | Statistiche con numeri | stats[]{value, label, prefix, suffix}, layout, animated |
| 14 | **Logo Cloud** | Loghi partner/clienti | logos[]{image, url, name}, grayscale, columns, autoSlide |
| 15 | **Accordion** | Contenuto espandibile | items[]{title, content}, allowMultiple |
| 16 | **Tabs** | Contenuto a schede | tabs[]{label, content, icon} |
| 17 | **Timeline** | Timeline verticale/orizzontale | events[]{date, title, description, image}, orientation |
| 18 | **Banner** | Banner notifica/promo | text, link, dismissible, style(info/warning/promo) |
| 19 | **Divider** | Separatore decorativo | style(line/dots/wave/custom), color, width |
| 20 | **Spacer** | Spazio vuoto configurabile | height(desktop, tablet, mobile) |
| 21 | **Embed** | Embed esterno (iframe) | url, aspectRatio, allowFullscreen |
| 22 | **Code** | Blocco codice syntax-highlighted | code, language, showLineNumbers, title |
| 23 | **Table** | Tabella dati | headers[], rows[][], striped, sortable |
| 24 | **Icon List** | Lista con icone | items[]{icon, title, description}, iconSet, layout |
| 25 | **Social Links** | Link social media | links[]{platform, url}, style(icons/buttons), size |
| 26 | **Newsletter** | Form iscrizione newsletter | title, description, provider(mailchimp/custom), fields[] |

---

## 6. SPECIFICHE COMPONENTI PREMIUM (15 Blocchi — livello Awwwards)

Ogni blocco premium DEVE:
- Usare GSAP con ScrollTrigger E/O Framer Motion
- Avere fallback graceful per `prefers-reduced-motion`
- Essere lazy-loaded (dynamic import)
- Avere configurazione animazione esposta in Payload admin
- Mantenere Lighthouse Performance ≥ 90

### Lista Blocchi Premium

| # | Blocco | Effetto | Librerie |
|---|--------|---------|----------|
| 1 | **Animated Hero** | Titolo con SplitText reveal + parallax immagine + floating elements | GSAP, SplitText, ScrollTrigger |
| 2 | **Parallax Section** | Multi-layer parallax con profondità configurabile | GSAP, ScrollTrigger |
| 3 | **Horizontal Scroll** | Sezione che scrolla orizzontalmente durante scroll verticale | GSAP, ScrollTrigger, pin |
| 4 | **Kinetic Typography** | Testo che si anima: scale, rotation, morphing al scroll | GSAP, SplitText, ScrollTrigger |
| 5 | **Image Reveal** | Immagini che si svelano con clip-path/mask animato | GSAP, clip-path |
| 6 | **Staggered Grid** | Griglia con elementi che appaiono sfalsati con effetti diversi | GSAP, stagger, ScrollTrigger |
| 7 | **Marquee** | Testo/immagini in loop infinito con velocità configurabile | GSAP, horizontal loop |
| 8 | **Morphing SVG** | Forme SVG che si trasformano allo scroll | GSAP, MorphSVG |
| 9 | **Counter** | Numeri che contano da 0 al target con easing | GSAP, ScrollTrigger |
| 10 | **Tilt Card** | Carte con effetto tilt 3D al mouse hover | Framer Motion, useMotionValue |
| 11 | **Split Screen** | Due metà che si separano/uniscono allo scroll | GSAP, ScrollTrigger, clip-path |
| 12 | **Video Showcase** | Video con play/pause allo scroll + overlay animato | GSAP, ScrollTrigger, IntersectionObserver |
| 13 | **Before/After** | Slider confronto prima/dopo con drag | Framer Motion, drag |
| 14 | **Interactive Slider** | Slider con transizioni cinematiche tra slide | GSAP, Draggable, momentum |
| 15 | **Scroll Progress** | Barra/indicatore di progresso scroll con milestone | GSAP, ScrollTrigger, useMotionValueEvent |

---

## 7. SISTEMA TEMPLATE

### Struttura di un Template

Ogni template è un file `config.json` + `seed.ts`:

```typescript
// config.json
{
  "id": "agency",
  "name": "Creative Agency",
  "description": "Template per agenzie creative con animazioni premium",
  "preview": "/templates/agency/preview.png",
  "category": "business",
  "features": ["premium-animations", "portfolio", "contact-form"],
  "blocks_used": ["AnimatedHero", "ParallaxSection", "StaggeredGrid", "Marquee", "ContactForm"],
  "color_scheme": {
    "primary": "#0A0A0A",
    "secondary": "#F5F5F0",
    "accent": "#FF4500",
    "text": "#1A1A1A",
    "background": "#FAFAFA"
  },
  "fonts": {
    "heading": "Clash Display",
    "body": "Satoshi"
  }
}
```

### Template da Creare (7 template)

1. **Starter** — Minimalista, blocchi base, perfetto per iniziare
2. **Agency** — Agenzia creativa, animazioni premium, portfolio grid
3. **E-commerce** — Negozio completo, product showcase, checkout
4. **Portfolio** — Portfolio creativo, image reveals, horizontal scroll
5. **Blog** — Magazine/blog, tipografia, reading experience
6. **SaaS** — Landing page SaaS, pricing, features, testimonials
7. **Restaurant** — Food/ristorante, menu, prenotazioni, gallery

---

## 8. INTEGRAZIONE PAGAMENTI

### Stripe

```
Flusso:
1. Prodotto creato in Payload → hook sincronizza con Stripe (crea product + price)
2. Utente aggiunge al carrello → stato locale (context/zustand)
3. Checkout → API route crea PaymentIntent con items
4. Frontend mostra Stripe Elements (CardElement)
5. Pagamento confermato → webhook aggiorna Order status
6. Conferma email (opzionale: Resend/SendGrid)
```

### PayPal

```
Flusso:
1. Checkout → utente sceglie PayPal
2. API route crea PayPal Order via SDK server
3. Frontend mostra PayPal Buttons (Smart Payment Buttons)
4. Utente approva su PayPal → capture payment
5. Webhook conferma → aggiorna Order status
```

### Astrazione Layer Pagamenti

```typescript
// /src/lib/payments/payment-service.ts
interface PaymentService {
  createPayment(order: Order): Promise<PaymentResult>;
  capturePayment(paymentId: string): Promise<CaptureResult>;
  refundPayment(paymentId: string, amount?: number): Promise<RefundResult>;
  handleWebhook(payload: unknown, signature: string): Promise<WebhookResult>;
}
```

---

## 9. SEO — REQUISITI

Ogni pagina e componente DEVE implementare:

1. **Meta tags dinamici** — `generateMetadata()` di Next.js per ogni route
2. **Open Graph** — og:title, og:description, og:image, og:type per ogni pagina
3. **Twitter Card** — twitter:card, twitter:title, twitter:description
4. **JSON-LD** — Schema.org strutturato:
   - `WebSite` — homepage
   - `Organization` — info azienda
   - `BreadcrumbList` — breadcrumbs
   - `Article` / `BlogPosting` — articoli blog
   - `Product` — pagine prodotto con price, availability
   - `FAQPage` — blocco FAQ
   - `LocalBusiness` — se applicabile
5. **Sitemap XML** — auto-generata da pagine, prodotti, blog posts
6. **robots.txt** — configurabile da admin
7. **Canonical URL** — su ogni pagina
8. **Heading hierarchy** — H1 unico per pagina, H2-H6 gerarchici
9. **Alt text** — obbligatorio su tutte le immagini in Payload
10. **Core Web Vitals** — LCP < 2.5s, FID < 100ms, CLS < 0.1
11. **Image optimization** — Next/Image con formato WebP/AVIF, lazy loading, sizes responsive

---

## 10. SETUP INIZIALE — COMANDI

```bash
# 1. Crea progetto Payload + Next.js
npx create-payload-app@latest micms --template website

# 2. Installa dipendenze
cd micms

# Animazioni
npm install gsap @gsap/react lenis framer-motion

# Pagamenti
npm install stripe @stripe/stripe-js @stripe/react-stripe-js @paypal/react-paypal-js

# UI & Utility
npm install tailwindcss @tailwindcss/typography clsx tailwind-merge
npm install lucide-react                     # Icone
npm install zod                             # Validazione
npm install zustand                         # State management (carrello)
npm install sharp                           # Image optimization
npm install resend                          # Email transazionali (opzionale)

# Dev
npm install -D @types/node typescript eslint prettier
```

---

## 11. IMPLEMENTAZIONE — ORDINE VERTICAL SLICE

### SESSIONE 1: Fondamenta (stima: 2-3 ore)
```
PROMPT:
"Segui /docs/ARCHITECTURE.md e /docs/DATA_MODEL.md.

Implementa Auth Module + Media Module + configurazione base Payload:
1. Crea /src/types/shared/ con tutti i tipi definiti nel contratto
2. Configura Payload con collection Users (con ruoli admin/editor/user)
3. Configura collection Media con upload, resize automatico, alt obbligatorio
4. Setup Tailwind + font loading (Clash Display + Satoshi da Google Fonts)
5. Crea layout base /(frontend) con providers
6. Verifica: TypeScript compila, admin panel funziona, upload media funziona

Usa Zod per validazione runtime dei tipi condivisi.
Rispetta CONVENTIONS.md per naming.
Conferma analisi prima di procedere."
```

### SESSIONE 2: Animations Module (stima: 1-2 ore)
```
PROMPT:
"Leggi /src/types/shared/animations.ts e /docs/ARCHITECTURE.md.

Implementa Animations Module:
1. /src/lib/animations/gsap-config.ts — Registra GSAP + ScrollTrigger + SplitText
2. /src/lib/animations/presets.ts — Preset riusabili (fadeInUp, slideInLeft, scaleIn, ecc.)
3. /src/lib/animations/hooks.ts — Hook personalizzati: useGSAP, useScrollTrigger, useParallax
4. /src/components/animations/ — Wrapper components (FadeIn, SlideIn, TextReveal, ecc.)
5. /src/components/animations/SmoothScroll.tsx — Provider Lenis
6. /src/components/animations/CustomCursor.tsx — Cursor personalizzato
7. /src/components/animations/GrainOverlay.tsx — Effetto grain cinematico

Ogni animazione deve:
- Rispettare prefers-reduced-motion
- Essere configurabile con AnimationConfig type
- Cleanup corretto con GSAP context
- Non impattare Core Web Vitals

Conferma analisi prima di procedere."
```

### SESSIONE 3: Blocchi Base (stima: 3-4 ore)
```
PROMPT:
"Leggi /docs/COMPONENT_CATALOG.md, /docs/ARCHITECTURE.md, /src/types/shared/.

Implementa i 26 blocchi base — per OGNUNO crea:
1. Payload block definition in /src/payload/blocks/base/[BlockName]Block.ts
2. React component in /src/components/blocks/base/[BlockName].tsx
3. Ogni blocco ha campo animationConfig (opzionale) usando il field da /src/payload/fields/animation-config.ts
4. Ogni blocco ha campo spacing (padding top/bottom configurabile)
5. Headings semantici (H2-H6, mai H1 nei blocchi)
6. Responsive di default con Tailwind

Crea anche:
- /src/payload/fields/animation-config.ts — field riusabile
- /src/payload/fields/spacing.ts — field riusabile
- /src/payload/fields/seo.ts — field riusabile (meta title, description, og_image)
- /src/components/blocks/BlockRenderer.tsx — switch centrale blockType → Component

Sviluppa in ordine:
Hero → Content → Image → CTA → Gallery → Testimonial → FAQ → Pricing → Stats → Team
→ ContactForm → Accordion → Tabs → LogoCloud → Timeline → Banner → Video → Map
→ Divider → Spacer → Embed → Code → Table → IconList → SocialLinks → Newsletter

Conferma analisi prima di procedere."
```

### SESSIONE 4: Blocchi Premium (stima: 3-4 ore)
```
PROMPT:
"Leggi /docs/COMPONENT_CATALOG.md sezione Premium, /src/lib/animations/.

Implementa i 15 blocchi premium animati — per OGNUNO crea:
1. Payload block definition in /src/payload/blocks/premium/
2. React component in /src/components/blocks/premium/ con lazy loading (next/dynamic)
3. Animazioni GSAP e/o Framer Motion come da specifica
4. Campo animationConfig con preset specifico per quel blocco
5. Fallback per prefers-reduced-motion (versione statica senza animazioni)

Riferimenti qualità: siti Awwwards winners (Lusion, Opal Tadpole, Don't Board Me).
Pattern chiave: parallax multi-layer, text split reveal, scroll-pinned sections, 
staggered entrances, clip-path reveals, infinite marquee.

Sviluppa in ordine:
AnimatedHero → ParallaxSection → StaggeredGrid → Marquee → Counter
→ ImageReveal → KineticTypography → HorizontalScroll → TiltCard → SplitScreen
→ VideoShowcase → BeforeAfter → InteractiveSlider → MorphingSVG → ScrollProgress

Conferma analisi prima di procedere."
```

### SESSIONE 5: Page Builder + Pages (stima: 2-3 ore)
```
PROMPT:
"Leggi /docs/ARCHITECTURE.md, /docs/DATA_MODEL.md.

Implementa Pages Module + Live Preview:
1. Collection Pages con layout (array di tutti i blocchi registrati)
2. Integra BlockRenderer in pagina dinamica /[slug]/page.tsx
3. Configura Payload Live Preview per editing visuale
4. Implementa on-demand revalidation (revalidatePath) con hook afterChange
5. generateMetadata() dinamica basata su campi SEO della pagina
6. Breadcrumbs automatici
7. 404 page custom

IMPORTANTE: Registra TUTTI i blocchi (base + premium + ecommerce + blog) 
nel campo layout della collection Pages.

Conferma analisi prima di procedere."
```

### SESSIONE 6: E-commerce (stima: 3-4 ore)
```
PROMPT:
"Leggi /docs/ARCHITECTURE.md, /docs/DATA_MODEL.md, /src/types/shared/product.ts, order.ts.

Implementa E-commerce Module completo:
1. Collection Products con tutti i campi da DATA_MODEL
2. Collection Orders con tutti i campi
3. Hook sync-stripe: alla creazione/modifica prodotto, sincronizza con Stripe
4. Cart con Zustand (persistenza localStorage)
5. Stripe integration:
   - /src/lib/payments/stripe.ts (server: createPaymentIntent, webhook handler)
   - /src/components/ecommerce/StripeCheckout.tsx (client: Elements + CardElement)
   - /src/app/(frontend)/api/stripe/webhook/route.ts
6. PayPal integration:
   - /src/lib/payments/paypal.ts (server: createOrder, captureOrder)
   - /src/components/ecommerce/PayPalCheckout.tsx (client: PayPalButtons)
   - /src/app/(frontend)/api/paypal/webhook/route.ts
7. Payment abstraction layer in payment-service.ts
8. Pagine: /shop, /shop/[slug], /shop/cart, /shop/checkout
9. Blocchi ecommerce (ProductGrid, FeaturedProduct, ProductCarousel, CartSummary)
10. JSON-LD Product schema su pagine prodotto
11. Email conferma ordine (opzionale: Resend)

Conferma analisi prima di procedere."
```

### SESSIONE 7: Blog (stima: 2-3 ore)
```
PROMPT:
"Leggi /docs/ARCHITECTURE.md, /docs/DATA_MODEL.md, /src/types/shared/blog.ts.

Implementa Blog Module completo:
1. Collection BlogPosts con rich text, categorie, tag, autore
2. Collection Categories (self-referencing per sotto-categorie)
3. Collection Tags
4. Pagine: /blog, /blog/[slug], /blog/category/[slug]
5. Componenti: PostCard, PostContent, AuthorCard, ShareButtons, RelatedPosts
6. Blocchi blog: LatestPostsBlock, PostGridBlock, CategoryFilterBlock, AuthorBioBlock
7. Read time auto-calcolato (hook beforeChange)
8. JSON-LD BlogPosting/Article schema
9. RSS feed opzionale (/api/rss/route.ts)
10. Paginazione con infinite scroll o pagination classica

Conferma analisi prima di procedere."
```

### SESSIONE 8: Navigation + Template System (stima: 2 ore)
```
PROMPT:
"Leggi /docs/ARCHITECTURE.md.

Implementa:
1. Navigation collection con struttura ricorsiva (items con children)
2. Header global con navigation, logo, CTA, transparent mode
3. Footer global con columns, navigation, copyright, social
4. MobileMenu con animazione slide (Framer Motion)
5. Page transitions (AnimatePresence + Framer Motion)

Template System:
6. Crea 7 template con seed data (vedi sezione 7 del prompt)
7. Comando CLI o script per applicare template:
   `npx micms seed --template=agency`
8. Ogni template genera: pagine, navigation, site settings, contenuto demo

Conferma analisi prima di procedere."
```

### SESSIONE 9: SEO + Performance + Sitemap (stima: 1-2 ore)
```
PROMPT:
"Implementa SEO Module finale:
1. Sitemap XML dinamica (/sitemap.xml) che include pages, products, blog posts
2. robots.txt configurabile da admin
3. generateMetadata() helper globale con fallback da SiteSettings
4. JSON-LD generators per tutti i tipi (WebSite, Organization, Product, Article, FAQ, Breadcrumb)
5. Open Graph image generation (opzionale: @vercel/og)
6. Canonical URLs automatiche
7. Hreflang se multi-lingua

Performance:
8. Verifica lazy loading blocchi premium (next/dynamic)
9. Image optimization con next/image + sharp
10. Font loading ottimizzato (next/font)
11. Bundle analysis e code splitting
12. Lighthouse audit ≥ 90 su tutte le metriche

Conferma analisi prima di procedere."
```

---

## 12. FILE .env.example

```env
# Database
DATABASE_URI=postgresql://localhost:5432/micms
# oppure
# DATABASE_URI=mongodb://localhost:27017/micms

# Payload
PAYLOAD_SECRET=your-secret-key-min-32-chars
NEXT_PUBLIC_SERVER_URL=http://localhost:3000

# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# PayPal
PAYPAL_CLIENT_ID=...
PAYPAL_CLIENT_SECRET=...
PAYPAL_WEBHOOK_ID=...
NEXT_PUBLIC_PAYPAL_CLIENT_ID=...

# Email (opzionale)
RESEND_API_KEY=re_...
EMAIL_FROM=noreply@yourdomain.com

# SEO
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=G-...

# Media Storage (opzionale - default: local)
S3_BUCKET=...
S3_REGION=...
S3_ACCESS_KEY=...
S3_SECRET_KEY=...
```

---

## 13. CHECKLIST QUALITÀ FINALE

Prima di considerare il progetto completato, verifica:

- [ ] `npm run build` — zero errori
- [ ] `npm run type-check` — zero errori TypeScript
- [ ] Payload Admin Panel funzionante con tutti i blocchi
- [ ] Live Preview funzionante
- [ ] Tutti i 26 blocchi base renderizzano correttamente
- [ ] Tutti i 15 blocchi premium con animazioni funzionanti
- [ ] Animazioni rispettano `prefers-reduced-motion`
- [ ] Smooth scrolling Lenis funzionante
- [ ] E-commerce: carrello → checkout → pagamento Stripe OK
- [ ] E-commerce: checkout PayPal OK
- [ ] Webhook Stripe aggiorna ordini
- [ ] Blog: creazione, pubblicazione, paginazione OK
- [ ] SEO: meta tags, Open Graph, JSON-LD su tutte le pagine
- [ ] Sitemap.xml generata correttamente
- [ ] Almeno 1 template seedabile funzionante
- [ ] Lighthouse Performance ≥ 90
- [ ] Lighthouse Accessibility ≥ 90
- [ ] Lighthouse SEO = 100
- [ ] Mobile responsive su tutti i componenti
- [ ] README.md con istruzioni setup chiare

---

## NOTE FINALI PER CLAUDE CODE

- **Mai saltare la fase di analisi.** Anche per task semplici, rispondi alle 5 domande.
- **Vertical slice sempre.** Non creare tutti i Payload blocks e poi tutti i React components. Crea block + component insieme, testa, poi il prossimo.
- **Single Source of Truth.** Se un tipo esiste in `/src/types/shared/`, usalo. Mai duplicare.
- **Zod per validazione.** Ogni schema condiviso ha il suo Zod schema.
- **Import corretto.** `import { X } from '@/types/shared'` — mai ridefinire tipi.
- **SEO è non-negoziabile.** Ogni pagina, ogni componente, ogni route.
- **Performance è non-negoziabile.** Lighthouse ≥ 90.
- **Accessibilità è non-negoziabile.** Lighthouse ≥ 90, ARIA labels, keyboard navigation.
- **GSAP cleanup.** Ogni animazione GSAP deve usare `gsap.context()` e fare cleanup in `useEffect` return.
- **Mobile first.** Tailwind con breakpoint `sm:`, `md:`, `lg:`.