CREATE TABLE "makes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "makes_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "product_prices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"product_id" uuid NOT NULL,
	"currency" text NOT NULL,
	"side" text NOT NULL,
	"price_cents" integer NOT NULL,
	"original_price_cents" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "product_prices_currency_check" CHECK ("product_prices"."currency" in ('USD', 'CAD')),
	CONSTRAINT "product_prices_side_check" CHECK ("product_prices"."side" in ('left', 'right')),
	CONSTRAINT "product_prices_amount_check" CHECK ("product_prices"."price_cents" >= 0 and ("product_prices"."original_price_cents" is null or "product_prices"."original_price_cents" >= 0))
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"key" text NOT NULL,
	"make_id" uuid,
	"number" integer NOT NULL,
	"model_name" text NOT NULL,
	"subtitle" text,
	"category" text,
	"year_range" text,
	"left_part_number" text,
	"right_part_number" text,
	"image_paths" text[] DEFAULT '{}'::text[] NOT NULL,
	"tag" text,
	"description" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "products_key_unique" UNIQUE("key"),
	CONSTRAINT "products_make_number_key" UNIQUE("make_id","number")
);
--> statement-breakpoint
ALTER TABLE "product_prices" ADD CONSTRAINT "product_prices_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_make_id_makes_id_fk" FOREIGN KEY ("make_id") REFERENCES "public"."makes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "product_prices_product_currency_side_key" ON "product_prices" USING btree ("product_id","currency","side");--> statement-breakpoint
CREATE INDEX "products_make_id_sort_idx" ON "products" USING btree ("make_id","sort_order");--> statement-breakpoint
ALTER TABLE "cart_items" ADD CONSTRAINT "cart_items_product_key_products_key_fk" FOREIGN KEY ("product_key") REFERENCES "public"."products"("key") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
CREATE INDEX "cart_items_product_key_idx" ON "cart_items" USING btree ("product_key");