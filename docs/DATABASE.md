# Database — Turbo Shop

Neon Postgres, accessed with Drizzle ORM over `@neondatabase/serverless` (HTTP). Users and sessions live in Neon Auth's own `neon_auth` schema (managed, never migrated by us). App tables live in `public`.

Product: [PRD.md](./PRD.md) · Structure: [ARCHITECTURE.md](./ARCHITECTURE.md).

## Decisions

- **The catalogue lives in the database**: `makes`, `products` and `product_prices`. Pages read it on the server through `src/server/catalog/catalogRepository.ts` and are prerendered with a one-hour revalidate (ISR), so a change in the database shows up within the hour without a deploy.
- **Prices are their own table**, one row per product, currency and side, in integer cents. Two sides × two currencies would otherwise be eight nullable columns on `products`.
- **Products have two ids.** `id` (uuid) is the primary key. `key` (`<make>-<number>`, or `universal-<number>` for parts without a make) is the public id in URLs and carts; `cart_items.product_key` references it, so a cart line can never point at a missing product.
- **Guests keep a browser cart** (`localStorage`). On sign-in the browser cart is merged into the database once, then the database is the source.
- **Enquiries** (contact form) are saved for everyone; `user_id` is set when the sender is signed in.
- Every table has `created_at` and `updated_at`; one trigger function keeps `updated_at` current.

## Tables

```
makes ──< products ──< product_prices
             │ key
             └──< cart_items >── neon_auth."user" ──< enquiries
```

### `makes`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | `gen_random_uuid()` |
| `slug` | `text` not null, unique | `bmw`, `volkswagen`; the page is `/<slug>-products` |
| `name` | `text` not null | Display name |
| `sort_order` | `integer` not null | Default 0; order in the make picker, footer and sitemap |
| `created_at`, `updated_at` | `timestamptz` not null | default `now()`; `updated_at` by trigger |

### `products`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | `gen_random_uuid()` |
| `key` | `text` not null, unique | `bmw-1`, `universal-3`; used by carts |
| `make_id` | `uuid` null | FK `makes(id)`, `ON DELETE RESTRICT`; null = universal part |
| `number` | `integer` not null | Number within the make, the `[id]` in `/<make>-products/[id]` |
| `model_name` | `text` not null | Card and page title |
| `subtitle`, `category`, `year_range`, `description`, `tag` | `text` null | `category` is the model / engine filter |
| `left_part_number`, `right_part_number` | `text` null | OEM numbers |
| `image_paths` | `text[]` not null | Default `{}`; paths under `public/products/` |
| `sort_order` | `integer` not null | Order within the make |
| `created_at`, `updated_at` | `timestamptz` not null | default `now()`; `updated_at` by trigger |

Indexes: `products_make_id_sort_idx (make_id, sort_order)` serves "a make's products in order"; unique `products_make_number_key (make_id, number)`.

### `product_prices`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | `gen_random_uuid()` |
| `product_id` | `uuid` not null | FK `products(id)`, cascade delete |
| `currency` | `text` not null | `USD` or `CAD` (check) |
| `side` | `text` not null | `left` or `right` (check); a product with one price is a single cartridge |
| `price_cents` | `integer` not null | Current price, `>= 0` (check) |
| `original_price_cents` | `integer` null | Struck-through price, `>= 0` (check) |
| `created_at`, `updated_at` | `timestamptz` not null | default `now()`; `updated_at` by trigger |

Unique `(product_id, currency, side)`; the unique index also serves "prices for these products".

### `cart_items`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | `gen_random_uuid()` |
| `user_id` | `uuid` not null | FK `neon_auth.user(id)`, cascade delete |
| `product_key` | `text` not null | FK `products(key)`, cascade on delete and update |
| `part` | `text` not null | `left` or `right` (check) |
| `quantity` | `integer` not null | default 1, check `> 0` |
| `created_at`, `updated_at` | `timestamptz` not null | default `now()`; `updated_at` by trigger |

Unique `(user_id, product_key, part)`: one row per part per user; it also serves "cart for user". `cart_items_product_key_idx (product_key)` keeps the FK cheap when a product is deleted.

### `enquiries`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | `gen_random_uuid()` |
| `user_id` | `uuid` null | FK `neon_auth.user(id)`, set null on delete |
| `full_name`, `email`, `phone` | `text` not null | |
| `product_interest` | `text` not null | one of the form's options |
| `details` | `text` not null | |
| `status` | `text` not null | `new` (default), `replied`, `closed` (check) |
| `created_at`, `updated_at` | `timestamptz` not null | default `now()`; `updated_at` by trigger |

Indexes: `enquiries_user_id_idx (user_id)`, `enquiries_created_at_idx (created_at desc)`.

### Trigger

`set_updated_at()` (plpgsql) sets `NEW.updated_at = now()`. `BEFORE UPDATE` triggers call it on all five tables (`0001` for carts and enquiries, `0003` for the catalogue).

## Seed

`npm run db:seed` runs `src/db/seed/seed.ts`: it upserts the 12 makes, 104 products and their prices from `src/db/seed/catalogue.ts` and `src/db/seed/products/*`. It is idempotent (matches on `slug`, `key` and `(product_id, currency, side)`), so it can run again after editing the seed files. Prices in the seed files are strings like `"$452.00 USD"`; the seed turns them into cents.

## DTOs (`src/lib/dto/`)

Zod schemas shared by the API and the browser. Only what crosses the wire:

| DTO | Fields | Used by |
| --- | --- | --- |
| `CartItemDto` | `productKey`, `part`, `quantity` (1–99) | merge request, `PATCH` |
| `CartItemKeyDto` | `productKey`, `part` | `POST` and `DELETE /api/cart` |
| `CartLineDto` | `CartItemDto` + `product` | `GET /api/cart` response |
| `EnquiryDto` | `fullName`, `email`, `phone`, `productInterest`, `details` | `POST /api/enquiries` |

## API

| Route | Auth | Does |
| --- | --- | --- |
| `GET/POST /api/auth/[...path]` | — | Neon Auth handler (sign up, sign in, session, sign out) |
| `GET /api/cart` | required | The user's cart lines with their products |
| `POST /api/cart` | required | Add a part (quantity 1; no-op if already there); unknown `productKey` → 400 |
| `PATCH /api/cart` | required | Set a line's quantity |
| `DELETE /api/cart` | required | Remove a line |
| `POST /api/cart/merge` | required | Add browser-cart lines after sign-in (keeps the larger quantity; unknown keys skipped) |
| `POST /api/enquiries` | optional | Save a contact enquiry |
| `GET /api/tabsData` | — | Universal part families (static, `src/data/universalParts.ts`) |

Errors return `{ error: string }` with 400 (invalid body or unknown product), 401 (signed out) or 500.

## Commands

```bash
npm run db:generate   # SQL from src/db/schema.ts into drizzle/
npm run db:migrate    # apply drizzle/ to DATABASE_URL
npm run db:seed       # upsert makes, products and prices
npm run db:studio
```

Migrations live in `drizzle/`: `0000` carts and enquiries, `0001` the `updated_at` trigger (custom SQL), `0002` the catalogue tables and the `cart_items.product_key` FK, `0003` the catalogue triggers (custom SQL). After `db:generate`, check the new file for statements touching `neon_auth` and delete them.
