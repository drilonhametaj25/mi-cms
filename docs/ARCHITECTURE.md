# MiCMS Architecture

## Moduli Core

### 1. AUTH MODULE
- **Responsabilita:** Gestione utenti, ruoli, autenticazione
- **Collection:** Users
- **Exports:** `login()`, `logout()`, `me()`
- **Dipendenze:** Nessuna (modulo base)

### 2. PAGES MODULE (Page Builder)
- **Responsabilita:** Creazione pagine con blocchi, live preview
- **Collection:** Pages
- **Exports:** `getPage()`, `getPages()`
- **Dipendenze:** Auth (created_by), Media (immagini), Blocks (tutti)

### 3. BLOCKS MODULE
- **Responsabilita:** Definizione e rendering di tutti i blocchi
- **Sottogruppi:** Base, Premium, Ecommerce, Blog
- **Exports:** `BlockRenderer`, `blockConfigs`
- **Dipendenze:** Media, Animations, Products (blocchi ecommerce)

### 4. ANIMATIONS MODULE
- **Responsabilita:** GSAP setup, preset, hooks, Framer Motion config
- **Exports:** `useGSAP()`, `presets`, `AnimationWrapper`
- **Dipendenze:** Nessuna (modulo utility)

### 5. ECOMMERCE MODULE
- **Responsabilita:** Prodotti, carrello, checkout, ordini
- **Collections:** Products, Orders
- **Exports:** `CartProvider`, `checkout()`, `getProducts()`
- **Dipendenze:** Auth (user), Payments (Stripe/PayPal), Media

### 6. PAYMENTS MODULE
- **Responsabilita:** Integrazione Stripe + PayPal
- **Exports:** `createPaymentIntent()`, `createPayPalOrder()`, `webhookHandlers`
- **Dipendenze:** Orders (aggiornamento stato)

### 7. BLOG MODULE
- **Responsabilita:** Articoli, categorie, tag, autori
- **Collections:** BlogPosts, Categories, Tags
- **Exports:** `getPosts()`, `getPost()`, `getCategories()`
- **Dipendenze:** Auth (autori), Media, SEO

### 8. SEO MODULE
- **Responsabilita:** Meta tags, sitemap, robots, JSON-LD, Open Graph
- **Exports:** `generateMetadata()`, `JsonLd`, `Sitemap`
- **Dipendenze:** Pages, BlogPosts, Products (per generare meta)

### 9. TEMPLATES MODULE
- **Responsabilita:** Template pre-costruiti, seed data, selezione template
- **Exports:** `seedTemplate()`, `getTemplates()`
- **Dipendenze:** Pages, Blocks (per popolare contenuto)

### 10. NAVIGATION MODULE
- **Responsabilita:** Menu header/footer, breadcrumbs
- **Collections:** Navigation
- **Globals:** Header, Footer
- **Dipendenze:** Pages (link interni)

---

## Flusso Dati

```
Auth → tutti i moduli (user context)
Media → Blocks, Pages, Products, BlogPosts (assets)
Blocks → Pages (composizione pagine)
Animations → Blocks Premium (configurazione effetti)
Products → Ecommerce Blocks, Orders (catalogo)
Payments → Orders (stato pagamento)
SEO → Pages, BlogPosts, Products (meta generation)
Templates → Pages + Blocks (seed iniziale)
```

---

## Struttura Directory

```
/src
├── /app                    ← Next.js App Router
│   ├── /(frontend)         ← Route group sito pubblico
│   │   ├── /[slug]         ← Pagine dinamiche
│   │   ├── /blog           ← Blog routes
│   │   ├── /shop           ← E-commerce routes
│   │   └── /api            ← API routes (webhooks, revalidate)
│   └── /(payload)          ← Payload Admin Panel
│
├── /types/shared           ← Single Source of Truth per tipi
├── /payload                ← Configurazione Payload CMS
│   ├── /collections        ← Collections
│   ├── /globals            ← Globals
│   ├── /blocks             ← Blocchi per Page Builder
│   ├── /fields             ← Campi riusabili
│   ├── /hooks              ← Payload hooks
│   ├── /access             ← Access control
│   └── /plugins            ← Plugin custom
│
├── /components             ← Componenti React frontend
│   ├── /blocks             ← Render dei blocchi
│   ├── /layout             ← Header, Footer, Navigation
│   ├── /ecommerce          ← Cart, Checkout, ProductCard
│   ├── /blog               ← PostCard, AuthorCard
│   ├── /ui                 ← Componenti UI base
│   ├── /animations         ← Wrapper animazioni
│   └── /seo                ← MetaTags, JsonLd
│
├── /lib                    ← Utility e servizi
│   ├── /animations         ← GSAP config, presets, hooks
│   ├── /payments           ← Stripe, PayPal, abstraction
│   └── /seo                ← Metadata helpers
│
├── /templates              ← Template pre-costruiti
└── /schemas                ← Zod validation schemas
```
