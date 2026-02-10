import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Create ENUM types if they don't exist
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_products_product_type" AS ENUM('physical', 'digital'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_orders_currency" AS ENUM('EUR', 'USD', 'GBP'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_orders_payment_method" AS ENUM('stripe', 'paypal'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_orders_status" AS ENUM('pending', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_featured_product_layout" AS ENUM('imageLeft', 'imageRight', 'imageTop', 'fullWidth'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_featured_product_background_color" AS ENUM('default', 'muted', 'primary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_product_carousel_selection_type" AS ENUM('manual', 'category', 'featured', 'sale', 'latest'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_featured_product_layout" AS ENUM('imageLeft', 'imageRight', 'imageTop', 'fullWidth'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_featured_product_background_color" AS ENUM('default', 'muted', 'primary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_product_carousel_selection_type" AS ENUM('manual', 'category', 'featured', 'sale', 'latest'); EXCEPTION WHEN duplicate_object THEN null; END $$
  `)

  // Add new columns to products table
  await db.execute(sql`
    ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "compare_at_price" numeric;
    ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "product_type" "enum_products_product_type" DEFAULT 'physical';
    ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "stripe_product_id" varchar;
    ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "stripe_price_id" varchar;
    ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "created_by_id" integer;
  `)

  // Create orders table
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "orders" (
      "id" serial PRIMARY KEY NOT NULL,
      "order_number" varchar NOT NULL,
      "customer_email" varchar NOT NULL,
      "customer_name" varchar NOT NULL,
      "user_id" integer,
      "subtotal" numeric NOT NULL,
      "tax" numeric DEFAULT 0,
      "shipping" numeric DEFAULT 0,
      "total" numeric NOT NULL,
      "currency" "enum_orders_currency" DEFAULT 'EUR',
      "shipping_address_first_name" varchar,
      "shipping_address_last_name" varchar,
      "shipping_address_line1" varchar,
      "shipping_address_line2" varchar,
      "shipping_address_city" varchar,
      "shipping_address_state" varchar,
      "shipping_address_postal_code" varchar,
      "shipping_address_country" varchar,
      "shipping_address_phone" varchar,
      "billing_address_first_name" varchar,
      "billing_address_last_name" varchar,
      "billing_address_line1" varchar,
      "billing_address_line2" varchar,
      "billing_address_city" varchar,
      "billing_address_state" varchar,
      "billing_address_postal_code" varchar,
      "billing_address_country" varchar,
      "billing_address_phone" varchar,
      "payment_method" "enum_orders_payment_method",
      "payment_intent_id" varchar,
      "status" "enum_orders_status" DEFAULT 'pending' NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    )
  `)

  // Create orders_items table
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "orders_items" (
      "id" varchar PRIMARY KEY NOT NULL,
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "product_id" integer,
      "product_id_text" varchar NOT NULL,
      "title" varchar NOT NULL,
      "price" numeric NOT NULL,
      "quantity" numeric DEFAULT 1 NOT NULL
    )
  `)

  // Create block tables
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_featured_product" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "product_id" integer,
      "layout" "enum_pages_blocks_featured_product_layout" DEFAULT 'imageLeft',
      "show_description" boolean DEFAULT true,
      "show_price" boolean DEFAULT true,
      "show_add_to_cart" boolean DEFAULT true,
      "custom_heading" varchar,
      "custom_description" varchar,
      "cta_text" varchar DEFAULT 'View Product',
      "background_color" "enum_pages_blocks_featured_product_background_color" DEFAULT 'default',
      "block_name" varchar
    )
  `)

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_product_carousel" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "heading" varchar DEFAULT 'Featured Products',
      "description" varchar,
      "selection_type" "enum_pages_blocks_product_carousel_selection_type" DEFAULT 'manual',
      "category_id" integer,
      "limit" numeric DEFAULT 8,
      "show_price" boolean DEFAULT true,
      "show_add_to_cart" boolean DEFAULT true,
      "auto_scroll" boolean DEFAULT false,
      "scroll_interval" numeric DEFAULT 5000,
      "show_arrows" boolean DEFAULT true,
      "show_dots" boolean DEFAULT false,
      "block_name" varchar
    )
  `)

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_product_carousel_products" (
      "_order" integer NOT NULL,
      "_parent_id" varchar NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "products_id" integer
    )
  `)

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_cart_summary" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "heading" varchar DEFAULT 'Your Cart',
      "empty_cart_message" varchar DEFAULT 'Your cart is empty',
      "empty_cart_cta" varchar DEFAULT 'Start Shopping',
      "shop_link" varchar DEFAULT '/shop',
      "show_images" boolean DEFAULT true,
      "show_quantity_controls" boolean DEFAULT true,
      "show_remove_button" boolean DEFAULT true,
      "show_subtotal" boolean DEFAULT true,
      "show_checkout_button" boolean DEFAULT true,
      "checkout_button_text" varchar DEFAULT 'Proceed to Checkout',
      "compact_mode" boolean DEFAULT false,
      "max_items" numeric DEFAULT 0,
      "block_name" varchar
    )
  `)

  // Create versioned block tables
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_featured_product" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "product_id" integer,
      "layout" "enum__pages_v_blocks_featured_product_layout" DEFAULT 'imageLeft',
      "show_description" boolean DEFAULT true,
      "show_price" boolean DEFAULT true,
      "show_add_to_cart" boolean DEFAULT true,
      "custom_heading" varchar,
      "custom_description" varchar,
      "cta_text" varchar DEFAULT 'View Product',
      "background_color" "enum__pages_v_blocks_featured_product_background_color" DEFAULT 'default',
      "_uuid" varchar,
      "block_name" varchar
    )
  `)

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_product_carousel" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "heading" varchar DEFAULT 'Featured Products',
      "description" varchar,
      "selection_type" "enum__pages_v_blocks_product_carousel_selection_type" DEFAULT 'manual',
      "category_id" integer,
      "limit" numeric DEFAULT 8,
      "show_price" boolean DEFAULT true,
      "show_add_to_cart" boolean DEFAULT true,
      "auto_scroll" boolean DEFAULT false,
      "scroll_interval" numeric DEFAULT 5000,
      "show_arrows" boolean DEFAULT true,
      "show_dots" boolean DEFAULT false,
      "_uuid" varchar,
      "block_name" varchar
    )
  `)

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_product_carousel_products" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "products_id" integer,
      "_uuid" varchar
    )
  `)

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_cart_summary" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "heading" varchar DEFAULT 'Your Cart',
      "empty_cart_message" varchar DEFAULT 'Your cart is empty',
      "empty_cart_cta" varchar DEFAULT 'Start Shopping',
      "shop_link" varchar DEFAULT '/shop',
      "show_images" boolean DEFAULT true,
      "show_quantity_controls" boolean DEFAULT true,
      "show_remove_button" boolean DEFAULT true,
      "show_subtotal" boolean DEFAULT true,
      "show_checkout_button" boolean DEFAULT true,
      "checkout_button_text" varchar DEFAULT 'Proceed to Checkout',
      "compact_mode" boolean DEFAULT false,
      "max_items" numeric DEFAULT 0,
      "_uuid" varchar,
      "block_name" varchar
    )
  `)

  // Create indexes
  await db.execute(sql`
    CREATE UNIQUE INDEX IF NOT EXISTS "orders_order_number_idx" ON "orders" USING btree ("order_number");
    CREATE INDEX IF NOT EXISTS "orders_user_idx" ON "orders" USING btree ("user_id");
    CREATE INDEX IF NOT EXISTS "orders_updated_at_idx" ON "orders" USING btree ("updated_at");
    CREATE INDEX IF NOT EXISTS "orders_created_at_idx" ON "orders" USING btree ("created_at");
    CREATE INDEX IF NOT EXISTS "orders_items_order_idx" ON "orders_items" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "orders_items_parent_id_idx" ON "orders_items" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "orders_items_product_idx" ON "orders_items" USING btree ("product_id");
    CREATE INDEX IF NOT EXISTS "products_created_by_idx" ON "products" USING btree ("created_by_id");
  `)

  // Add foreign key constraints
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "orders" ADD CONSTRAINT "orders_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "products" ADD CONSTRAINT "products_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null; END $$
  `)

  // Add orders to payload_locked_documents_rels
  await db.execute(sql`
    ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "orders_id" integer;
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_orders_id_idx" ON "payload_locked_documents_rels" USING btree ("orders_id");
  `)
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null; END $$
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Drop block tables
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_cart_summary" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_product_carousel_products" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_product_carousel" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_featured_product" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_cart_summary" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_product_carousel_products" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_product_carousel" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_featured_product" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "orders_items" CASCADE`)
  await db.execute(sql`DROP TABLE IF EXISTS "orders" CASCADE`)

  // Remove columns from products
  await db.execute(sql`
    ALTER TABLE "products" DROP COLUMN IF EXISTS "compare_at_price";
    ALTER TABLE "products" DROP COLUMN IF EXISTS "product_type";
    ALTER TABLE "products" DROP COLUMN IF EXISTS "stripe_product_id";
    ALTER TABLE "products" DROP COLUMN IF EXISTS "stripe_price_id";
    ALTER TABLE "products" DROP COLUMN IF EXISTS "created_by_id";
  `)

  // Remove orders from payload_locked_documents_rels
  await db.execute(sql`
    ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "orders_id";
  `)

  // Drop ENUM types
  await db.execute(sql`DROP TYPE IF EXISTS "enum_products_product_type" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum_orders_currency" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum_orders_payment_method" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum_orders_status" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum_pages_blocks_featured_product_layout" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum_pages_blocks_featured_product_background_color" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum_pages_blocks_product_carousel_selection_type" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum__pages_v_blocks_featured_product_layout" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum__pages_v_blocks_featured_product_background_color" CASCADE`)
  await db.execute(sql`DROP TYPE IF EXISTS "enum__pages_v_blocks_product_carousel_selection_type" CASCADE`)
}
