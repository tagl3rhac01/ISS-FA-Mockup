# App C — Unified ISS Asset Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Combine App A n (Mobile Field App) and App B n (Desktop Back-Office) into a single Next.js (Pages Router) + React 19 app with a Portal landing page, replicating both exactly while migrating off Express to serverless `pages/api/*` routes.

**Architecture:** One Next.js app, three zones — Portal `/`, Mobile `/mobile/*`, Web `/web/*`. Each original Express endpoint becomes a `pages/api/{mobile,web}/*` serverless function reading/writing in-memory module state. UI is re-expressed in Tailwind (Play CDN) utilities referencing navy CSS-variable tokens, with Nunito Sans + JetBrains Mono and new radii (6px inputs/buttons, 10px cards, full pills). Per-zone shells via `Component.getLayout`.

**Tech Stack:** Next.js 15, React 19 / React-DOM 19, Tailwind Play CDN, Nunito Sans + JetBrains Mono (Google Fonts). No Express, Vite, react-router, axios, or DB.

**Reference sources (read these for exact content to port):**
- App A: `c:\Users\irt\OneDrive - ICON Resources\Desktop\AI Automation\ISS\Fixed Asset\App A n`
- App B: `c:\Users\irt\OneDrive - ICON Resources\Desktop\AI Automation\ISS\Fixed Asset\App B n`
- App C (target, cwd): `c:\Users\irt\OneDrive - ICON Resources\Desktop\AI Automation\ISS\Fixed Asset\App C`
- Spec: `docs/superpowers/specs/2026-07-10-app-c-unified-portal-design.md`

**Porting convention (applies to every ported component/page):** Read the named original file. Reproduce structure, content text, and behavior **exactly**. Translate its plain-CSS classes into Tailwind utilities using: colors → `[var(--token)]` arbitrary values (tokens from Task 3); fonts → `font-sans` (Nunito Sans) / `font-mono` (JetBrains Mono); radii → `rounded-[6px]` (inputs/buttons/non-status chips), `rounded-[10px]` (cards/panels), `rounded-full` (status pills/tags). Swap `useNavigate`→`useRouter().push`, `navigate(-1)`→`router.back()`, `useParams`→`router.query`, `NavLink`→`next/link` with `router.pathname` active check. Anything genuinely non-utility (phone bezel/notch, keyframes, gradients, hidden scrollbars, safe-area) uses the helper classes defined in `globals.css` (Task 3).

**Commit policy:** Per user instruction, do NOT commit per task. All work is committed once at the very end (Task 40). Each task ends with a verification step instead of a commit.

**Verification model:** No test framework exists in the originals and this is a visual replication, so the automated gate is `npm run build` (must compile) plus targeted manual click-throughs on `npm run dev` (http://localhost:3000). Each task names exactly what to check.

---

## Phase 0 — Scaffold & foundation

### Task 1: Initialize Next.js app skeleton

**Files:**
- Create: `package.json`
- Create: `next.config.js`
- Create: `jsconfig.json`
- Create: `.gitignore`

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "iss-asset-portal",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "15.1.6",
    "react": "19.0.0",
    "react-dom": "19.0.0"
  }
}
```

- [ ] **Step 2: Create `next.config.js`**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};
module.exports = nextConfig;
```

- [ ] **Step 3: Create `jsconfig.json`**

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  }
}
```

- [ ] **Step 4: Create `.gitignore`**

```
node_modules
.next
out
.DS_Store
*.log
.vercel
```

- [ ] **Step 5: Install and verify**

Run: `npm install`
Expected: installs next/react/react-dom with no error. `node_modules/.bin/next` exists.

---

### Task 2: Copy static logo assets into `/public`

**Files:**
- Create: `public/ISS_LOGO.png` (from App A `client/public/ISS_LOGO.png`)
- Create: `public/iss-mark.png` (from App A `client/public/iss-mark.png`)
- Create: `public/iss-logo.png` (from App B `client/public/assets/iss-logo.png`)
- Create: `public/iss-logo-reversed.png` (from App B `client/public/assets/iss-logo-reversed.png`)

- [ ] **Step 1: Copy the four PNGs** (PowerShell)

```powershell
$A = "c:\Users\irt\OneDrive - ICON Resources\Desktop\AI Automation\ISS\Fixed Asset\App A n\client\public"
$B = "c:\Users\irt\OneDrive - ICON Resources\Desktop\AI Automation\ISS\Fixed Asset\App B n\client\public\assets"
$C = "c:\Users\irt\OneDrive - ICON Resources\Desktop\AI Automation\ISS\Fixed Asset\App C\public"
New-Item -ItemType Directory -Force $C | Out-Null
Copy-Item "$A\ISS_LOGO.png" "$C\ISS_LOGO.png"
Copy-Item "$A\iss-mark.png" "$C\iss-mark.png"
Copy-Item "$B\iss-logo.png" "$C\iss-logo.png"
Copy-Item "$B\iss-logo-reversed.png" "$C\iss-logo-reversed.png"
```

- [ ] **Step 2: Verify** — all four files exist in `public/` with non-zero size (`Get-ChildItem public`).

---

### Task 3: Global tokens stylesheet (`styles/globals.css`)

**Files:**
- Create: `styles/globals.css`

This holds the navy CSS-variable palette (union of both apps), keyframes, and the non-utility helper classes. Colors are the exact tokens from the spec §4.1.

- [ ] **Step 1: Write `styles/globals.css`**

```css
:root {
  /* shared brand */
  --navy: #000033;
  /* App B tokens */
  --navy-hover: #0a0a4d; --navy-muted: #4a4a7a;
  --navy-100: rgba(0,0,51,.08); --navy-200: rgba(0,0,51,.16);
  --page-bg: #f5f5f5; --surface: #ffffff; --surface-sunken: #fafafa;
  --border: #e5e5ea; --border-strong: #d4d4dc;
  --text: #16161d; --text-muted: #6b6b7b; --text-faint: #9a9aa8;
  --text-on-navy: #ffffff; --text-on-navy-muted: rgba(255,255,255,.62);
  --info-soft: #d9e9ff; --danger-soft: #fdecea; --success-soft: #e8f5e9; --warn-soft: #fef3e2;
  --info-fg: #1c4b8a; --danger-fg: #b3261e; --success-fg: #1b5e20; --warn-fg: #8a5a00;
  --info: #3b82f6; --danger: #e5342a; --success: #22b357; --warn: #f0a01e;
  /* App A tokens */
  --navy-800: #0a0a44; --navy-700: #14145a; --navy-600: #23236e;
  --navy-tint: #e9eaf2; --navy-tint-strong: #d5d7e6;
  --bg: #eef0f3; --surface-alt: #f8f9fa;
  --ink: #17181c; --muted: #565b64; --faint: #878d96;
  --amber-bg: #fff4e5; --amber-fg: #8a5300;
  --green-bg: #e6f4ea; --green-fg: #1a7f37;
  --blue-bg: #e7f0fe; --blue-fg: #14407f;
  --red-bg: #fdecea; --red-fg: #b3261e;
  /* radii */
  --r-sm: 6px; --r-card: 10px; --r-pill: 999px;
  /* fonts */
  --font-sans: 'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace;
}

* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: var(--font-sans); color: var(--text); background: #dfe3e8; -webkit-font-smoothing: antialiased; }

