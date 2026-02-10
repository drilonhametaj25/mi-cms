import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings_organization_same_as" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_robots_txt_disallow_paths" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"path" varchar NOT NULL
  );
  
  ALTER TABLE "site_settings" ADD COLUMN "default_meta_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "default_meta_title_suffix" varchar DEFAULT ' | Site Name';
  ALTER TABLE "site_settings" ADD COLUMN "default_meta_description" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "default_meta_og_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "organization_name" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "organization_logo_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "robots_txt_additional_rules" varchar;
  ALTER TABLE "site_settings_organization_same_as" ADD CONSTRAINT "site_settings_organization_same_as_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_robots_txt_disallow_paths" ADD CONSTRAINT "site_settings_robots_txt_disallow_paths_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_organization_same_as_order_idx" ON "site_settings_organization_same_as" USING btree ("_order");
  CREATE INDEX "site_settings_organization_same_as_parent_id_idx" ON "site_settings_organization_same_as" USING btree ("_parent_id");
  CREATE INDEX "site_settings_robots_txt_disallow_paths_order_idx" ON "site_settings_robots_txt_disallow_paths" USING btree ("_order");
  CREATE INDEX "site_settings_robots_txt_disallow_paths_parent_id_idx" ON "site_settings_robots_txt_disallow_paths" USING btree ("_parent_id");
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_meta_og_image_id_media_id_fk" FOREIGN KEY ("default_meta_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_organization_logo_id_media_id_fk" FOREIGN KEY ("organization_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_settings_default_meta_default_meta_og_image_idx" ON "site_settings" USING btree ("default_meta_og_image_id");
  CREATE INDEX "site_settings_organization_organization_logo_idx" ON "site_settings" USING btree ("organization_logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_organization_same_as" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_robots_txt_disallow_paths" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "site_settings_organization_same_as" CASCADE;
  DROP TABLE "site_settings_robots_txt_disallow_paths" CASCADE;
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_default_meta_og_image_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_organization_logo_id_media_id_fk";
  
  DROP INDEX "site_settings_default_meta_default_meta_og_image_idx";
  DROP INDEX "site_settings_organization_organization_logo_idx";
  ALTER TABLE "site_settings" DROP COLUMN "default_meta_title";
  ALTER TABLE "site_settings" DROP COLUMN "default_meta_title_suffix";
  ALTER TABLE "site_settings" DROP COLUMN "default_meta_description";
  ALTER TABLE "site_settings" DROP COLUMN "default_meta_og_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "organization_name";
  ALTER TABLE "site_settings" DROP COLUMN "organization_logo_id";
  ALTER TABLE "site_settings" DROP COLUMN "robots_txt_additional_rules";`)
}
