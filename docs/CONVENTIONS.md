# MiCMS Conventions

## Naming Conventions

| Contesto | Formato | Esempio |
|----------|---------|---------|
| Variabili/funzioni | camelCase | `createInvoice()` |
| Tipi/Interfacce | PascalCase | `CustomerType` |
| File componenti | PascalCase | `HeroSection.tsx` |
| File utility | kebab-case | `animation-utils.ts` |
| Database/campi | snake_case | `customer_id` |
| CSS classes | kebab-case + BEM | `hero-section__title` |
| Payload collections | PascalCase slug kebab | `slug: 'blog-posts'` |

---

## Import Rules

### Corretto
```typescript
// Usa sempre tipi condivisi
import { Customer, Product } from '@/types/shared';
import { AnimationConfig } from '@/types/shared/animations';
```

### Sbagliato
```typescript
// Mai ridefinire tipi che esistono in shared
interface Customer { ... }  // NO!
```

---

## Workflow Obbligatorio per Ogni Task

```
STEP 1: ANALISI
  └→ Identifica moduli impattati
  └→ Verifica tipi condivisi
  └→ Controlla dipendenze

STEP 2: DESIGN
  └→ Proponi tipi, schema DB, API
  └→ ATTENDI APPROVAZIONE

STEP 3: IMPLEMENTA
  └→ Codice seguendo design approvato
  └→ Usa tipi da shared/

STEP 4: VERIFICA
  └→ TypeScript compila
  └→ Test passano
  └→ Moduli dipendenti OK

STEP 5: DOCUMENTA
  └→ Aggiorna /docs se necessario
```

---

## 5 Domande Prima di Ogni Task

Prima di scrivere QUALSIASI codice, rispondi a:

1. Quali file LEGGERAI per contestualizzare?
2. Quali file MODIFICHERAI o CREERAI?
3. Quali tipi/interfacce USERAI da shared?
4. Quali moduli potrebbero ROMPERSI?
5. Come VERIFICHERAI che tutto funziona?

---

## File Structure Conventions

### Payload Blocks
```
/src/payload/blocks/
├── /base/
│   ├── HeroBlock.ts          ← Payload block definition
│   └── index.ts              ← Re-export tutti i blocchi
├── /premium/
│   ├── AnimatedHeroBlock.ts
│   └── index.ts
├── /ecommerce/
│   └── ...
└── /blog/
    └── ...
```

### React Components
```
/src/components/blocks/
├── /base/
│   ├── Hero.tsx              ← React component
│   └── index.tsx             ← BlockRenderer map
├── /premium/
│   ├── AnimatedHero.tsx
│   └── index.tsx
└── BlockRenderer.tsx         ← Switch centrale
```

---

## Ogni Blocco DEVE Avere

1. **Payload block definition** in `/src/payload/blocks/`
2. **React component** in `/src/components/blocks/`
3. **Campo `animationConfig`** opzionale
4. **Campo `spacing`** (padding top/bottom)
5. **Campo `responsiveSettings`** (visibilita per device)
6. **Ottimizzazione SEO** (headings semantici, alt text)

---

## Blocchi Premium - Requisiti Extra

1. Usare GSAP con ScrollTrigger E/O Framer Motion
2. Fallback per `prefers-reduced-motion`
3. Lazy-loaded (next/dynamic)
4. Configurazione animazione in Payload admin
5. Lighthouse Performance >= 90

---

## GSAP Cleanup Pattern

```typescript
useEffect(() => {
  const ctx = gsap.context(() => {
    // animazioni qui
  }, containerRef);

  return () => ctx.revert(); // cleanup
}, []);
```

---

## Tailwind Responsive Pattern

Mobile-first con breakpoint:

```typescript
// Corretto
className="text-sm md:text-base lg:text-lg"

// Sbagliato
className="text-lg md:text-base sm:text-sm"
```

---

## Non-Negoziabili

- **SEO**: Ogni pagina, ogni componente, ogni route
- **Performance**: Lighthouse >= 90
- **Accessibilita**: Lighthouse >= 90, ARIA labels, keyboard navigation
- **TypeScript**: strict: true, zero errori
- **Single Source of Truth**: Tipi sempre da `/types/shared/`
