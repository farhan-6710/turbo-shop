# Rules — Turbo Shop

Product: [PRD.md](./PRD.md) · Structure: [ARCHITECTURE.md](./ARCHITECTURE.md) · Look: [DESIGN.md](./DESIGN.md).

## Non-negotiable

- **Brand copy** only from `brandManifest.json`, read through `@/constants/brand`. Never type the shop name, domain, phone, email, social URLs or logo paths into a component. Use `brand.*`, `telHref`, `mailtoHref`.
- **Images** live in the `public/` subfolder of the section that shows them (`brand/`, `hero/`, `about/`, `products/`, `payments/`, `patterns/`). Reference them through `@/constants/images` (`IMAGES`) in components; product data files may hold `/products/...` paths directly.
- **Colours** only from the Tailwind tokens in `tailwind.config.ts` (`primary`, `blackOne`, `whiteOne`, …). No new hex values in components.
- **Backend shape.** Route handlers stay thin: get the user (`getUserId`), parse the body with a Zod DTO (`parseBody`), call one repository function, answer with `ok`/`fail`. Queries live in `src/server/*/…Repository.ts`, one function per query. Server modules import `server-only`. Env comes only from `src/server/env.ts` (validated).
- **States.** Every screen that loads or lists data has a loading state (`Phantom` around its real components with placeholder data), an empty state (`EmptyState`) and an error state (`ErrorState` with a retry, or `error.tsx`). No spinners, "Loading…" text or `alert()`.
- **Catalogue data** comes from the database through `src/server/catalog/catalogRepository.ts` in server components; client components receive products as props and makes through `useMakes()`. Change catalogue tables only with a migration, and the seed in `src/db/seed/` with them.
- **Sensitive actions** (delete, remove, anything not undoable) open `ConfirmationModal` (shadcn `AlertDialog`: Cancel + Delete) first.
- **Every create, update or delete** shows a toast through `useToast({ title, description, type })` with `type` `pending` → `success` / `failure`, naming the product.
- **Migrations** only through Drizzle (`npm run db:generate`, `npm run db:migrate`). Never create or alter `neon_auth.*`; Neon Auth owns it.
- **Interactive UI is shadcn/ui** (`components/ui/`): `Dialog`, `AlertDialog`, `Sheet`, `Select`, `DropdownMenu`, `Popover`, `Command`, `Checkbox`, `ToggleGroup`, `Tooltip`, Sonner toasts. Add missing ones with `npx shadcn@2.3.0 add <name>` (the project is on Tailwind 3; answer the React 19 prompt with `--force`). No hand-rolled modals, dropdowns or popups.
- **Prices** go through `@/lib/pricing` and `@/lib/cartTotals`; don't parse price strings in components.
- **SEO** lives in `brand.seo` and `src/lib/seo.ts`. Pages are client components, so they cannot export `metadata`; give a page its own title by moving its client code into a component and exporting `metadata` from a server `page.tsx`.
- **Never commit** secrets or `.env*` files (`.env.example` is the template).

## Naming

| Thing | Convention |
| --- | --- |
| Components | `PascalCase.tsx` in a feature folder |
| shadcn UI | `kebab-case.tsx` in `components/ui/` |
| Stores | `use*Store.ts` in `src/store/` |
| Seed data | `<make>ProductsData.ts` in `src/db/seed/products/` |
| Constants | `SCREAMING_SNAKE_CASE` for values, `camelCase.ts` files in `src/constants/` |
| Public folders and files | `kebab-case` |
| Imports | `@/` (maps to `src/`) |

## Layers

| Layer | Where |
| --- | --- |
| Routes | `src/app/` |
| UI | `src/components/` |
| State | `src/store/` |
| Content | `brandManifest.json`, `src/data/` (static copy), `src/constants/`; catalogue in Neon |
| Data access | `src/server/*/…Repository.ts` (server), `src/services/` (browser API calls) |
| Helpers | `src/lib/` |

## Code

- TypeScript strict, no `any`, no unused imports. Type component props.
- Named constants for delays and thresholds, not magic numbers.
- Keep UI components small (aim for 120 lines or fewer); split by responsibility when they grow.
- Every page needs light and dark styles (`bg-whiteOne dark:bg-blackOne` pattern).
- Every page works from **310px** wide up: no horizontal scroll and nothing clipped. Grid and flex children that hold long text (emails, part numbers) get `min-w-0`, and long values wrap (`break-all`) instead of overflowing.
- Internal navigation uses `TransitionLink` so the page transition plays.
- No `console.log` in committed code.
- Prefer editing the file that owns the behaviour. No drive-by refactors.

## Working

- Before finishing: `npm run lint`, `npx tsc --noEmit` and `npm run build` pass. Check changed screens in light and dark, phone and desktop. Update [TASKS.md](./TASKS.md) and [MEMORY.md](./MEMORY.md) when work lands.
- Create other markdown only when asked.
