import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_latest_posts_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_latest_posts_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_latest_posts_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_post_grid_source" AS ENUM('manual', 'category', 'latest');
  CREATE TYPE "public"."enum_pages_blocks_post_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_post_grid_variant" AS ENUM('default', 'horizontal', 'compact');
  CREATE TYPE "public"."enum_pages_blocks_post_grid_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_post_grid_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_category_filter_variant" AS ENUM('pills', 'list', 'dropdown');
  CREATE TYPE "public"."enum_pages_blocks_category_filter_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_category_filter_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_latest_posts_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_latest_posts_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_latest_posts_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_post_grid_source" AS ENUM('manual', 'category', 'latest');
  CREATE TYPE "public"."enum__pages_v_blocks_post_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_post_grid_variant" AS ENUM('default', 'horizontal', 'compact');
  CREATE TYPE "public"."enum__pages_v_blocks_post_grid_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_post_grid_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_category_filter_variant" AS ENUM('pills', 'list', 'dropdown');
  CREATE TYPE "public"."enum__pages_v_blocks_category_filter_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_category_filter_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TABLE "pages_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Latest Posts',
  	"description" varchar,
  	"limit" numeric DEFAULT 6,
  	"category_id" integer,
  	"columns" "enum_pages_blocks_latest_posts_columns" DEFAULT '3',
  	"show_excerpt" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_date" boolean DEFAULT true,
  	"show_category" boolean DEFAULT true,
  	"show_read_more" boolean DEFAULT true,
  	"read_more_link" varchar DEFAULT '/blog',
  	"spacing_padding_top" "enum_pages_blocks_latest_posts_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_latest_posts_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_post_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"source" "enum_pages_blocks_post_grid_source" DEFAULT 'manual',
  	"category_id" integer,
  	"limit" numeric DEFAULT 6,
  	"columns" "enum_pages_blocks_post_grid_columns" DEFAULT '3',
  	"variant" "enum_pages_blocks_post_grid_variant" DEFAULT 'default',
  	"show_excerpt" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_date" boolean DEFAULT true,
  	"show_category" boolean DEFAULT true,
  	"spacing_padding_top" "enum_pages_blocks_post_grid_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_post_grid_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_category_filter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Categories',
  	"variant" "enum_pages_blocks_category_filter_variant" DEFAULT 'pills',
  	"show_all" boolean DEFAULT true,
  	"show_counts" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_category_filter_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_category_filter_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Latest Posts',
  	"description" varchar,
  	"limit" numeric DEFAULT 6,
  	"category_id" integer,
  	"columns" "enum__pages_v_blocks_latest_posts_columns" DEFAULT '3',
  	"show_excerpt" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_date" boolean DEFAULT true,
  	"show_category" boolean DEFAULT true,
  	"show_read_more" boolean DEFAULT true,
  	"read_more_link" varchar DEFAULT '/blog',
  	"spacing_padding_top" "enum__pages_v_blocks_latest_posts_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_latest_posts_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_post_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"source" "enum__pages_v_blocks_post_grid_source" DEFAULT 'manual',
  	"category_id" integer,
  	"limit" numeric DEFAULT 6,
  	"columns" "enum__pages_v_blocks_post_grid_columns" DEFAULT '3',
  	"variant" "enum__pages_v_blocks_post_grid_variant" DEFAULT 'default',
  	"show_excerpt" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_date" boolean DEFAULT true,
  	"show_category" boolean DEFAULT true,
  	"spacing_padding_top" "enum__pages_v_blocks_post_grid_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_post_grid_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_category_filter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Categories',
  	"variant" "enum__pages_v_blocks_category_filter_variant" DEFAULT 'pills',
  	"show_all" boolean DEFAULT true,
  	"show_counts" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_category_filter_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_category_filter_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "posts" ADD COLUMN "read_time" numeric;
  ALTER TABLE "posts_rels" ADD COLUMN "tags_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_read_time" numeric;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "tags_id" integer;
  ALTER TABLE "categories" ADD COLUMN "description" varchar;
  ALTER TABLE "categories" ADD COLUMN "image_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tags_id" integer;
  ALTER TABLE "pages_blocks_latest_posts" ADD CONSTRAINT "pages_blocks_latest_posts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_latest_posts" ADD CONSTRAINT "pages_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_post_grid" ADD CONSTRAINT "pages_blocks_post_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_post_grid" ADD CONSTRAINT "pages_blocks_post_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_filter" ADD CONSTRAINT "pages_blocks_category_filter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_latest_posts" ADD CONSTRAINT "_pages_v_blocks_latest_posts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_latest_posts" ADD CONSTRAINT "_pages_v_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_post_grid" ADD CONSTRAINT "_pages_v_blocks_post_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_post_grid" ADD CONSTRAINT "_pages_v_blocks_post_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_filter" ADD CONSTRAINT "_pages_v_blocks_category_filter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_latest_posts_order_idx" ON "pages_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "pages_blocks_latest_posts_parent_id_idx" ON "pages_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_latest_posts_path_idx" ON "pages_blocks_latest_posts" USING btree ("_path");
  CREATE INDEX "pages_blocks_latest_posts_category_idx" ON "pages_blocks_latest_posts" USING btree ("category_id");
  CREATE INDEX "pages_blocks_post_grid_order_idx" ON "pages_blocks_post_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_post_grid_parent_id_idx" ON "pages_blocks_post_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_post_grid_path_idx" ON "pages_blocks_post_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_post_grid_category_idx" ON "pages_blocks_post_grid" USING btree ("category_id");
  CREATE INDEX "pages_blocks_category_filter_order_idx" ON "pages_blocks_category_filter" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_filter_parent_id_idx" ON "pages_blocks_category_filter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_filter_path_idx" ON "pages_blocks_category_filter" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_latest_posts_order_idx" ON "_pages_v_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_latest_posts_parent_id_idx" ON "_pages_v_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_latest_posts_path_idx" ON "_pages_v_blocks_latest_posts" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_latest_posts_category_idx" ON "_pages_v_blocks_latest_posts" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_post_grid_order_idx" ON "_pages_v_blocks_post_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_post_grid_parent_id_idx" ON "_pages_v_blocks_post_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_post_grid_path_idx" ON "_pages_v_blocks_post_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_post_grid_category_idx" ON "_pages_v_blocks_post_grid" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_category_filter_order_idx" ON "_pages_v_blocks_category_filter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_category_filter_parent_id_idx" ON "_pages_v_blocks_category_filter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_category_filter_path_idx" ON "_pages_v_blocks_category_filter" USING btree ("_path");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags" USING btree ("slug");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_rels_tags_id_idx" ON "posts_rels" USING btree ("tags_id");
  CREATE INDEX "_posts_v_rels_tags_id_idx" ON "_posts_v_rels" USING btree ("tags_id");
  CREATE INDEX "categories_image_idx" ON "categories" USING btree ("image_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_latest_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_post_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_category_filter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_latest_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_post_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_category_filter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tags" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_latest_posts" CASCADE;
  DROP TABLE "pages_blocks_post_grid" CASCADE;
  DROP TABLE "pages_blocks_category_filter" CASCADE;
  DROP TABLE "_pages_v_blocks_latest_posts" CASCADE;
  DROP TABLE "_pages_v_blocks_post_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_category_filter" CASCADE;
  DROP TABLE "tags" CASCADE;
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_tags_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_tags_fk";
  
  ALTER TABLE "categories" DROP CONSTRAINT "categories_image_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tags_fk";
  
  DROP INDEX "posts_rels_tags_id_idx";
  DROP INDEX "_posts_v_rels_tags_id_idx";
  DROP INDEX "categories_image_idx";
  DROP INDEX "payload_locked_documents_rels_tags_id_idx";
  ALTER TABLE "posts" DROP COLUMN "read_time";
  ALTER TABLE "posts_rels" DROP COLUMN "tags_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_read_time";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "tags_id";
  ALTER TABLE "categories" DROP COLUMN "description";
  ALTER TABLE "categories" DROP COLUMN "image_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tags_id";
  DROP TYPE "public"."enum_pages_blocks_latest_posts_columns";
  DROP TYPE "public"."enum_pages_blocks_latest_posts_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_latest_posts_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_post_grid_source";
  DROP TYPE "public"."enum_pages_blocks_post_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_post_grid_variant";
  DROP TYPE "public"."enum_pages_blocks_post_grid_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_post_grid_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_category_filter_variant";
  DROP TYPE "public"."enum_pages_blocks_category_filter_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_category_filter_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_latest_posts_columns";
  DROP TYPE "public"."enum__pages_v_blocks_latest_posts_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_latest_posts_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_post_grid_source";
  DROP TYPE "public"."enum__pages_v_blocks_post_grid_columns";
  DROP TYPE "public"."enum__pages_v_blocks_post_grid_variant";
  DROP TYPE "public"."enum__pages_v_blocks_post_grid_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_post_grid_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_category_filter_variant";
  DROP TYPE "public"."enum__pages_v_blocks_category_filter_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_category_filter_spacing_padding_bottom";`)
}
