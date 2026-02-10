# MiCMS Module Dependencies

## Ordine di Implementazione (Vertical Slice)

### FASE 1 - Fondamenta (nessuna dipendenza)

1. **Auth Module**
   - Users collection
   - Auth config
   - Ruoli: admin, editor, user

2. **Media Module**
   - Upload
   - Resize automatico
   - Ottimizzazione immagini
   - Alt obbligatorio

3. **Animations Module**
   - GSAP setup
   - Presets
   - Hooks

---

### FASE 2 - Content Core (dipende da Fase 1)

4. **SEO Module**
   - Fields riusabili
   - Metadata helpers
   - JSON-LD generators

5. **Navigation Module**
   - Header global
   - Footer global
   - Navigation collection

6. **Blocks Base** (24 componenti)
   - Hero, Content, Image, Gallery, Video
   - CTA, Testimonial, FAQ, Pricing, Team
   - ContactForm, Map, Stats, LogoCloud
   - Accordion, Tabs, Timeline, Banner
   - Divider, Spacer, Embed, Code, Table
   - IconList, SocialLinks, Newsletter

7. **UI Components**
   - Button, Input, Select
   - Modal, Toast, Skeleton, Badge

---

### FASE 3 - Page Builder (dipende da Fase 2)

8. **Blocks Premium** (15 componenti animati)
   - AnimatedHero, ParallaxSection
   - HorizontalScroll, KineticTypography
   - ImageReveal, StaggeredGrid, Marquee
   - MorphingSVG, Counter, TiltCard
   - SplitScreen, VideoShowcase
   - BeforeAfter, InteractiveSlider
   - ScrollProgress

9. **Pages Module**
   - Page collection
   - Live Preview
   - BlockRenderer

10. **Templates Module**
    - Seed data per ogni template
    - Template selection

---

### FASE 4 - E-commerce (dipende da Fase 2-3)

11. **Products Module**
    - Products collection
    - Pagine prodotto

12. **Payments Module**
    - Stripe integration
    - PayPal integration

13. **Orders Module**
    - Orders collection
    - Checkout flow
    - Webhooks

14. **Ecommerce Blocks**
    - ProductGrid
    - FeaturedProduct
    - ProductCarousel
    - CartSummary

---

### FASE 5 - Blog (dipende da Fase 2-3)

15. **Blog Module**
    - BlogPosts collection
    - Categories collection
    - Tags collection

16. **Blog Blocks**
    - LatestPosts
    - PostGrid
    - CategoryFilter
    - AuthorBio

---

### FASE 6 - Polish

17. **Template seeding e selezione**
18. **Sitemap + robots.txt generation**
19. **Performance optimization**
    - Lazy loading
    - Code splitting
20. **Accessibility audit** (a11y)

---

## Grafo Dipendenze

```
                    ┌──────────────┐
                    │    AUTH      │
                    │   MODULE     │
                    └──────┬───────┘
                           │
         ┌─────────────────┼─────────────────┐
         │                 │                 │
         ▼                 ▼                 ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│    MEDIA     │  │  ANIMATIONS  │  │     SEO      │
│   MODULE     │  │    MODULE    │  │   MODULE     │
└──────┬───────┘  └──────┬───────┘  └──────┬───────┘
       │                 │                 │
       ├─────────────────┼─────────────────┤
       │                 │                 │
       ▼                 ▼                 ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│    BLOCKS    │  │    PAGES     │  │  NAVIGATION  │
│    MODULE    │  │   MODULE     │  │    MODULE    │
└──────┬───────┘  └──────┬───────┘  └──────────────┘
       │                 │
       ├─────────────────┤
       │                 │
       ▼                 ▼
┌──────────────┐  ┌──────────────┐
│  ECOMMERCE   │  │    BLOG      │
│   MODULE     │  │   MODULE     │
└──────┬───────┘  └──────────────┘
       │
       ▼
┌──────────────┐
│   PAYMENTS   │
│   MODULE     │
└──────────────┘
       │
       ▼
┌──────────────┐
│   TEMPLATES  │
│   MODULE     │
└──────────────┘
```

---

## Flusso Dati tra Moduli

| Da | A | Cosa |
|-----|-----|------|
| Auth | Tutti | User context |
| Media | Blocks, Pages, Products, BlogPosts | Assets |
| Blocks | Pages | Composizione pagine |
| Animations | Blocks Premium | Configurazione effetti |
| Products | Ecommerce Blocks, Orders | Catalogo |
| Payments | Orders | Stato pagamento |
| SEO | Pages, BlogPosts, Products | Meta generation |
| Templates | Pages + Blocks | Seed iniziale |
