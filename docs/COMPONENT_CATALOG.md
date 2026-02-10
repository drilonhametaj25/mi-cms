# MiCMS Component Catalog

## Blocchi Base (26 componenti - equivalenti WordPress)

Ogni blocco DEVE avere:
- Payload block definition in `/src/payload/blocks/base/`
- React component in `/src/components/blocks/base/`
- Campo `animationConfig` opzionale
- Campo `spacing` (padding top/bottom configurabile)
- Campo `responsiveSettings` (visibilita per device)
- Ottimizzazione SEO (headings semantici, alt text, structured data)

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

## Blocchi Premium (15 componenti - livello Awwwards)

Ogni blocco premium DEVE:
- Usare GSAP con ScrollTrigger E/O Framer Motion
- Avere fallback graceful per `prefers-reduced-motion`
- Essere lazy-loaded (next/dynamic)
- Avere configurazione animazione esposta in Payload admin
- Mantenere Lighthouse Performance >= 90

| # | Blocco | Effetto | Librerie |
|---|--------|---------|----------|
| 1 | **Animated Hero** | Titolo con SplitText reveal + parallax immagine + floating elements | GSAP, SplitText, ScrollTrigger |
| 2 | **Parallax Section** | Multi-layer parallax con profondita configurabile | GSAP, ScrollTrigger |
| 3 | **Horizontal Scroll** | Sezione che scrolla orizzontalmente durante scroll verticale | GSAP, ScrollTrigger, pin |
| 4 | **Kinetic Typography** | Testo che si anima: scale, rotation, morphing al scroll | GSAP, SplitText, ScrollTrigger |
| 5 | **Image Reveal** | Immagini che si svelano con clip-path/mask animato | GSAP, clip-path |
| 6 | **Staggered Grid** | Griglia con elementi che appaiono sfalsati con effetti diversi | GSAP, stagger, ScrollTrigger |
| 7 | **Marquee** | Testo/immagini in loop infinito con velocita configurabile | GSAP, horizontal loop |
| 8 | **Morphing SVG** | Forme SVG che si trasformano allo scroll | GSAP, MorphSVG |
| 9 | **Counter** | Numeri che contano da 0 al target con easing | GSAP, ScrollTrigger |
| 10 | **Tilt Card** | Carte con effetto tilt 3D al mouse hover | Framer Motion, useMotionValue |
| 11 | **Split Screen** | Due meta che si separano/uniscono allo scroll | GSAP, ScrollTrigger, clip-path |
| 12 | **Video Showcase** | Video con play/pause allo scroll + overlay animato | GSAP, ScrollTrigger, IntersectionObserver |
| 13 | **Before/After** | Slider confronto prima/dopo con drag | Framer Motion, drag |
| 14 | **Interactive Slider** | Slider con transizioni cinematiche tra slide | GSAP, Draggable, momentum |
| 15 | **Scroll Progress** | Barra/indicatore di progresso scroll con milestone | GSAP, ScrollTrigger, useMotionValueEvent |

---

## Blocchi E-commerce (4 componenti)

| # | Blocco | Descrizione |
|---|--------|-------------|
| 1 | **Product Grid** | Griglia prodotti con filtri e ordinamento |
| 2 | **Featured Product** | Prodotto in evidenza con immagini galleria |
| 3 | **Product Carousel** | Carosello prodotti scorrevole |
| 4 | **Cart Summary** | Riepilogo carrello con totali |

---

## Blocchi Blog (4 componenti)

| # | Blocco | Descrizione |
|---|--------|-------------|
| 1 | **Latest Posts** | Ultimi articoli pubblicati |
| 2 | **Post Grid** | Griglia articoli con paginazione |
| 3 | **Category Filter** | Filtro articoli per categoria |
| 4 | **Author Bio** | Card autore con bio e social |

---

## Pattern di Animazione da Implementare

1. **Scroll-triggered reveals** - Elementi che appaiono con fade/slide/scale
2. **Parallax multi-layer** - Background a velocita diverse
3. **Kinetic typography** - Testo animato con SplitText
4. **Smooth scrolling** - Lenis sincronizzato con ScrollTrigger
5. **Page transitions** - Transizioni cinematiche tra pagine
6. **Cursor follower** - Custom cursor interattivo
7. **Magnetic buttons** - Bottoni che attraggono il cursore
8. **Image reveal** - Immagini con mask/clip-path animati
9. **Horizontal scroll sections** - Sezioni scroll orizzontale
10. **Staggered grid animations** - Griglie sfalsate
11. **Morphing shapes** - SVG che si trasformano
12. **Counter animations** - Numeri che contano
13. **Marquee/Infinite scroll** - Loop infinito
14. **3D card tilt** - Effetto tilt al hover
15. **Noise/grain overlay** - Effetto grana cinematica

---

## Riferimenti Design (Awwwards Winners)

I template e componenti devono raggiungere questo livello qualitativo:

- **Lusion v3** (SOTY 2024) - WebGL, 3D interattivo, scroll storytelling
- **Don't Board Me** (Users' Choice 2024) - Colori vivaci, micro-interazioni, GSAP fluido
- **Opal Tadpole** (SOTY 2024) - Minimalismo premium, tipografia cinematica
- **Igloo** (Developer SOTY 2024) - Immersive 3D + scroll interaction
- **Mana Yerba Mate** (SOTY 2023) - E-commerce creativo, animazioni prodotto
- **KPR** (SOTY 2022) - Layout unconventional, motion design avanzato
