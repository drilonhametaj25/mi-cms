# MiCMS API Contracts

## Module Exports

### Auth Module
```typescript
// /src/lib/auth/
export function login(email: string, password: string): Promise<User>;
export function logout(): Promise<void>;
export function me(): Promise<User | null>;
export function register(data: RegisterData): Promise<User>;
export function resetPassword(email: string): Promise<void>;
```

### Pages Module
```typescript
// /src/lib/pages/
export function getPage(slug: string): Promise<Page | null>;
export function getPages(options?: QueryOptions): Promise<PaginatedResponse<Page>>;
export function getPagesByTemplate(template: string): Promise<Page[]>;
```

### Products Module
```typescript
// /src/lib/products/
export function getProduct(slug: string): Promise<Product | null>;
export function getProducts(options?: ProductQueryOptions): Promise<PaginatedResponse<Product>>;
export function getProductsByCategory(categorySlug: string): Promise<Product[]>;
export function getFeaturedProducts(limit?: number): Promise<Product[]>;
```

### Orders Module
```typescript
// /src/lib/orders/
export function createOrder(data: CreateOrderData): Promise<Order>;
export function getOrder(id: string): Promise<Order | null>;
export function getOrderByNumber(orderNumber: string): Promise<Order | null>;
export function getUserOrders(userId: string): Promise<Order[]>;
export function updateOrderStatus(id: string, status: OrderStatus): Promise<Order>;
```

### Blog Module
```typescript
// /src/lib/blog/
export function getPost(slug: string): Promise<BlogPost | null>;
export function getPosts(options?: PostQueryOptions): Promise<PaginatedResponse<BlogPost>>;
export function getPostsByCategory(categorySlug: string): Promise<BlogPost[]>;
export function getPostsByTag(tagSlug: string): Promise<BlogPost[]>;
export function getPostsByAuthor(authorId: string): Promise<BlogPost[]>;
export function getCategories(): Promise<Category[]>;
export function getTags(): Promise<Tag[]>;
export function getRelatedPosts(postId: string, limit?: number): Promise<BlogPost[]>;
```

### SEO Module
```typescript
// /src/lib/seo/
export function generateMetadata(page: Page | BlogPost | Product): Metadata;
export function generateSitemap(): Promise<SitemapEntry[]>;
export function generateJsonLd(type: JsonLdType, data: unknown): JsonLdSchema;
export function generateBreadcrumbs(path: string): BreadcrumbItem[];
```

### Navigation Module
```typescript
// /src/lib/navigation/
export function getNavigation(name: string): Promise<Navigation | null>;
export function getHeader(): Promise<HeaderGlobal>;
export function getFooter(): Promise<FooterGlobal>;
```

### Templates Module
```typescript
// /src/lib/templates/
export function getTemplates(): Promise<TemplateConfig[]>;
export function getTemplate(id: string): Promise<TemplateConfig | null>;
export function seedTemplate(templateId: string): Promise<void>;
```

---

## Payment Service Interface

```typescript
// /src/lib/payments/payment-service.ts

interface PaymentResult {
  success: boolean;
  paymentId: string;
  clientSecret?: string; // Stripe
  orderId?: string;      // PayPal
  error?: string;
}

interface CaptureResult {
  success: boolean;
  transactionId: string;
  error?: string;
}

interface RefundResult {
  success: boolean;
  refundId: string;
  amount: number;
  error?: string;
}

interface WebhookResult {
  success: boolean;
  eventType: string;
  orderId?: string;
  error?: string;
}

interface PaymentService {
  createPayment(order: Order): Promise<PaymentResult>;
  capturePayment(paymentId: string): Promise<CaptureResult>;
  refundPayment(paymentId: string, amount?: number): Promise<RefundResult>;
  handleWebhook(payload: unknown, signature: string): Promise<WebhookResult>;
}
```

---

## Stripe Integration Flow

```
1. Prodotto creato in Payload
   └→ Hook afterChange sincronizza con Stripe (crea product + price)

2. Utente aggiunge al carrello
   └→ Stato locale (Zustand con localStorage persistence)

3. Checkout iniziato
   └→ POST /api/stripe/create-payment-intent
   └→ Server crea PaymentIntent con items
   └→ Ritorna clientSecret

4. Frontend mostra Stripe Elements
   └→ CardElement per inserimento carta
   └→ confirmCardPayment con clientSecret

5. Pagamento confermato
   └→ Webhook POST /api/stripe/webhook
   └→ Evento payment_intent.succeeded
   └→ Aggiorna Order status a 'paid'

6. Conferma email (opzionale)
   └→ Resend/SendGrid invia email
```

### Stripe API Routes

```typescript
// POST /api/stripe/create-payment-intent
interface CreatePaymentIntentRequest {
  items: CartItem[];
  customerEmail: string;
  shippingAddress?: Address;
}

interface CreatePaymentIntentResponse {
  clientSecret: string;
  orderId: string;
}

// POST /api/stripe/webhook
// Handles: payment_intent.succeeded, payment_intent.payment_failed
```

---

## PayPal Integration Flow

```
1. Checkout - utente sceglie PayPal
   └→ POST /api/paypal/create-order
   └→ Server crea PayPal Order via SDK
   └→ Ritorna orderID

2. Frontend mostra PayPal Buttons
   └→ Smart Payment Buttons
   └→ Utente approva su PayPal popup

3. Pagamento approvato
   └→ POST /api/paypal/capture-order
   └→ Server cattura il pagamento
   └→ Aggiorna Order status a 'paid'

4. Webhook conferma (backup)
   └→ POST /api/paypal/webhook
   └→ Evento PAYMENT.CAPTURE.COMPLETED
```

### PayPal API Routes

```typescript
// POST /api/paypal/create-order
interface CreatePayPalOrderRequest {
  items: CartItem[];
  customerEmail: string;
  shippingAddress?: Address;
}

interface CreatePayPalOrderResponse {
  orderID: string;
  approvalUrl: string;
}

// POST /api/paypal/capture-order
interface CapturePayPalOrderRequest {
  orderID: string;
}

interface CapturePayPalOrderResponse {
  success: boolean;
  transactionId: string;
  orderId: string;
}

// POST /api/paypal/webhook
// Handles: PAYMENT.CAPTURE.COMPLETED, PAYMENT.CAPTURE.DENIED
```

---

## Revalidation API

```typescript
// POST /api/revalidate
interface RevalidateRequest {
  secret: string;
  paths: string[];
}

interface RevalidateResponse {
  revalidated: boolean;
  paths: string[];
}
```

---

## Query Options

```typescript
interface QueryOptions {
  page?: number;
  limit?: number;
  sort?: string;
  where?: Record<string, unknown>;
}

interface ProductQueryOptions extends QueryOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

interface PostQueryOptions extends QueryOptions {
  category?: string;
  tag?: string;
  author?: string;
  status?: 'draft' | 'published';
}
```
