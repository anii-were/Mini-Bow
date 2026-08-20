<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Mini Bow project guide

Storefront for handmade bows, clips, gift sets, stickers & mystery items — built with Next.js 16 App Router, Tailwind v4, Mongoose 9, TypeScript.

## Commands

- `npm run dev` — dev server
- `npm run build` — production build (verify after changes)
- `npm run lint` — ESLint
- `npm test` — vitest unit tests for pure libs (`tests/`)
- `npx tsc --noEmit` — typecheck
- `npm run seed` — seed products into MongoDB
- `start.cmd` — boot MongoDB (local `.local/mongodb` install) + `next start` together

## Key conventions

- Server components by default; add `"use client"` only for interactive components.
- `export const dynamic = "force-dynamic"` on pages/routes that read Mongo or the filesystem.
- **Next 16 breaking changes**: `params`/`searchParams` are Promises (await them); `cookies()` is async; route handlers receive `{ params: Promise<...> }`.
- No `.env.local` in the repo — the store falls back to the built-in seed catalog (`src/lib/data.ts` → `seedProducts`), so most pages work without MongoDB. Mongo-backed APIs return 503 when the DB is down.
- File-based data (works without DB): payment settings → `data/payment-settings.json`, newsletter subscribers → `data/newsletter-subscribers.json`.
- Client components must not import server-only modules (e.g. anything using `node:fs`). Split pure helpers from fs-backed stores (`payments.ts` vs `payments-store.ts`).
- Admin pages are gated at the API layer via `requireAdmin()` (`src/lib/auth.ts`); admin page shells render regardless.
- Payment gateway ids come from `GATEWAY_ORDER` in `src/lib/payments.ts`; Order model + orders API accept `cod` + gateway ids.
- Verify with `npm run lint` and `npx tsc --noEmit` after code changes, and run `npm run build` for anything touching routes/server code.
