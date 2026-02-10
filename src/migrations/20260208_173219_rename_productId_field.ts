import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "orders_items" ALTER COLUMN "product_id" SET DATA TYPE integer;
  ALTER TABLE "orders_items" ALTER COLUMN "product_id" DROP NOT NULL;
  ALTER TABLE "orders_items" ADD COLUMN "snapshot_product_id" varchar NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "orders_items" ALTER COLUMN "product_id" SET DATA TYPE varchar;
  ALTER TABLE "orders_items" ALTER COLUMN "product_id" SET NOT NULL;
  ALTER TABLE "orders_items" DROP COLUMN "snapshot_product_id";`)
}
