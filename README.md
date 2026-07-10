# ISS Asset Management — Unified Portal (App C)

A single **Next.js (Pages Router) + React 19** application that combines the two ISS Fixed Asset prototypes behind one Portal:

- **Portal** (`/`) — landing page that routes to either app.
- **Mobile Field App** (`/mobile/*`) — fixed-asset verification for field engineers (simulated phone frame). Ported from *App A n*.
- **Desktop Back-Office** (`/web/*`) — asset control & administration for facility managers/admins (sidebar dashboard). Ported from *App B n*.

This is a re-platform of two Vite + React + **Express** prototypes. The Express servers are the reason the originals couldn't deploy to Vercel; here every endpoint is a Next.js **serverless API route** (`pages/api/*`), so the whole thing deploys to Vercel with zero server config.

## Stack

- **Next.js 15** (Pages Router), **React 19 / React-DOM 19**
- **Tailwind CSS via CDN** (Play CDN, configured inline in `pages/_document.jsx`) — no build step for styles
- **Fonts:** Nunito Sans (core UI) + JetBrains Mono (tabular numerics), via Google Fonts
- **Colors:** the originals' navy `#000033` palette, exposed as CSS custom properties in `styles/globals.css`
- **Shapes:** `rounded-[6px]` inputs/buttons, `rounded-[10px]` cards, `rounded-full` status pills
- No database. Seed data lives in-memory under `lib/` (see *Data* below).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Structure

```
pages/
  index.jsx              Portal landing
  _app.jsx / _document.jsx   global CSS + Tailwind CDN + fonts + per-zone layout
  mobile/               Mobile Field App pages (Home, verify, asset/[id], capture, approvals, me)
  web/                  Desktop Back-Office pages (dashboard, assets, requests, approvals, process, reports, admin)
  api/mobile/*          9 serverless routes (App A endpoints)
  api/web/*             11 serverless routes (App B endpoints)
components/portal|mobile|web/   per-zone components (shells, icons, UI primitives)
lib/mobile|web/         seed data (data.js), in-memory stores (store.js), fetch clients (client.js)
lib/format.js           shared helpers (money, GPS/timestamp formatting, pager window, CSV escaping)
styles/globals.css      CSS-variable tokens, phone frame, gradients, keyframes
```

Per-zone shells are applied with the Pages Router `Component.getLayout` pattern: Portal renders bare, Mobile pages wrap in the phone frame, Web pages wrap in the sidebar + topbar layout.

## Data & persistence (prototype behavior)

All data is dummy seed data held in memory (`lib/mobile/data.js`, `lib/web/data.js`), ported verbatim from the originals — the numbers are identical. Writes use module-scoped in-memory state:

- Web: newly submitted requests (`lib/web/store.js` `submitted[]`).
- Mobile: sealed verifications (write-once, returns 409 on re-submit) and approval decisions (`lib/mobile/store.js`).

This matches the originals ("prototype only, not persisted") and resets on server restart. **On Vercel serverless, this state may also reset between invocations / cold starts** — a just-created record is not guaranteed to survive a subsequent request on a different instance. Add a persistent store (e.g. Vercel KV/Postgres) if durable writes are needed.

## Notes

- **Tailwind Play CDN** generates styles in the browser at runtime — expect a brief flash on first paint and a "not for production" console note. This was an explicit project choice (load Tailwind via CDN).
- The Mobile `verify` list intentionally links to asset ids that aren't in the detail dataset, so opening them shows a "not found" screen — this mirrors the original App A behavior and is not a bug.
- Deploy to Vercel: import the repo, no configuration required (Next.js is auto-detected; API routes become serverless functions).
