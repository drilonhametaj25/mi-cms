/**
 * Shared Types - Single Source of Truth
 *
 * Always import from '@/types/shared' instead of individual files
 *
 * @example
 * import { User, Product, AnimationConfig } from '@/types/shared';
 */

// Common types
export type {
  ID,
  Timestamp,
  Currency,
  Status,
  UserRole,
  ProductType,
  PaymentMethod,
  OrderStatus,
  CategoryType,
  Address,
  SEOFields,
  MediaRef,
  PaginatedResponse,
  TimestampFields,
  PublishableFields,
  SlugField,
} from './common';

// Animation types
export type {
  EasingType,
  AnimationDirection,
  AnimationTrigger,
  AnimationConfig,
  AnimationPreset,
  AnimationPresetConfig,
} from './animations';
export { DEFAULT_ANIMATION } from './animations';

// User types
export type {
  User,
  CreateUserData,
  UpdateUserData,
  LoginCredentials,
  RegisterData,
  AuthResponse,
} from './user';

// Media types
export type { Media, MediaSize, UploadMediaData } from './media';

// Page types
export type {
  Page,
  BlockBase,
  CreatePageData,
  UpdatePageData,
  PageQueryOptions,
} from './page';

// Product types
export type {
  Product,
  ProductStatus,
  CreateProductData,
  UpdateProductData,
  ProductQueryOptions,
  CartItem,
  Cart,
} from './product';

// Order types
export type {
  Order,
  OrderItem,
  CreateOrderData,
  UpdateOrderData,
  PaymentResult,
  CaptureResult,
  RefundResult,
  WebhookResult,
} from './order';

// Blog types
export type {
  BlogPost,
  Category,
  Tag,
  CreateBlogPostData,
  UpdateBlogPostData,
  BlogPostQueryOptions,
  CreateCategoryData,
  CreateTagData,
} from './blog';

// Navigation types
export type {
  Navigation,
  NavigationItem,
  SiteSettings,
  SocialLink,
  SocialPlatform,
  HeaderGlobal,
  CTAButton,
  FooterGlobal,
  FooterColumn,
  FooterLink,
  SEODefaults,
  RobotsConfig,
} from './navigation';

// SEO types
export type {
  MetaData,
  OpenGraphData,
  TwitterCardData,
  JsonLdType,
  BreadcrumbItem,
  JsonLdWebSite,
  JsonLdOrganization,
  JsonLdBreadcrumbList,
  JsonLdArticle,
  JsonLdProduct,
  JsonLdFAQPage,
  SitemapEntry,
} from './seo';

// Template types
export type {
  TemplateId,
  TemplateCategory,
  TemplateColorScheme,
  TemplateFonts,
  TemplateConfig,
  TemplateFeature,
  TemplateSeedData,
  TemplatePageSeed,
  TemplateNavigationSeed,
  TemplateSiteSettingsSeed,
} from './template';
