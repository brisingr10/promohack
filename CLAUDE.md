# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Next.js dev server
npm run build    # Production build
npm run lint     # ESLint
npx tsx scripts/seed.ts      # Seed DB with 14 sample promotions
npx tsx scripts/migrate.ts   # Run SQL migration against Supabase
```

No test framework is configured.

## Architecture

Next.js 16 App Router (TypeScript, Tailwind v4, shadcn/ui) for Korean users discovering international digital service promotions (free trials, credits, discounts).

### Two surfaces

- **Public frontend** — browse/search/filter promotions, all Korean-language UI
- **Admin backend** (`/admin/*`) — review AI pipeline, manage promotions, trigger scrapes

### Automated deal pipeline

```
Cron (6h) → scrape Reddit/HN/ProductHunt
  → dedup against scraped_items table
  → Stage 1: claude-haiku detects deals (cheap, filters ~80% noise)
  → Stage 2: claude-sonnet extracts full Korean promotion data (confidence >= 0.6 only)
  → Insert as promotions (status: "pending_review")
  → Admin approves/rejects in /admin/pipeline
  → Approved promotions appear on public site
```

### Three Supabase clients — import from the correct path

| Client | File | Key | RLS | Use in |
|--------|------|-----|-----|--------|
| Browser | `lib/supabase/client.ts` | anon | yes | Client Components |
| Server | `lib/supabase/server.ts` | anon + cookies | yes | Server Components, Route Handlers |
| Admin | `lib/supabase/admin.ts` | service_role | **bypassed** | Scraper, cron, seed scripts |

### Mapper pattern (DB ↔ Frontend)

- DB uses `snake_case` (`DBPromotion` in `lib/supabase/mappers.ts`)
- Frontend uses `camelCase` (`Promotion` in `types/promotion.ts`)
- `dbToPromotion()` / `promotionToDb()` convert between them
- **Critical:** `Promotion.id` maps to `DBPromotion.slug` (not the UUID `id`). URL routes use slug.

### Server vs Client Components

- Home sections (`TopPromos`, `ExpiringSection`, `NewlyAdded`) are **async Server Components** calling `lib/data/promotions.ts`
- Search, category, expiring pages are **Client Components** loading data via browser Supabase client, filtering in-memory with `filterPromotions()` from `lib/helpers.ts`
- Admin pages are Client Components with browser Supabase client
- Admin layout is a Server Component that checks auth + `admin_profiles` table

### Promotion status lifecycle

`draft` → `pending_review` (AI) → `approved` / `rejected` (admin) → `expired` (cron)

## Key Conventions

- All user-facing text is Korean. `koreaStatus` field is critical everywhere.
- Path alias: `@/*` → `./src/*`
- `cn()` from `@/lib/utils` for merging Tailwind classes (shadcn pattern)
- Currency: `formatKRW()` uses 만원 notation for >= 100,000 KRW
- Font: Pretendard Variable (Korean-optimized)
- Static seed data in `src/data/`, dynamic queries in `src/lib/data/`

## Duplicated maps to update together

`categoryIcons` and `categoryLabels` exist in both `components/promotion/PromotionCard.tsx` and `app/promotion/[id]/page.tsx`. When adding categories, also update: DB enum, `CategorySlug` union type, `src/data/categories.ts`.

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY      # server-only, bypasses RLS
ANTHROPIC_API_KEY              # for @anthropic-ai/sdk
CRON_SECRET                    # cron route auth
```

## DB Connection

Supabase pooler is at `aws-1-ap-southeast-1.pooler.supabase.com` (not standard `aws-0`). Direct `db.{ref}.supabase.co` does not resolve. Use pooler connection string with `postgres.{ref}` username format on port 6543.
