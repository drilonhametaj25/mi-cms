# MiCMS Data Model

## Collections

### users
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| email | string | UNIQUE |
| password | hash | |
| name | string | |
| role | enum | 'admin', 'editor', 'user' |
| avatar | FK | → media |
| created_at | timestamp | |
| updated_at | timestamp | |

### pages
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| title | string | |
| slug | string | UNIQUE |
| status | enum | 'draft', 'published' |
| layout | json | array di blocks |
| template | string | template di partenza |
| meta_title | string | |
| meta_description | string | |
| og_image | FK | → media |
| created_by | FK | → users |
| created_at | timestamp | |
| updated_at | timestamp | |
| published_at | timestamp | |

### products
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| title | string | |
| slug | string | UNIQUE |
| description | richtext | |
| price | decimal | |
| compare_at_price | decimal | prezzo barrato |
| currency | string | DEFAULT 'EUR' |
| sku | string | UNIQUE |
| stock_quantity | integer | |
| status | enum | 'draft', 'published', 'archived' |
| product_type | enum | 'physical', 'digital' |
| images | array FK | → media |
| categories | array FK | → categories |
| tags | array FK | → tags |
| stripe_product_id | string | |
| stripe_price_id | string | |
| meta_title | string | |
| meta_description | string | |
| created_by | FK | → users |
| created_at | timestamp | |
| updated_at | timestamp | |

### orders
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| order_number | string | UNIQUE, auto-generated |
| customer_email | string | |
| customer_name | string | |
| items | json | array di {product_id, title, price, quantity} |
| subtotal | decimal | |
| tax | decimal | |
| shipping | decimal | |
| total | decimal | |
| currency | string | |
| status | enum | 'pending', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded' |
| payment_method | enum | 'stripe', 'paypal' |
| payment_intent_id | string | |
| shipping_address | json | |
| billing_address | json | |
| user | FK | → users (nullable, guest checkout) |
| created_at | timestamp | |
| updated_at | timestamp | |

### blog_posts
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| title | string | |
| slug | string | UNIQUE |
| excerpt | string | |
| content | richtext | con blocchi inline |
| featured_image | FK | → media |
| status | enum | 'draft', 'published' |
| author | FK | → users |
| categories | array FK | → categories |
| tags | array FK | → tags |
| read_time | integer | auto-calcolato |
| meta_title | string | |
| meta_description | string | |
| og_image | FK | → media |
| created_at | timestamp | |
| updated_at | timestamp | |
| published_at | timestamp | |

### categories
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| name | string | |
| slug | string | UNIQUE |
| description | string | |
| parent | FK | → categories (self-referencing) |
| type | enum | 'product', 'blog', 'both' |

### tags
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| name | string | |
| slug | string | UNIQUE |

### media
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| filename | string | |
| alt | string | |
| mime_type | string | |
| file_size | integer | |
| width | integer | |
| height | integer | |
| url | string | |
| sizes | json | thumbnails auto-generati |
| created_by | FK | → users |
| created_at | timestamp | |

### navigation
| Campo | Tipo | Note |
|-------|------|------|
| id | UUID | PK |
| name | string | es. 'main', 'footer' |
| items | json | array ricorsivo di {label, url, page_id?, children[]} |
| updated_at | timestamp | |

---

## Globals

### site_settings
```json
{
  "site_name": "string",
  "tagline": "string",
  "logo": "FK → media",
  "favicon": "FK → media",
  "social_links": "array",
  "analytics_id": "string"
}
```

### header
```json
{
  "navigation": "FK → navigation",
  "cta_button": "object",
  "transparent_on_hero": "boolean"
}
```

### footer
```json
{
  "navigation": "FK → navigation",
  "copyright": "string",
  "columns": "array"
}
```

### seo_defaults
```json
{
  "title_suffix": "string",
  "default_og_image": "FK → media",
  "robots_config": "object"
}
```

---

## Relazioni

```
users (1) ←→ (N) pages (created_by)
users (1) ←→ (N) products (created_by)
users (1) ←→ (N) blog_posts (author)
users (1) ←→ (N) orders (user - nullable)
users (1) ←→ (N) media (created_by)

media (1) ←→ (N) pages (og_image)
media (1) ←→ (N) products (images[])
media (1) ←→ (N) blog_posts (featured_image, og_image)
media (1) ←→ (N) users (avatar)

categories (1) ←→ (N) categories (parent - self-ref)
categories (N) ←→ (N) products
categories (N) ←→ (N) blog_posts

tags (N) ←→ (N) products
tags (N) ←→ (N) blog_posts
```
