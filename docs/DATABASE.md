# Database — Turbo Shop

Neon Postgres, accessed with Drizzle ORM over `@neondatabase/serverless` (HTTP). Users and sessions live in Neon Auth's own `neon_auth` schema (managed, never migrated by us). App tables live in `public`.

Product: [PRD.md](./PRD.md) · Structure: [ARCHITECTURE.md](./ARCHITECTURE.md).

## Decisions

- **Products stay static TypeScript** (`src/data/`). There is no admin or CMS, and the 104 products only change with a deploy. The database stores what users create: their cart and their enquiries. A cart row refers to a product by `product_key` (`<make>-<id>`, or `universal-<id>` for popular parts), which the API checks against the catalogue before writing.
- **Guests keep a browser cart** (`localStorage`). On sign-in the browser cart is merged into the database once, then the database is the source.
- **Enquiries** (contact form) are saved for everyone; `user_id` is set when the sender is signed in.
- Every table has `created_at` and `updated_at`; one trigger function keeps `updated_at` current.

## Tables

```
neon_auth."user" (managed by Neon Auth)
   │ 1
   ├──< cart_items   (user_id → user.id, ON DELETE CASCADE)
   └──< enquiries    (user_id → user.id, ON DELETE SET NULL, optional)
```

### `cart_items`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | `gen_random_uuid()` |
| `user_id` | `uuid` not null | FK `neon_auth.user(id)`, cascade delete |
| `product_key` | `text` not null | e.g. `bmw-1`, `universal-3` |
| `part` | `text` not null | `left` or `right` (check) |
| `quantity` | `integer` not null | default 1, check `> 0` |
| `created_at`, `updated_at` | `timestamptz` not null | default `now()`; `updated_at` by trigger |

Unique `(user_id, product_key, part)`: one row per part per user; the unique index also serves "cart for user" lookups.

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

`set_updated_at()` (plpgsql) sets `NEW.updated_at = now()`; `BEFORE UPDATE` triggers on both tables.

## DTOs (`src/lib/dto/`)

Zod schemas shared by the API and the browser. Only what crosses the wire:

| DTO | Fields | Used by |
| --- | --- | --- |
| `CartItemDto` | `productKey`, `part`, `quantity` | `GET /api/cart` response, merge request |
| `CartItemKeyDto` | `productKey`, `part` | `POST` and `DELETE /api/cart` |
| `CartQuantityDto` | `productKey`, `part`, `quantity` | `PATCH /api/cart` |
| `EnquiryDto` | `fullName`, `email`, `phone`, `productInterest`, `details` | `POST /api/enquiries` |

## API

| Route | Auth | Does |
| --- | --- | --- |
| `GET/POST /api/auth/[...path]` | — | Neon Auth handler (sign up, sign in, session, sign out) |
| `GET /api/cart` | required | The user's cart lines |
| `POST /api/cart` | required | Add a part (quantity 1; no-op if already there) |
| `PATCH /api/cart` | required | Set a line's quantity |
| `DELETE /api/cart` | required | Remove a line |
| `POST /api/cart/merge` | required | Add browser-cart lines after sign-in (keeps the larger quantity) |
| `POST /api/enquiries` | optional | Save a contact enquiry |

Errors return `{ error: string }` with 400 (invalid body or unknown product), 401 (signed out) or 500.

## Commands

```bash
npm run db:generate   # SQL from src/db/schema.ts into drizzle/
npm run db:migrate    # apply drizzle/ to DATABASE_URL
npm run db:studio
```

Migrations live in `drizzle/`. `0001` holds the `updated_at` trigger function and triggers (custom SQL).