/* utilities Tailwind CDN can't cleanly express */
.no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
.font-mono, .mono { font-variant-numeric: tabular-nums; }

/* mobile phone frame */
.stage { min-height: 100dvh; display: flex; align-items: center; justify-content: center;
  background: radial-gradient(circle at 50% 30%, #f2f4f7, #dfe3e8); padding: 24px; }
.phone { position: relative; width: 390px; height: 844px; background: var(--bg);
  border: 10px solid #0b0b16; border-radius: 44px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,51,.14);
  outline: 1px solid #2a2a3d; display: flex; flex-direction: column; }
.phone__notch { position: absolute; top: 0; left: 50%; transform: translateX(-50%);
  width: 150px; height: 26px; background: #0b0b16; border-radius: 0 0 16px 16px; z-index: 40; }
@media (max-width: 520px) {
  .stage { padding: 0; }
  .phone { width: 100vw; height: 100dvh; border: 0; border-radius: 0; outline: 0; }
  .phone__notch { display: none; }
}

/* gradients */
.grad-cycle { background: linear-gradient(135deg, var(--navy), var(--navy-700)); }
.grad-hero { background: linear-gradient(135deg, var(--navy-700), var(--navy)); }
.grad-scan { background: linear-gradient(135deg, #2b3242, #131829, var(--navy)); }
.grad-photo { background: linear-gradient(135deg, #8e9aa8, #5f6b7a, #454f5c); }

/* keyframes */
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.spin { animation: spin 0.8s linear infinite; }
.rise { animation: rise 0.25s ease; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

- [ ] **Step 2: Verify** — file saved; no build yet (imported in Task 4).

---

### Task 4: `_app.jsx` and `_document.jsx` (Tailwind CDN + fonts + per-zone layout)

**Files:**
- Create: `pages/_app.jsx`
- Create: `pages/_document.jsx`

- [ ] **Step 1: Write `pages/_app.jsx`** — imports global CSS, applies `getLayout`

```jsx
import '@/styles/globals.css';

export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => page);
  return getLayout(<Component {...pageProps} />);
}
```

- [ ] **Step 2: Write `pages/_document.jsx`** — Tailwind Play CDN + inline config, Google Fonts, favicon, theme-color

```jsx
import { Html, Head, Main, NextScript } from 'next/document';

const tailwindConfig = `
  tailwind.config = {
    theme: { extend: {
      fontFamily: {
        sans: ['Nunito Sans','-apple-system','Segoe UI','Roboto','sans-serif'],
        mono: ['JetBrains Mono','ui-monospace','Consolas','monospace'],
      },
      colors: {
        navy: 'var(--navy)', info: 'var(--info)', success: 'var(--success)',
        warn: 'var(--warn)', danger: 'var(--danger)',
      },
    }},
  };
`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#000033" />
        <link rel="icon" href="/ISS_LOGO.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap"
          rel="stylesheet"
        />
        <script src="https://cdn.tailwindcss.com" />
        <script dangerouslySetInnerHTML={{ __html: tailwindConfig }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
```

- [ ] **Step 3: Add a temporary smoke page** — create `pages/index.jsx` with `export default function Home(){return <div className="p-10 font-sans text-[var(--navy)] text-2xl font-extrabold">App C boot OK</div>;}` (replaced in Task 13).

- [ ] **Step 4: Run dev and verify** — Run: `npm run dev`; open http://localhost:3000. Expected: "App C boot OK" renders in Nunito Sans, navy color, Tailwind spacing applied (padding). Confirms CDN + fonts + globals wired. Stop dev after checking.

---

## Phase 1 — Shared libraries & data

### Task 5: Shared format helpers (`lib/format.js`)

**Files:**
- Create: `lib/format.js`

Port the helper logic used by both apps. Read App A `client/src/pages/CaptureEvidence.jsx` for `formatFix`/`formatStamp` behavior and App A `server/index.js` for `isValidFix`; read App B `client/src/components/ui.jsx` for `pageWindow` and App B `client/src/pages/ProcessRequest.jsx` for CSV escaping.

- [ ] **Step 1: Write `lib/format.js`**

```js
// Currency-style helper (values already include currency prefix in seed where needed)
export function money(n) {
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// GPS fix formatting, e.g. "1.3021° N, 103.7681° E"
export function formatFix(fix) {
  if (!fix) return '';
  const ns = fix.lat >= 0 ? 'N' : 'S';
  const ew = fix.lon >= 0 ? 'E' : 'W';
  return `${Math.abs(fix.lat).toFixed(4)}° ${ns}, ${Math.abs(fix.lon).toFixed(4)}° ${ew}`;
}

// Timestamp in Asia/Singapore, e.g. "08 Jul 2026, 09:41 SGT"
export function formatStamp(ts) {
  const d = new Date(ts);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Singapore', day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(d).reduce((a, p) => ((a[p.type] = p.value), a), {});
  return `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}:${parts.minute} SGT`;
}

export function isValidFix(gps) {
  return !!gps && Number.isFinite(gps.lat) && Number.isFinite(gps.lon)
    && gps.lat >= -90 && gps.lat <= 90 && gps.lon >= -180 && gps.lon <= 180;
}

// Windowed pager: returns array of page numbers / '…' with active centered, window size default 3
export function pageWindow(page, pageCount, size = 3) {
  if (pageCount <= 1) return [1];
  const pages = [];
  let start = Math.max(1, page - Math.floor(size / 2));
  let end = Math.min(pageCount, start + size - 1);
  start = Math.max(1, end - size + 1);
  if (start > 1) pages.push(1, start > 2 ? '…' : null);
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < pageCount) pages.push(end < pageCount - 1 ? '…' : null, pageCount);
  return pages.filter((p) => p !== null);
}

// RFC-4180 CSV field escaping
export function csvEscape(value) {
  const s = String(value ?? '');
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
```

- [ ] **Step 2: Cross-check against originals** — open App B `ui.jsx` Pager to confirm the windowing matches (active centered, ellipses, first/last shown). Adjust `pageWindow` if the original differs. Open App B ProcessRequest CSV builder to confirm escaping + row column order `[Request No., Type/Reason, Fixed Asset No., FA Prefix, Company Group]` (used later in Task 33).

- [ ] **Step 3: Verify** — `node -e "const{pageWindow}=require('./lib/format.js')"` will fail (ESM); instead just confirm it's imported successfully during a later build. No standalone run.

---

### Task 6: Mobile seed data (`lib/mobile/data.js`)

**Files:**
- Create: `lib/mobile/data.js`

- [ ] **Step 1: Port App A `server/data.js` verbatim** — read `App A n/server/data.js` and reproduce every exported constant unchanged: `user`, `cycle`, `counters`, `assets` (both full items `FS-FA-CE-03342`, `FS-FA-IT-08921` with all fields), `verifyList` (4 items, ids `ASSET-4902-X/5120-L/3381-P/8872-Q`), `verifyFilters`, `capture` (`assetId:'AST-8892-X'`, maxPhotos 3, minPhotos 1, gpsLabel, demoFix `{lat:1.3021,lon:103.7681}`, notice), `approvals` (`pendingCount:12`, transfer `FATRF-2605-00001`, disposal `FADIS-9921-0042`), `approvalTabs`. Use ESM `export const …`.

- [ ] **Step 2: Verify** — value equality: the numbers/strings match the original file exactly (spot-check cycle.percent=38, counters.toVerify=31, capture.demoFix, approvals.pendingCount=12).

---

### Task 7: Mobile in-memory store (`lib/mobile/store.js`)

**Files:**
- Create: `lib/mobile/store.js`

- [ ] **Step 1: Write module-scoped Maps**

```js
// Write-once verification records + approval decisions. Module scope = survives within a
// running server process; resets on restart / serverless cold start (matches original prototype).
export const verifications = new Map(); // assetId -> frozen record
export const decisions = new Map();     // approvalId -> 'approve' | 'reject'
```

- [ ] **Step 2: Verify** — file compiles when imported later.

---

### Task 8: Mobile API client + `useApi` (`lib/mobile/client.js`)

**Files:**
- Create: `lib/mobile/client.js`

Port App A `client/src/api.js`, changing only the base path to `/api/mobile`.

- [ ] **Step 1: Write `lib/mobile/client.js`**

```js
import { useEffect, useState } from 'react';

const BASE = '/api/mobile';

async function request(path, options) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  let body = null;
  try { body = await res.json(); } catch { /* ignore */ }
  if (!res.ok) throw new Error((body && body.error) || `Request failed: ${res.status}`);
  return body;
}

export const api = {
  home: () => request('/home'),
  verify: () => request('/verify'),
  asset: (id) => request(`/assets/${encodeURIComponent(id)}`),
  capture: (id) => request(`/capture/${encodeURIComponent(id)}`),
  approvals: () => request('/approvals'),
  submitVerification: (id, payload) => request(`/verify/${encodeURIComponent(id)}`, { method: 'POST', body: JSON.stringify(payload) }),
  decide: (id, decision) => request(`/approvals/${encodeURIComponent(id)}/${decision}`, { method: 'POST' }),
};

export function useApi(fn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    let alive = true;
    setState({ data: null, error: null, loading: true });
    Promise.resolve(fn())
      .then((data) => alive && setState({ data, error: null, loading: false }))
      .catch((error) => alive && setState({ data: null, error, loading: false }));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
```

- [ ] **Step 2: Verify** — matches App A `api.js` method set exactly (home/verify/asset/capture/approvals/submitVerification/decide).

---

### Task 9: Web seed data (`lib/web/data.js`)

**Files:**
- Create: `lib/web/data.js`

- [ ] **Step 1: Port App B `server/data/seed.js` verbatim** — read the original and reproduce: deterministic `generateAssets` producing 142 total (`assets`), `requests` (28 total, generator included), `dashboard`, `newRequestDefaults`, `approvals` (`{pending, jnjtOptions}`), `processQueue` (`{items, templates}`), `reports`, `admin`, `requestTypes`, `requestStatuses`, `currentUser` (`{name:'Jatin Chandok',role:'Asset Manager',initials:'JC',edition:'Enterprise Edition'}`). Keep generators deterministic (no `Math.random`, no `Date.now`) so totals/values are identical every run.

- [ ] **Step 2: Verify** — `assets.length === 142`, `requests.length === 28`, `dashboard.register.assetCount === 404`, `reports.successRate === 58`, `admin.version` string matches. (Spot-check by a temporary import in Task 26's build, or `console.log` during first web build.)

---

### Task 10: Web in-memory store (`lib/web/store.js`)

**Files:**
- Create: `lib/web/store.js`

- [ ] **Step 1: Write**

```js
// POSTed requests live here until process exit (matches original module-scope array).
export const submitted = [];
```

- [ ] **Step 2: Verify** — compiles on import.

---

### Task 11: Web API client + `useApi` (`lib/web/client.js`)

**Files:**
- Create: `lib/web/client.js`

Port App B `client/src/api/client.js`, base `/api/web`, preserving `get`/`post`/`useApi` with `{data,error,loading,refreshing}` + cancel guard + serialized-params deps.

- [ ] **Step 1: Write `lib/web/client.js`**

```js
import { useEffect, useState } from 'react';

const BASE = '/api/web';

export async function get(path, params) {
  const qs = params ? `?${new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''))
  )}` : '';
  const res = await fetch(`${BASE}${path}${qs}`);
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error((body && body.error) || `Request failed: ${res.status}`);
  return body;
}

export async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error((data && data.error) || `Request failed: ${res.status}`);
  return data;
}

export function useApi(path, params, deps = []) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const key = JSON.stringify(params || {});
  useEffect(() => {
    let cancelled = false;
    setData((prev) => { if (prev) setRefreshing(true); else setLoading(true); return prev; });
    get(path, params)
      .then((d) => { if (!cancelled) { setData(d); setError(null); } })
      .catch((e) => { if (!cancelled) setError(e); })
      .finally(() => { if (!cancelled) { setLoading(false); setRefreshing(false); } });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, key, ...deps]);
  return { data, error, loading, refreshing };
}
```

- [ ] **Step 2: Verify** — matches original response-shape expectations (`refreshing` on refetch, `loading` only when no data yet). Cross-check with App B `api/client.js`.

---

## Phase 2 — Portal landing

### Task 12: Portal sub-components (`components/portal/*`)

**Files:**
- Create: `components/portal/PortalHeader.jsx`
- Create: `components/portal/PortalCard.jsx`
- Create: `components/portal/PortalFooter.jsx`

- [ ] **Step 1: `PortalHeader.jsx`** — sticky top bar: left `ISS_LOGO.png` (`<img src="/ISS_LOGO.png">`, height ~28) + "ISS Asset Management" (font-extrabold, `text-[var(--navy)]`); right help `?` circle button, settings gear button, divider, `JD` navy avatar circle + "Jatin D." Use `rounded-[6px]` for icon buttons, `rounded-full` for avatar. Navy accent (not purple).

- [ ] **Step 2: `PortalCard.jsx`** — props `{href, icon, title, caption, description, tags}`. Renders `next/link` wrapping a `rounded-[10px]` white card with hover lift: navy-tint icon tile (`bg-[var(--navy-tint)]`, `rounded-[10px]`), `title` (h3 bold), `caption` (uppercase, `text-[var(--navy)]`, tracking-wide, text-xs font-bold), `description` (`text-[var(--text-muted)]`), and `tags` as `rounded-full` pills (`bg-[var(--page-bg)]`).

- [ ] **Step 3: `PortalFooter.jsx`** — "ISS Asset Management  |  © 2024 ISS Asset Management. All rights reserved." (left) + Privacy Policy · Terms of Service · Support links (right). Muted text, top border.

- [ ] **Step 4: Verify** — components export cleanly (checked in Task 13 render).

---

### Task 13: Portal page (`pages/index.jsx`)

**Files:**
- Modify: `pages/index.jsx` (replace the Task 4 smoke page)

Reproduce the pasted mockup exactly, navy accent. No `getLayout` (Portal has no shell).

- [ ] **Step 1: Write `pages/index.jsx`** — page background `bg-[var(--page-bg)]`, min-h-screen flex column: `<PortalHeader/>`, centered hero ("Welcome to ISS Asset Management Portal" h1 font-extrabold + subtitle "Secure enterprise gateway for managing physical infrastructure, asset life-cycles, and operational compliance across global facilities." `text-[var(--text-muted)]`), a responsive 2-col grid (`max-w-5xl mx-auto`) with two `<PortalCard/>`:
  - Mobile Field App — icon (mobile/QR glyph), caption "FIXED ASSET VERIFICATION", description "Verify assets, capture evidence, and manage approvals on the go. Optimized for field engineers and on-site audit teams.", tags `['Android','iOS']`, `href="/mobile"`.
  - Desktop Back-Office — icon (grid/apps glyph), caption "ASSET CONTROL & ADMINISTRATION", description "Manage master lists, process requests, and access full operational reports. Comprehensive dashboard for facility managers and administrators.", tags `['Web Portal','Analytics']`, `href="/web"`.
  - `<PortalFooter/>`.

- [ ] **Step 2: Run dev and verify** — `npm run dev`, open http://localhost:3000. Expected: layout matches the mockup (header, hero, two cards, footer) with navy accent + `ISS_LOGO.png` in header. Clicking each card navigates to `/mobile` and `/web` (will 404 until Phase 3/4 — acceptable now; just confirm the URL changes).

---

## Phase 3 — Mobile app (App A)

### Task 14: Mobile Icon component (`components/mobile/Icon.jsx`)

**Files:**
- Create: `components/mobile/Icon.jsx`

- [ ] **Step 1: Port App A `client/src/components/Icon.jsx` verbatim** — default export `Icon({name,size=24,stroke=1.7,className='',...rest})`, inline `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">`, all keys: `search, home, fact_check, assignment_turned_in, person, pending_actions, approval, arrow_forward, arrow_back, chevron_right, location_on, calendar_today, corporate_fare, qr_code_scanner, photo_camera, add_a_photo, add, close, check_circle, info, verified_user, history, attach_file, inventory_2, gpp_good, logout`. Returns `null` for unknown name.

- [ ] **Step 2: Verify** — every key from the original is present (count matches).

---

### Task 15: Mobile Shell components (`components/mobile/Shell.jsx`)

**Files:**
- Create: `components/mobile/Shell.jsx`

Port App A `client/src/components/Shell.jsx`. Translate `.phone/.stage/.phone__notch` to the `globals.css` helper classes; other classes → Tailwind utilities. Swap `NavLink`→`next/link` + `router.pathname`.

- [ ] **Step 1: Port `PhoneFrame`** — `<div className="stage"><div className="phone"><div className="phone__notch"/>{children}</div></div>` (uses globals helpers).

- [ ] **Step 2: Port `TopBar({eyebrow,title,onBack,actions})`** — navy header (`bg-[var(--navy)] text-[var(--text-on-navy)]`), safe-area top padding; if `onBack` render back `Icon name="arrow_back"` button calling it, else `<img src="/iss-mark.png">`; eyebrow (uppercase text-[11px] font-bold tracking-wide, muted-on-navy), title (font-bold), right `actions`.

- [ ] **Step 3: Port `Avatar`, `BottomNav`, `StatusChip`, `Screen`, `Body`, `Ring`, `Loading`** — `BottomNav` NAV array now points at `/mobile`, `/mobile/verify`, `/mobile/approvals`, `/mobile/me`; active state via `router.pathname` (Home uses exact match `=== '/mobile'`; others `startsWith`), navy color + 28×3px underline (`rounded-full`). `StatusChip` → `rounded-full` pill with chip tone map (pending amber, delegated green, flagged/danger red, transfer navy-tint, info blue, count navy). `Ring` = SVG progress ring (track `rgba(255,255,255,.18)`, fill white, rotate -90°, center `{percent}%`). `Screen`/`Body` flex column filling phone; `Body` uses `.no-scrollbar` + `flex-1 overflow-y-auto`. `Loading` = `.spin` spinner centered.

- [ ] **Step 4: Verify** — imported components compile (checked when Home renders in Task 16).

---

### Task 16: Mobile Home page (`pages/mobile/index.jsx`)

**Files:**
- Create: `pages/mobile/index.jsx`

Port App A `client/src/pages/Home.jsx`. Attach `Home.getLayout = (page) => page` (PhoneFrame is applied inside via Shell — see note). **Layout note:** define `mobileLayout(page)` helper that wraps in `<PhoneFrame>`; set `Page.getLayout = mobileLayout` on every mobile page. Put `mobileLayout` in `components/mobile/Shell.jsx` and export it.

- [ ] **Step 1: Add `mobileLayout` export to `Shell.jsx`** — `export const mobileLayout = (page) => <PhoneFrame>{page}</PhoneFrame>;`

- [ ] **Step 2: Port Home** — `useApi(api.home)`; Loading state (TopBar + BottomNav + spinner). TopBar eyebrow "Asset Portal", title `Hi, ${user.name}`, search action. Navy cycle card (`.grad-cycle`, `rounded-[10px]`): title, subtitle, calendar meta pill (`rounded-full`) "Closes 31 Jul", `Ring percent={cycle.percent}`, footer "**{verified}** of {total} verified". Stats row (2 buttons `rounded-[10px]`): To verify → `router.push('/mobile/verify')`, My approvals → `/mobile/approvals`. "Continue verifying" section-head + "View All →" (→ `/mobile/verify`); card lists `continueVerifying` rows → `/mobile/asset/${id}`. Scan banner (`.grad-scan`, button) → `/mobile/verify`. BottomNav. Set `Home.getLayout = mobileLayout`.

- [ ] **Step 3: Run dev and verify** — open http://localhost:3000/mobile once the API exists (Task 22). For now confirm it compiles via `npm run build` (page will error at fetch only at runtime). Full visual check deferred to Task 22.

---

### Task 17: Mobile VerifyList page (`pages/mobile/verify.jsx`)

**Files:**
- Create: `pages/mobile/verify.jsx`

- [ ] **Step 1: Port App A `VerifyList.jsx`** — `useApi(api.verify)`; local `active` filter (default 'all'), `query`. TopBar (title "To verify", search + `Avatar initials={data.user.initials}`). Searchbar (filters id/name/serial/customer). Filter chips from `data.filters` (`rounded-full`, active = navy). Asset cards (`.vcard`, `rounded-[10px]`: mono id + StatusChip; name; 2-col Serial/JN·JT mono; footer corporate_fare + customer) → `/mobile/asset/${id}`. Empty state "No assets match this filter." Navy FAB (`rounded-[6px]`... actually FAB keeps its own radius ~16px → use `rounded-[16px]`, chrome not content) qr_code_scanner, inert. BottomNav. `VerifyList.getLayout = mobileLayout`.

- [ ] **Step 2: Verify** — `npm run build` compiles.

---

### Task 18: Mobile AssetDetail page (`pages/mobile/asset/[id]/index.jsx`)

**Files:**
- Create: `pages/mobile/asset/[id]/index.jsx`

- [ ] **Step 1: Port App A `AssetDetail.jsx`** — `const { id } = router.query;` guard for undefined on first render; `useApi(() => api.asset(id), [id])`. No TopBar/BottomNav. Navy hero (`.grad-hero`, floating back button → `router.back()`, CTA add_a_photo/photo_camera by `asset.hasVerificationPhoto`) → `/mobile/asset/${id}/capture`. Identity card overlapping hero −20px (status chip "Pending verification", mono id, h1 name, location + due meta). Specifications card (Spec rows Serial/Job·Task/Task Description/Customer full/P&L Owner/Net Book Value mono). Verification History rowlink (inert). Sticky actionbar: Delegate (inert) + Verify asset → capture. **404 branch**: on error/404 show "Back to list" (→ `/mobile/verify`) + "Asset {id} was not found." Define page-local `Spec({label,value,money})`. `AssetDetail.getLayout = mobileLayout`.

- [ ] **Step 2: Verify** — build compiles; note the intentional 404 for `ASSET-*` ids is expected behavior.

---

### Task 19: Mobile CaptureEvidence page (`pages/mobile/asset/[id]/capture.jsx`)

**Files:**
- Create: `pages/mobile/asset/[id]/capture.jsx`

- [ ] **Step 1: Port App A `CaptureEvidence.jsx`** — `const { id } = router.query;` guard; `useApi(() => api.capture(id), [id])`. Local `photos` (seed one `{id:1, at:Date.now()}`), `note`, `toast`, `saving`. TopBar (eyebrow "Verification", title `ID: ${capture.assetId}`, back → `router.back()`, info action). Photos 3-col grid (`.grad-photo` tiles + remove × + GPS badge; empty slots dashed `rounded-[10px]`, first empty uses photo_camera else add; `addPhoto` up to maxPhotos). Green GPS banner (border `#c4e5cf`) with `formatFix`+`formatStamp` from earliest `at` (or "Awaiting first capture"). Condition note textarea (`rounded-[6px]`). Dashed write-once notice. Toast (`rounded-full` navy pill, `.rise`). Sticky actionbar: "Mark as verified" (fact_check; "Sealing record…" while saving; disabled unless `photos.length>=minPhotos && !saving`) + Cancel (→ `router.back()`). `markVerified`: POST via `api.submitVerification(id,{photos,note,gps:capture.fix})`; success → toast "Asset verified. Record sealed in the audit vault." then `router.push('/mobile/verify')` after 1400ms; error → show message, clear 2600ms. `CaptureEvidence.getLayout = mobileLayout`.

- [ ] **Step 2: Verify** — build compiles.

---

### Task 20: Mobile Approvals page (`pages/mobile/approvals.jsx`)

**Files:**
- Create: `pages/mobile/approvals.jsx`

- [ ] **Step 1: Port App A `Approvals.jsx`** — `useApi(api.approvals)`; local `tab` (default "All Items"), `decisions` map. TopBar (eyebrow "Approvals Inbox", title "Asset Verification", search). Header h1 "Approvals" + navy "12 pending" chip (`rounded-full`) + sub. Segmented tabs (`rounded-[6px]` container) from `data.tabs` filtering `data.items` by type. `TransferCard` (mono id + "TRANSFER" chip; title; To branch / Net book value; requester avatar+name+role; decision→chip Approved green/Rejected red, else Reject danger + Approve primary calling `decide`). `DisposalCard` (mono id + optional ">S$25K" danger flag + "DISPOSAL" chip; title; description; amber Policy Warning box routing Segment Director→Country CFO; footer history+submitted, attach_file+docs, "View Details →" inert). Decorative infinite-loader footer. `decide(id,decision)`: optimistic set, then `api.decide`, rollback on failure. BottomNav. `Approvals.getLayout = mobileLayout`.

- [ ] **Step 2: Verify** — build compiles.

---

### Task 21: Mobile Me page (`pages/mobile/me.jsx`)

**Files:**
- Create: `pages/mobile/me.jsx`

- [ ] **Step 1: Port App A `Me.jsx`** — `useApi(api.home)`. TopBar (eyebrow "Asset Portal", title "Me"). Profile card (navy avatar `user.initials`, name, role "Asset Verifier"). Stats row (Assigned `counters.toVerify`=31, Verified `cycle.verified`=19 — non-interactive `.stat` divs). Session card (Cycle `cycle.title`, Closes `cycle.closes` with "Closes " prefix stripped → "31 Jul"). Sign out rowlink (`rounded-[10px]`, inert). BottomNav. `Me.getLayout = mobileLayout`.

- [ ] **Step 2: Verify** — build compiles.

---

### Task 22: Mobile API routes (`pages/api/mobile/*`)

**Files:**
- Create: `pages/api/mobile/health.js`
- Create: `pages/api/mobile/session.js`
- Create: `pages/api/mobile/home.js`
- Create: `pages/api/mobile/verify.js`
- Create: `pages/api/mobile/assets/[id].js`
- Create: `pages/api/mobile/capture/[id].js`
- Create: `pages/api/mobile/verify/[id].js`
- Create: `pages/api/mobile/approvals/index.js`
- Create: `pages/api/mobile/approvals/[id]/[decision].js`

Port App A `server/index.js` endpoint logic into Next handlers. Each reads from `lib/mobile/data.js` and `lib/mobile/store.js`.

- [ ] **Step 1: GET routes** — `health.js`→`{ok:true}`; `session.js`→`{user}`; `home.js`→`{user,cycle,counters,continueVerifying: assets.map(a=>({id:a.id,name:a.name,status:a.status,customer:a.customer}))}`; `verify.js`→`{user,filters:verifyFilters,assets:verifyList}`; `assets/[id].js`→ find in `assets`, `{asset}` or `res.status(404).json({error:'Asset not found'})`; `capture/[id].js`→`{capture:{assetId:req.query.id,maxPhotos,minPhotos,gpsLabel,fix:demoFix,notice}}` (spread from `capture` seed but assetId echoes the id param per original? — confirm: original returns `assetId: :id`). `approvals/index.js`→`{tabs:approvalTabs,...approvals}`.

- [ ] **Step 2: `verify/[id].js` (POST, write-once)** — guard `req.method==='POST'` else 405. Logic ported exactly: 409 if `verifications.has(id)`; 400 if `!Array.isArray(body.photos)`; 400 if `photos.length < minPhotos` ("At least 1 photo is required"); 400 if `> maxPhotos` ("At most 3 photos are allowed"); 400 if `!isValidFix(body.gps)` (message spelling out constraint); `note = String(body.note||'').slice(0,2000)`; build `Object.freeze({assetId:id, photoCount:photos.length, note, gps:Object.freeze({lat:body.gps.lat,lon:body.gps.lon}), capturedAt:new Date().toISOString(), verifiedBy:user.name})`; `verifications.set(id,record)`; `res.status(201).json({verification:record})`. Ignore any client `capturedAt`/`verifiedBy`.

- [ ] **Step 3: `approvals/[id]/[decision].js` (POST)** — 405 unless POST; 400 unless `decision ∈ {approve,reject}`; `decisions.set(id,decision)`; `{id,decision}`.

- [ ] **Step 4: Run dev and verify the whole mobile app** — `npm run dev`, walk:
  - `/mobile` renders cycle 38%, 19/50, stats 31/3, continue-verifying rows.
  - Tap a `FS-FA-*` row → AssetDetail renders full specs (resolves). Tap a `/mobile/verify` `ASSET-*` card → AssetDetail shows the 404 "not found" branch (intentional).
  - Capture: add photos, GPS banner shows a Singapore stamp, "Mark as verified" → toast → redirects to `/mobile/verify`. Re-submitting same asset returns 409 (verify by re-navigating and marking again → error message shows).
  - Approvals: Approve/Reject flips card to chip.
  - Me: profile + Closes "31 Jul".
  Expected: all match App A behavior. Also `npm run build` passes.

---

## Phase 4 — Web app (App B)

### Task 23: Web Icons component (`components/web/Icons.jsx`)

**Files:**
- Create: `components/web/Icons.jsx`

- [ ] **Step 1: Port App B `client/src/components/Icons.jsx` verbatim** — base `Svg({size=20,children,...rest})` (24×24 viewBox, currentColor, stroke 1.8), all ~45 named exports: IconDashboard, IconList, IconRequests, IconOps, IconReports, IconSearch, IconBell, IconHelp, IconChevronRight/Left/Down, IconPlus, IconTransfer, IconDownload, IconMore, IconInfo, IconAlert, IconSparkle, IconUrgent, IconClock, IconCheck, IconX, IconSend, IconPlay, IconPencil, IconTag, IconDraft, IconPendingApproval, IconProcess, IconProcessed, IconRejected, IconLogs, IconDeploy, IconPlusCircle, IconCalendar, IconSitemap, IconNewRequest, IconFilter, IconTrend.

- [ ] **Step 2: Verify** — export count matches original.

---

### Task 24: Web IssLogo + ui primitives (`components/web/IssLogo.jsx`, `components/web/ui.jsx`)

**Files:**
- Create: `components/web/IssLogo.jsx`
- Create: `components/web/ui.jsx`

- [ ] **Step 1: Port `IssLogo.jsx`** — `IssLogo({reversed=true,className='',height=40,alt='ISS'})` → `<img src={reversed?'/iss-logo-reversed.png':'/iss-logo.png'}>`.

- [ ] **Step 2: Port `ui.jsx`** — all primitives from App B, translating classes to Tailwind + tokens with new radii:
  - `StatusPill({status,tone,children})` → `rounded-full` pill, `TONE_BY_STATUS` map exact (Pending Approval→warn, Pending/Pending Process→info, Processed/Verified/Completed/ACTIVE→success, Rejected/Failed→danger, MAPPED→info, PENDING→neutral). Tone colors from soft/fg token pairs.
  - `Breadcrumb({items})` (chevron trail, last = current).
  - `PageHead({title,subtitle,badge,children})` (title row + badge + subtitle; children = right actions).
  - `Card` → `rounded-[10px] bg-[var(--surface)] border border-[var(--border)]`.
  - `Field({label,required,hint})`.
  - `Select({options,...rest})` → `rounded-[6px]` styled select + chevron; options string or `{value,label}`.
  - `Pager({page,pageCount,onChange})` → uses `pageWindow` from `lib/format.js`; prev/next arrows, ellipses, `aria-current`; buttons `rounded-[6px]`.
  - `BarList({rows,max,format,fill})` → horizontal bars, ceiling guarded for empty.
  - `Donut({segments,centerValue,centerLabel,size=190,thickness=22})` → SVG stacked-arc via `stroke-dasharray`.
  - `Loading({label})`, `ErrorState({error})` (hint "Is the API running?").

- [ ] **Step 3: Verify** — compiles when a web page renders (Task 26).

---

### Task 25: Web Layout shell (`components/web/Layout.jsx`)

**Files:**
- Create: `components/web/Layout.jsx`

Port App B `client/src/components/Layout.jsx`. Sidebar NAV points at web routes; swap `NavLink`→`next/link`+`router.pathname`. Also add a `webLayout` export that wraps a page: it needs the current `user` — fetch `/me` via `useApi` inside Layout (as the original App.jsx did) so pages don't each fetch it.

- [ ] **Step 1: Port `Layout({children})`** — `.app` grid → Sidebar + main(TopBar + content). Internally `useApi('/me')` with `FALLBACK_USER = {name:'Jatin Chandok',role:'Asset Manager',initials:'JC'}`, pass to TopBar. `Sidebar`: `IssLogo` (reversed) + NAV NavLinks (Dash `/web` exact-match active, List `/web/assets`, Reqs `/web/requests`, Reports `/web/reports`, Ops `/web/admin`) + spacer + Help/Settings icon buttons (inert). `TopBar({user})`: brand "Asset Management", search input with `SEARCH_PLACEHOLDER` keyed by `router.pathname`, bell (red dot), help, divider, user block (name, role, navy avatar `user.initials`). Content region `max-w-[1440px]`. Sidebar navy `bg-[var(--navy)]`, 92px wide.

- [ ] **Step 2: Add `export const webLayout = (page) => <Layout>{page}</Layout>;`**

- [ ] **Step 3: Verify** — compiles when Dashboard renders (Task 26).

---

### Task 26: Web Dashboard page (`pages/web/index.jsx`)

**Files:**
- Create: `pages/web/index.jsx`

- [ ] **Step 1: Port App B `Dashboard.jsx`** — `useApi('/dashboard')`. Breadcrumb Corporate›Asset Control›Dashboard. PageHead "Main Dashboard" + "Export Report" button (download icon, inert). 5 `StatTile`s (define page-local; Draft 0/NEW tag, Pending Approval 3/Urgent red, Pending Process 3, Processed 10, Rejected 1; each icon swatch tone + optional corner tag `rounded-full`, big value mono, uppercase label). Two-col split: Card "Fixed assets by category" (kebab More) → `BarList` categories; Card "Register value" → `Donut` (center 404 ASSETS; segments Verified 62% navy / In progress 16% `#3a3a9e` / Not started 22% `#d7d7e0`) + side "Total Net Book Value S$ 1.84M" + legend dots/percentages. Recent activity Card (table Request No./Type/Asset/Status pill/Current approver avatar; "View all records" → `/web/requests`). `Page.getLayout = webLayout`.

- [ ] **Step 2: Run dev and verify** — first create the dashboard API (Task 34 does all web APIs; to check now, temporarily rely on build). Prefer: build compiles here; full visual check happens in Task 35 after APIs exist. Confirm `npm run build`.

---

### Task 27: Web MasterList page (`pages/web/assets.jsx`)

**Files:**
- Create: `pages/web/assets.jsx`

- [ ] **Step 1: Port App B `MasterList.jsx`** — `useApi('/assets', {customer,description,serial,page,pageSize:6})` with `draft`/`applied` filter state, `page`, `selected[]`. PageHead "Master FA List" + info pill (`rounded-full`) "Pre-filtered to assets you own" + subtitle; actions Transfer (secondary, disabled unless selected; label `Transfer (${selected.length})`) + New Request (primary → `/web/requests/new`). Filter Card (Customer/Description/Serial mono inputs `rounded-[6px]`; Apply secondary copies draft→applied + resets page; Clear ghost). Table Card (page-scoped select-all checkbox; cols Fixed asset no. mono, Description, Serial mono, Job/Task link, Customer, NBV right `toLocaleString` 2dp; empty row "No assets match those filters."; footer "Showing {from} to {to} of {total} assets" + Pager). Identity-based page-scoped selection cleared on page/filter change. `getLayout = webLayout`.

- [ ] **Step 2: Verify** — `npm run build` compiles.

---

### Task 28: Web RequestList page (`pages/web/requests/index.jsx`)

**Files:**
- Create: `pages/web/requests/index.jsx`

- [ ] **Step 1: Port App B `RequestList.jsx`** — `useApi('/requests/meta')` + `useApi('/requests', {requestNo,type,status,page,pageSize:4})`. Breadcrumb Operations›Requests Register. PageHead "Fixed Asset Request List" + subtitle; New Request → `/web/requests/new`. Filter Card (Request No. mono; Type Select `['All Types',...types]`; Status Select `['All Statuses',...statuses]`; Apply `btn--soft` + Clear ghost). Table (Request no. mono, Type link, Fixed asset no. mono, Description, Status pill, Current approver — `system`→italic muted name else avatar+name, Actions kebab More; empty row; footer "Showing … of … requests" + Pager). `getLayout = webLayout`.

- [ ] **Step 2: Verify** — build compiles.

---

### Task 29: Web NewRequest page (`pages/web/requests/new.jsx`)

**Files:**
- Create: `pages/web/requests/new.jsx`

- [ ] **Step 1: Port App B `NewRequest.jsx`** — `useApi('/requests/new/defaults')`; local `form {requestType,job,effectiveDate,remark}`; submit `post('/requests', {...})`. Form head (icon, title "New Request" + "Open" pill, right mini-breadcrumb "Requests › New Form"). Two-col split: left Card "Request Details" (SECTION 01 kicker): Request Type Select (Transfer/Disposal/Acquisition/Maintenance, required) + Request No. readonly mono `FATRF-2605-00008`; row of 3 readonly (Fixed Asset No. `FA-9928-XP`, Request Date `2023-11-20`, NBV `S$ 181.71`); Description readonly; `<hr>`; "Transfer to Job No & Job Task No" search-select (lead search icon, `defaults.jobOptions`) + hint; Effective date `<input type=date>` + calendar icon; Remark textarea. Right: Card "Approval Preview" (sitemap icon; `ApprovalStep` chain from `defaults.approvalChain`: Tier 1 PL Owner Jonathan Wright NOW pill + clock note; Tier 2 Segment Director Elena Rodriguez conditional "Only if NBV exceeds S$ 25,000.00"; info callout; footer Save as Draft (inert) + Submit disabled until job+effectiveDate) + navy Quota card (`.grad`... navy bg, "Monthly Quota", `14 / 20 Requests Submitted`, 70% bar, note). On submit success → `router.push('/web/requests')`. Define page-local `ApprovalStep`. `getLayout = webLayout`.

- [ ] **Step 2: Verify** — build compiles.

---

### Task 30: Web Approvals page (`pages/web/approvals.jsx`)

**Files:**
- Create: `pages/web/approvals.jsx`

- [ ] **Step 1: Port App B `Approvals.jsx`** — `useApi('/requests/approvals')`; local `activeId, checked[], comments, jnjt, resolved, validation` all reset when `activeId` changes; empty-guard renders empty state if `pending.length===0`. Two-col split: left queue Card (head "Pending Approval · {n} requests" + "Bulk Approve (n)" disabled unless checked; select-all; rows clickable/keyboard `tabIndex`+Enter/Space+`aria-selected` setting active detail; cols Asset details name+`SN:` mono, Transfer type chip, Requested by name+role, Value NBV right mono `$…`). Right detail Card (head "Transfer Asset Request" + subtitle + StatusPill from `resolved`; `DetailRow`s Request No. mono / Fixed Asset / Transfer to JNJT mono / Customer / Effective date / NBV mono strong; threshold alert callout if `active.thresholdAlert`; "Revised Transfer to JNJT" Select `jnjtOptions`; Comments textarea *mandatory on rejection; actions REJECT danger (requires comment else validation) / ACCEPT REVISED soft / APPROVE TRANSFER primary; all disabled once resolved; confirmation "Request … marked … Prototype only; not persisted."). Define page-local `DetailRow`. **State-only, no server write.** `getLayout = webLayout`.

- [ ] **Step 2: Verify** — build compiles.

---

### Task 31: Web ProcessRequest page (`pages/web/process.jsx`)

**Files:**
- Create: `pages/web/process.jsx`

- [ ] **Step 1: Port App B `ProcessRequest.jsx`** — `useApi('/requests/process-queue')`; local `checked` (defaults all items checked), `downloaded`. PageHead "Approved Requests" + "Pending Process" pill + "Execute Batch (n)" (disabled if none; inert). Queue Card (navy header bar "Asset Validation Queue" + "AUTO-CHECKED" badge; light-head table; select-all + rows cols Request No. mono muted, Type/Reason, Fixed Asset No. mono, FA Prefix, Company Group info chip; all pre-checked). Grouped output templates section (heading + info callout Base-Rules engine). Grid of 3 `TemplateCard`s (transfer/tag/alert icons; tones standard/standard/override) each with **"Download CSV"** that builds a client-side CSV blob using `csvEscape` (columns `[Request No., Type/Reason, Fixed Asset No., FA Prefix, Company Group]` from selected queue rows) and triggers download `{template.id}-export.csv`; confirmation line after. Define page-local `TemplateCard`. `getLayout = webLayout`.

- [ ] **Step 2: Verify** — build compiles; CSV logic uses `csvEscape`.

---

### Task 32: Web Reports page (`pages/web/reports.jsx`)

**Files:**
- Create: `pages/web/reports.jsx`

- [ ] **Step 1: Port App B `Reports.jsx`** — `useApi('/reports')` + `useApi('/requests/meta')`; local `filters {from,to,type,status}`, `ran`. Breadcrumb Operations›Reports + "Export Report" primary. Title "Operational Insight Dashboard". Filter Card (Date From/To date inputs, Type/Status Selects, "Run Report" primary sets `ran` + note — static, no re-query). Two-col split: Card "Verification completion by customer" (subtitle) → `BarList verificationByCustomer` (Emerson 92/Grundfos 78/Alfa Tech 64/Pacific 85, max 100, `%`, fill `#a5b4fc`); Card "Requests by status" → `StatusBar` per row (colored dot + label + "{total} Total" pill + track/fill status accent; Processed carries green "SUCCESS RATE: 58%" pill; dashed system-health callout). Recent Activity Log Card (View All secondary + Audit Trail primary; table Request ID mono/Account Name/Service Type/Timestamp muted/Status pill/Action "Details" ghost). Define page-local `StatusBar`. `getLayout = webLayout`.

- [ ] **Step 2: Verify** — build compiles.

---

### Task 33: Web AdminSetup page (`pages/web/admin.jsx`)

**Files:**
- Create: `pages/web/admin.jsx`

- [ ] **Step 1: Port App B `AdminSetup.jsx`** — `useApi('/admin')`. Breadcrumb Admin/Setup. PageHead "Configuration Console" + "View Logs" secondary + "Deploy Changes" primary. Approval Matrix Card (head + "Add rule" soft; cols Request Type / Reason/Description / Threshold SGD mono / Tier 1/2/3 Approver — null→italic "Not required" / Actions edit pencil; 4 rows). Two-col split: Card "Verification Cycle" (banner CURRENT CYCLE "FY2024 Q3 Mandatory Audit" + green "ACTIVE" pill; two date boxes Opens `Oct 01, 2023` / Closes `Dec 31, 2023`; 72% bar + "Cycle Progress: 72%" / "18 days remaining"; dashed "Schedule Next Cycle"); Card "Company Groups (FA Prefix)" (+ add-circle; light-head table Asset Class mono bold / Entity Code mono (muted if PENDING) / Status pill MAPPED=info PENDING=neutral; lilac callout). Footer `SYSTEM HEALTH: NOMINAL` · `DB SYNC: 2M AGO` · right `ASSETCONTROL ENTERPRISE V2.4.0`. `getLayout = webLayout`.

- [ ] **Step 2: Verify** — build compiles.

---

### Task 34: Web API routes (`pages/api/web/*`)

**Files:**
- Create: `pages/api/web/health.js`
- Create: `pages/api/web/me.js`
- Create: `pages/api/web/dashboard.js`
- Create: `pages/api/web/reports.js`
- Create: `pages/api/web/admin.js`
- Create: `pages/api/web/assets.js`
- Create: `pages/api/web/requests/index.js`
- Create: `pages/api/web/requests/meta.js`
- Create: `pages/api/web/requests/new/defaults.js`
- Create: `pages/api/web/requests/approvals.js`
- Create: `pages/api/web/requests/process-queue.js`

Port App B `server/routes/*` + `server/index.js` logic. Read from `lib/web/data.js` + `lib/web/store.js`.

- [ ] **Step 1: Simple GET routes** — `health.js`→`{ok:true}`; `me.js`→`currentUser`; `dashboard.js`→`dashboard`; `reports.js`→`reports`; `admin.js`→`admin`; `requests/meta.js`→`{types:requestTypes,statuses:requestStatuses}`; `requests/new/defaults.js`→`newRequestDefaults`; `requests/approvals.js`→`approvals`; `requests/process-queue.js`→`processQueue`.

- [ ] **Step 2: `assets.js` (GET, paged/filtered)** — read query `{customer,description,serial,page=1,pageSize=6}`; case-insensitive `includes` on each; response `{rows,page,pageSize,pageCount,total,showing,from,to}`; `total=filtered.length`; `pageCount=Math.max(1,Math.ceil(total/pageSize))`; page clamped `[1,pageCount]`; `start=(page-1)*pageSize`; `rows=filtered.slice(start,start+pageSize)`; `from = total? start+1 : 0`; `to = start+rows.length`; `showing=rows.length`.

- [ ] **Step 3: `requests/index.js` (GET list + POST create)** — GET: merge `[...submitted, ...requests]`, filter id-substring (`requestNo`), exact `type` (ignore "All Types"), exact `status` (ignore "All Statuses"), same paged shape (`pageSize=4` default). POST: require `requestType`+`fixedAssetNo` else 400; create `{id:'REQ-2024-'+(900+submitted.length+1), type:requestType, assetNo:fixedAssetNo, description:description||'No description provided', status:'Pending Approval', approver:'Jonathan Wright', approverInitials:'JW', remark:remark||null, effectiveDate:effectiveDate||null, job:job||null}`; `submitted.unshift(created)`; `res.status(201).json(created)`. Branch on `req.method`.

- [ ] **Step 3: Run dev and verify the whole web app** — `npm run dev`, walk all 8 screens at `/web`, `/web/assets`, `/web/requests`, `/web/requests/new`, `/web/approvals`, `/web/process`, `/web/reports`, `/web/admin`:
  - Dashboard: 5 tiles, category bars, donut center 404, recent activity.
  - MasterList: filter Customer/Serial → results narrow; select rows → Transfer count; Pager pages through 142 (24 pages).
  - Requests: type/status filters; New Request → fill job + effective date → Submit → lands back on `/web/requests` with the new "Pending Approval" row at top.
  - Approvals: click a queue row → detail loads; REJECT without comment → validation; APPROVE → status pill flips.
  - Process: Download CSV downloads a file with the selected rows.
  - Reports: bars + Run Report note.
  - Admin: matrix + cycle + company groups + footer version.
  Expected: matches App B. Also `npm run build` passes.

---

## Phase 5 — Integration & finalization

### Task 35: Full cross-zone integration verification

**Files:** none (verification only)

- [ ] **Step 1: Production build** — Run: `npm run build`. Expected: compiles with zero errors; lists all routes (`/`, `/mobile/*`, `/web/*`, `/api/mobile/*`, `/api/web/*`).

- [ ] **Step 2: Production run** — Run: `npm run start`; open http://localhost:3000.

- [ ] **Step 3: Portal → zones round-trip** — Portal renders (navy, `ISS_LOGO.png`); "Mobile Field App" card → `/mobile` (phone frame Home); browser back → Portal; "Desktop Back-Office" card → `/web` (sidebar Dashboard).

- [ ] **Step 4: Fidelity spot-checks** — confirm the spec §9 checklist items: mobile phone frame + notch on desktop, full-bleed under 520px (resize), write-once 409, intentional `/verify`→asset 404; web windowed pager, page-scoped selection, CSV export, new-request persistence within the session, Nunito Sans everywhere + JetBrains Mono on all IDs/NBV, radii 6/10/full.

- [ ] **Step 5: Console check** — only the expected Tailwind "not for production" CDN notice; no React errors/warnings on any route.

---

### Task 36: README

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write `README.md`** — project overview (Portal + Mobile `/mobile` + Web `/web`), stack (Next.js Pages Router, React 19, Tailwind CDN, Nunito Sans + JetBrains Mono), scripts (`npm run dev|build|start`), the in-memory/no-DB + prototype-reset note, the Tailwind-CDN caveat, and Vercel deploy note (API routes = serverless functions; zero config).

- [ ] **Step 2: Verify** — renders as valid Markdown.

---

### Task 37: Final single commit (deferred per user)

**Files:** none

- [ ] **Step 1: Initialize git if needed** — Run: `git init` (App C is not yet a repo). Confirm `.gitignore` (Task 1) excludes `node_modules`/`.next`.

- [ ] **Step 2: Stage and commit everything at once**

```bash
git add -A
git commit -m "feat: unified ISS Asset Portal (Next.js Pages Router) combining Mobile + Web apps"
```

- [ ] **Step 3: Verify** — `git status` clean; `git log --oneline` shows the single commit. (Do NOT push unless the user asks.)

---

## Self-review notes

- **Spec coverage:** Portal (Task 12–13), Mobile 6 pages + shell + icons + 9 APIs (Tasks 14–22), Web 8 pages + shell + ui + icons + 11 APIs (Tasks 23–34), styling foundation (Tasks 3–4), shared libs (Tasks 5–11), assets (Task 2), fidelity verification (Task 35). All spec §5–§8 items mapped.
- **Radii/fonts/colors:** enforced by the porting convention header + Task 3 tokens + Task 4 Tailwind config; each page task restates the radius classes.
- **Behavioral parity:** write-once 409 (Task 22), intentional 404 (Task 18/22), windowed pager (Task 5/24), page-scoped identity selection (Task 27), RFC-4180 CSV (Task 5/31), in-memory submitted (Task 10/34), empty-guards (Task 30/32).
- **Type consistency:** `mobileLayout`/`webLayout` exported from the respective Shell/Layout and referenced by every page's `getLayout`; `useApi` signatures differ intentionally per zone (mobile `useApi(fn,deps)`, web `useApi(path,params,deps)`) matching the originals — do not mix them.
