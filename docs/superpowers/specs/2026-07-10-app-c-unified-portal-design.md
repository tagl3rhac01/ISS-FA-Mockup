# App C — Unified ISS Asset Portal — Design Spec

**Date:** 2026-07-10
**Status:** Approved for planning
**Goal:** Combine two existing prototypes — **App A n** (Mobile Field App) and **App B n** (Desktop Back-Office Web App) — into a single **Next.js (Pages Router) + React 19** application, fronted by a Portal landing page that redirects to each. Replicate both apps *exactly* (layout, content, behavior, data), changing only the technology stack, typography, and corner-radius conventions. Reuse the existing navy color palette.

**Motivation:** The originals run a live Express server, which Vercel cannot host (Vercel needs a serverless backend). Porting every Express endpoint to a Next.js `pages/api/*` serverless function removes that blocker.

---

## 1. Locked decisions

| Decision | Choice |
|---|---|
| Route namespacing | Portal `/`, Mobile `/mobile/*`, Web `/web/*`; APIs `/api/mobile/*`, `/api/web/*` |
| Portal accent color | Navy `#000033` (match both apps, not the mockup's purple) |
| Write persistence | Keep faithful in-memory module state (resets on cold start, as in originals) |
| Tailwind delivery | Play CDN (`cdn.tailwindcss.com`) + inline config; accept minor FOUC / non-prod note |
| Core framework | Next.js 15 (Pages Router) + React 19 + React-DOM 19 |
| Typography | Nunito Sans (core UI, replaces Inter) + JetBrains Mono (tabular numerics) |
| Shapes | inputs/buttons `rounded-[6px]`, cards `rounded-[10px]`, status tags `rounded-full` |
| Colors | Existing navy palette from App A/B, exposed as CSS custom variables |

---

## 2. Tech stack & conventions

- **Next.js 15, Pages Router, React 19.** No Express, no Vite, no react-router-dom.
- **Navigation:** `next/router` (`useRouter().push`, `.back()`, `router.query.id`, active state via `router.pathname`) and `next/link`. Replaces `useNavigate` / `useParams` / `NavLink`.
- **Data fetching:** keep the original `fetch` wrappers + `useApi` hook per zone, pointed at same-origin `/api/mobile/*` and `/api/web/*`. No axios, no React Query, no global store — component-local `useState` as in the originals.
- **Styling:** Tailwind Play CDN loaded in `_document` with an inline `tailwind.config` object (font families, semantic color names → CSS variables, radii). A thin `styles/globals.css` (imported in `_app`) holds: the `:root` CSS-variable color tokens, `@keyframes`, phone-frame chrome (bezel/notch), hidden-scrollbar utility, safe-area insets, and gradient helpers that are awkward as pure utilities.
- **Fonts:** Google Fonts `<link>` in `_document` — Nunito Sans (400/500/600/700/800) + JetBrains Mono (500/700). `font-sans` → Nunito Sans, `font-mono` → JetBrains Mono.
- **Per-zone layout:** `Component.getLayout` pattern. Portal → no wrapper; Mobile pages → `PhoneFrame`; Web pages → `Layout` (sidebar + topbar).

---

## 3. Project structure

```
App C/
  package.json                 next, react@19, react-dom@19
  next.config.js
  jsconfig.json                (optional @/* alias)
  public/
    ISS_LOGO.png               portal header brand + favicon
    iss-mark.png               mobile topbar mark
    iss-logo.png               web logo (light surfaces)
    iss-logo-reversed.png      web logo (navy chrome)
  styles/
    globals.css                CSS variables (navy + semantic), keyframes, phone frame, scrollbar, gradients
  lib/
    format.js                  money, formatFix, formatStamp, isValidFix, pageWindow, csvEscape
    mobile/
      data.js                  App A seed (user, cycle, counters, assets, verifyList, verifyFilters, capture, approvals, approvalTabs)
      store.js                 in-memory Maps: verifications, decisions
      client.js                fetch wrapper `request('/mobile'+path)`, api object, useApi hook
    web/
      data.js                  App B seed (assets generator, requests, dashboard, reports, admin, newRequestDefaults, approvals, processQueue, requestTypes/Statuses, currentUser)
      store.js                 in-memory submitted[] array
      client.js                get/post to `/api/web`, useApi hook
  components/
    portal/
      PortalHeader.jsx, PortalCard.jsx, PortalFooter.jsx
    mobile/
      Icon.jsx                 inline SVG icon set (App A keys)
      Shell.jsx                PhoneFrame, TopBar, Avatar, BottomNav, StatusChip, Screen, Body, Ring, Loading
    web/
      Icons.jsx                ~45 inline SVG icons (App B keys)
      IssLogo.jsx
      Layout.jsx               Sidebar + TopBar + children
      ui.jsx                   StatusPill, Breadcrumb, PageHead, Card, Field, Select, Pager, BarList, Donut, Loading, ErrorState
  pages/
    _app.jsx                   imports globals.css; applies Component.getLayout
    _document.jsx              Tailwind CDN + inline config, Google Fonts, favicon, theme-color, viewport
    index.jsx                  Portal
    mobile/
      index.jsx                Home
      verify.jsx               VerifyList
      approvals.jsx            Approvals
      me.jsx                   Me
      asset/[id]/index.jsx     AssetDetail
      asset/[id]/capture.jsx   CaptureEvidence
    web/
      index.jsx                Dashboard
      assets.jsx               MasterList
      requests/index.jsx       RequestList
      requests/new.jsx         NewRequest
      approvals.jsx            Approvals
      process.jsx              ProcessRequest
      reports.jsx              Reports
      admin.jsx                AdminSetup
    api/
      mobile/
        health.js, session.js, home.js, verify.js
        assets/[id].js
        capture/[id].js
        verify/[id].js                 POST (seal, write-once, 409 on dup)
        approvals/index.js
        approvals/[id]/[decision].js    POST
      web/
        health.js, me.js, dashboard.js, reports.js, admin.js, assets.js
        requests/index.js               GET (list) + POST (create)
        requests/meta.js
        requests/new/defaults.js
        requests/approvals.js
        requests/process-queue.js
```

---

## 4. Styling system

### 4.1 Color tokens (`:root` in globals.css) — navy palette, unchanged

**Shared brand navy:** `--navy:#000033`. Below, union of both apps' tokens (keep both naming sets so component translation is mechanical).

App B tokens: `--navy-hover:#0a0a4d`, `--navy-muted:#4a4a7a`, `--navy-100:rgba(0,0,51,.08)`, `--navy-200:rgba(0,0,51,.16)`, `--page-bg:#f5f5f5`, `--surface:#fff`, `--surface-sunken:#fafafa`, `--border:#e5e5ea`, `--border-strong:#d4d4dc`, `--text:#16161d`, `--text-muted:#6b6b7b`, `--text-faint:#9a9aa8`, `--text-on-navy:#fff`, `--text-on-navy-muted:rgba(255,255,255,.62)`, `--info-soft:#d9e9ff`, `--danger-soft:#fdecea`, `--success-soft:#e8f5e9`, `--warn-soft:#fef3e2`, `--info-fg:#1c4b8a`, `--danger-fg:#b3261e`, `--success-fg:#1b5e20`, `--warn-fg:#8a5a00`, `--info:#3b82f6`, `--danger:#e5342a`, `--success:#22b357`, `--warn:#f0a01e`. Inline chart/accent colors: `#3a3a9e`, `#d7d7e0`, `#a5b4fc`, `#e8e8f5`, `#eceaf6`, `#d8d4ea`, `#f6d6d2`, `#fbdbd6`, `#f7d7d2`, `#8f1d16`, `#f0f5ff`, `#eceafd`, `#f2f6ff`.

App A tokens: `--navy-800:#0a0a44`, `--navy-700:#14145a`, `--navy-600:#23236e`, `--navy-tint:#e9eaf2`, `--navy-tint-strong:#d5d7e6`, `--bg:#eef0f3`, `--surface-alt:#f8f9fa`, `--ink:#17181c`, `--muted:#565b64`, `--faint:#878d96`, status pairs `--amber-bg:#fff4e5/--amber-fg:#8a5300`, `--green-bg:#e6f4ea/--green-fg:#1a7f37`, `--blue-bg:#e7f0fe/--blue-fg:#14407f`, `--red-bg:#fdecea/--red-fg:#b3261e`. Literals: body `#dfe3e8`, stage gradient `#f2f4f7→#dfe3e8`, phone bezel `#0b0b16`, outline `#2a2a3d`, scan banner `#2b3242→#131829→navy`, photo tile `#8e9aa8→#5f6b7a→#454f5c`, GPS border `#c4e5cf` text `#14532d`, danger btn border `#f3c9c5`, warning border `#f4ddb8` text `#6b4100` strong `#5a3600`, ring track `rgba(255,255,255,.18)`.

Utilities reference these as arbitrary values, e.g. `bg-[var(--navy)]`, `text-[var(--muted)]`, `border-[var(--border)]`.

### 4.2 Typography

- `font-sans` = `'Nunito Sans', -apple-system, 'Segoe UI', Roboto, sans-serif` (all core UI; replaces Inter).
- `font-mono` = `'JetBrains Mono', ui-monospace, Consolas, monospace` (asset IDs, serials, NBV, thresholds, timestamps, request nos — everything the originals set in mono, with `tabular-nums`).

### 4.3 Radii convention (intentional change)

- Inputs, selects, buttons, chips-that-aren't-status: `rounded-[6px]`.
- Container cards / sections / panels: `rounded-[10px]`.
- Status pills / tags / count chips: `rounded-full`.
- Phone frame keeps its device radius (~44px) and FAB its own; these are chrome, not content.

### 4.4 Tailwind CDN wiring

`_document.jsx` injects, before interactive:
```html
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: { extend: {
      fontFamily: { sans: ["Nunito Sans", ...], mono: ["JetBrains Mono", ...] },
      colors: { navy: "var(--navy)", info: "var(--info)", success: "var(--success)", warn: "var(--warn)", danger: "var(--danger)" },
      borderRadius: { input: "6px", card: "10px" },
    }}
  }
</script>
```
Global tokens + keyframes live in `globals.css` (imported in `_app`). Non-utility CSS retained in globals: phone bezel/notch, `.no-scrollbar`, `env(safe-area-inset-*)` padding, spinner/toast/rise keyframes, `prefers-reduced-motion` reset, multi-stop gradients (cycle, hero, scan banner, photo tile).

---

## 5. Portal landing (`pages/index.jsx`)

Reproduce the pasted mockup layout with navy accent:

- **Top bar:** `ISS_LOGO.png` + "ISS Asset Management" (left); help `?`, settings gear, and a `JD` avatar + "Jatin D." (right).
- **Hero:** "Welcome to ISS Asset Management Portal" + subtitle "Secure enterprise gateway for managing physical infrastructure, asset life-cycles, and operational compliance across global facilities."
- **Two cards** (`rounded-[10px]`, icon tile in navy-tint):
  - **Mobile Field App** — caption "FIXED ASSET VERIFICATION" (navy caps) — "Verify assets, capture evidence, and manage approvals on the go. Optimized for field engineers and on-site audit teams." — pills **Android**, **iOS** — whole card → `/mobile`.
  - **Desktop Back-Office** — caption "ASSET CONTROL & ADMINISTRATION" — "Manage master lists, process requests, and access full operational reports. Comprehensive dashboard for facility managers and administrators." — pills **Web Portal**, **Analytics** — whole card → `/web`.
- **Footer:** "ISS Asset Management  |  © 2024 ISS Asset Management. All rights reserved." + Privacy Policy · Terms of Service · Support.

---

## 6. Mobile app (App A) — port spec

**Shell:** `PhoneFrame` (390×844 device with bezel/notch on desktop; full-bleed `100dvh` under 520px). Each page = `Screen` → optional navy `TopBar` → scrollable `Body` → `BottomNav` or sticky `actionbar`. Bottom nav (4 tabs, on Home/Verify/Approvals/Me only): Home `/mobile` (home), Verify `/mobile/verify` (fact_check), Approvals `/mobile/approvals` (assignment_turned_in), Me `/mobile/me` (person); active = navy + 28×3px underline.

**Components (`Shell.jsx`):** PhoneFrame, TopBar `{eyebrow,title,onBack,actions}` (shows back arrow if `onBack` else `/iss-mark.png`), Avatar `{initials}`, BottomNav, StatusChip `{status}`, Screen, Body, Ring `{percent,size=76,stroke=7}` (SVG progress ring), Loading. `Icon.jsx`: inline SVG, keys `search, home, fact_check, assignment_turned_in, person, pending_actions, approval, arrow_forward, arrow_back, chevron_right, location_on, calendar_today, corporate_fare, qr_code_scanner, photo_camera, add_a_photo, add, close, check_circle, info, verified_user, history, attach_file, inventory_2, gpp_good, logout`.

**Pages:**
- **Home `/mobile`** — GET `/api/mobile/home`. TopBar (eyebrow "Asset Portal", title "Hi, {name}", search action). Navy cycle card (title, subtitle, calendar meta pill "Closes 31 Jul", Ring 38%, footer "**19** of 50 verified"). Stats row: "To verify" (31 → `/mobile/verify`), "My approvals" (3 → `/mobile/approvals`). "Continue verifying" section + "View All →"; card lists `continueVerifying` rows (mono id, StatusChip, name, location_on + customer) → `/mobile/asset/{id}`. Dark "Scan Asset Label" banner → `/mobile/verify`. BottomNav.
- **VerifyList `/mobile/verify`** — GET `/api/mobile/verify`. TopBar (title "To verify", search + Avatar "JT"). Search bar (filters id/name/serial/customer). Filter chips "All: 31/Pending/Delegated/Flagged" (navy when active). Asset cards (mono id + StatusChip; name; 2-col Serial / JN·JT; footer corporate_fare + customer) → `/mobile/asset/{id}`. Empty state. Navy FAB (qr_code_scanner, inert). BottomNav.
- **AssetDetail `/mobile/asset/[id]`** — GET `/api/mobile/assets/:id`. No TopBar/BottomNav. Navy hero (168px, floating back button, CTA add_a_photo/photo_camera + title/hint) → capture. Identity card (overlaps hero −20px; status chip, mono id, h1 name, location + due meta). Specifications card (Serial, Job/Task, Task Description, Customer full, P&L Owner, Net Book Value mono). Verification History rowlink (inert). Sticky actionbar: Delegate (inert) + Verify asset → capture. **404 branch** when id not in seed `assets` (VerifyList ids intentionally don't resolve) → "Back to list" + "Asset {id} was not found."
- **CaptureEvidence `/mobile/asset/[id]/capture`** — GET `/api/mobile/capture/:id`. TopBar (eyebrow "Verification", title "ID: {assetId}", back, info action). Photos 3-col grid (seeded 1 photo; add up to `maxPhotos`=3, min 1; each tile gradient + remove × + GPS badge; empty slots dashed). Green GPS banner (formatted fix + Singapore-time stamp from earliest photo `at`, or "Awaiting first capture"). Condition note textarea. Dashed write-once notice. Toast on success. Sticky actionbar: "Mark as verified" (fact_check; "Sealing record…" while saving; disabled unless ≥min photos) + "Cancel". Submit → POST `/api/mobile/verify/:assetId` `{photos,note,gps}`; on success toast "Asset verified. Record sealed in the audit vault." then → `/mobile/verify` after ~1400ms; error shows message ~2600ms.
- **Approvals `/mobile/approvals`** — GET `/api/mobile/approvals`. TopBar (eyebrow "Approvals Inbox", title "Asset Verification", search). Header h1 "Approvals" + navy "12 pending" chip + sub. Segmented tabs All Items/Transfers/Disposals (filters items). TransferCard (mono id + "TRANSFER" chip; title; To branch / Net book value; requester avatar+name+role; Reject/Approve → optimistic chip, POST `/api/mobile/approvals/:id/:decision`, rollback on fail). DisposalCard (mono id + optional ">S$25K" danger flag + "DISPOSAL" chip; title; description; amber policy-warning box routing Segment Director→Country CFO; footer history + submitted, attach_file + docs, "View Details →" inert). Decorative infinite-loader footer. BottomNav.
- **Me `/mobile/me`** — GET `/api/mobile/home`. TopBar (eyebrow "Asset Portal", title "Me"). Profile card (navy avatar initials, name, role "Asset Verifier"). Stats: Assigned (31) / Verified (19) — non-interactive. Session card: Cycle + Closes (prefix stripped → "31 Jul"). Sign out rowlink (inert). BottomNav.

**API (`/api/mobile/*`):** `GET /health`→`{ok:true}`; `GET /session`→`{user}`; `GET /home`→`{user,cycle,counters,continueVerifying}`; `GET /verify`→`{user,filters,assets}`; `GET /assets/:id`→`{asset}` or 404; `GET /capture/:id`→`{capture:{assetId,maxPhotos,minPhotos,gpsLabel,fix,notice}}`; `POST /verify/:id` (409 if already sealed; validate photos array & count 1–3; validate gps via isValidFix; note→string≤2000; build `Object.freeze` record `{assetId,photoCount,note,gps,capturedAt:server ISO,verifiedBy:user.name}`; 201 `{verification}`); `GET /approvals`→`{tabs,pendingCount,items}`; `POST /approvals/:id/:decision` (decision∈approve|reject else 400; store in decisions Map; `{id,decision}`).

**Seed (`lib/mobile/data.js`)** — port verbatim: `user{name:'Jatin',initials:'JT',role:'Asset Verifier'}`; `cycle{title:'H1 FY26 Asset Count',subtitle,closes:'Closes 31 Jul',percent:38,verified:19,total:50}`; `counters{toVerify:31,myApprovals:3}`; `assets` (2 full items `FS-FA-CE-03342`, `FS-FA-IT-08921` with all fields); `verifyList` (4 items `ASSET-4902-X/5120-L/3381-P/8872-Q`, ids intentionally distinct from `assets`); `verifyFilters`; `capture{assetId:'AST-8892-X',maxPhotos:3,minPhotos:1,gpsLabel,demoFix{lat:1.3021,lon:103.7681},notice}`; `approvals{pendingCount:12,items:[transfer FATRF-2605-00001, disposal FADIS-9921-0042]}`; `approvalTabs`. `store.js`: `verifications` + `decisions` Maps.

---

## 7. Web app (App B) — port spec

**Shell (`Layout.jsx`):** `.app` grid → Sidebar (92px, navy, `IssLogo` reversed + NavLinks + Help/Settings) + main (TopBar: brand "Asset Management", pathname-keyed search placeholder, bell w/ red dot, help, divider, user block name/role/navy avatar initials) + `content` region rendering the page. Sidebar `NAV` = Dash `/web`, List `/web/assets`, Reqs `/web/requests`, Reports `/web/reports`, Ops `/web/admin` (only 5; `/web/approvals` and `/web/process` reachable by URL only). `content-max` 1440px. Responsive collapses at 1280/860px.

**Components (`ui.jsx`):** StatusPill (tone map: Pending Approval→warn, Pending/Pending Process→info, Processed/Verified/Completed/ACTIVE→success, Rejected/Failed→danger, MAPPED→info, PENDING→neutral), Breadcrumb, PageHead `{title,subtitle,badge,children}`, Card, Field `{label,required,hint}`, Select (string or `{value,label}` options + chevron), Pager (windowed, size 3, prev/next, ellipses, `aria-current`), BarList `{rows,max,format,fill}`, Donut `{segments,centerValue,centerLabel,size=190,thickness=22}` (SVG stacked-arc), Loading, ErrorState. `Icons.jsx` ~45 inline SVGs. `IssLogo.jsx` (`/iss-logo-reversed.png` default, `/iss-logo.png` when `reversed=false`).

**Pages** (all fetch on mount via `useApi`; local `useState` filters/selection):
- **Dashboard `/web`** — GET `/api/web/dashboard`. Breadcrumb Corporate›Asset Control›Dashboard; PageHead "Main Dashboard" + "Export Report" (inert). 5 StatTiles (Draft 0/NEW, Pending Approval 3/Urgent red, Pending Process 3, Processed 10, Rejected 1) with tone icon swatch + optional corner tag. Split: Card "Fixed assets by category" (BarList: Cleaning Equip 148, IT Hardware 104, Machinery 71, Furniture 49, Vehicles 32) + Card "Register value" (Donut center 404 ASSETS; segments Verified 62%/In progress 16%/Not started 22% in navy/`#3a3a9e`/`#d7d7e0`; side meta "Total Net Book Value S$ 1.84M" + legend). Recent activity Card (table Request No./Type/Asset/Status pill/Current approver avatar; 4 rows; "View all records" → `/web/requests`).
- **MasterList `/web/assets`** — GET `/api/web/assets` `{customer,description,serial,page,pageSize:6}`. PageHead "Master FA List" + info pill "Pre-filtered to assets you own"; actions Transfer (disabled unless rows selected; `Transfer (n)`) + New Request → `/web/requests/new`. Filter Card (Customer/Description/Serial mono; Apply copies draft→applied, resets page; Clear). Table Card (page-scoped select-all; cols Fixed asset no. mono, Description, Serial mono, Job/Task link, Customer, NBV right 2dp; empty row; footer "Showing {from} to {to} of {total} assets" + Pager). Identity-based, page-scoped selection cleared on page/filter change.
- **RequestList `/web/requests`** — GET `/api/web/requests/meta` + `/api/web/requests` `{requestNo,type,status,page,pageSize:4}`. Breadcrumb Operations›Requests Register; PageHead "Fixed Asset Request List" + New Request. Filter Card (Request No. mono; Type/Status Selects with All-… defaults; Apply soft + Clear). Table (Request no. mono, Type link, Fixed asset no. mono, Description, Status pill, Current approver — system→italic muted else avatar+name, Actions kebab; empty row; footer + Pager).
- **NewRequest `/web/requests/new`** — GET `/api/web/requests/new/defaults`; submit POST `/api/web/requests`. Form head (title "New Request" + "Open" pill; right mini-breadcrumb). Split: left Card "Request Details" (SECTION 01) — Request Type Select (Transfer/Disposal/Acquisition/Maintenance) + Request No. readonly `FATRF-2605-00008`; row of 3 readonly (Fixed Asset No. `FA-9928-XP`, Request Date `2023-11-20`, NBV `S$ 181.71`); Description readonly; `<hr>`; "Transfer to Job No & Job Task No" search-select (jobOptions) + hint; Effective date; Remark textarea. Right: Card "Approval Preview" (chain: Tier 1 PL Owner Jonathan Wright NOW + clock note; Tier 2 Segment Director Elena Rodriguez conditional NBV>S$25k; info callout; Save as Draft inert + Submit disabled until job+effectiveDate) + navy Quota card (14/20, 70% bar). Submit → `/web/requests`.
- **Approvals `/web/approvals`** — GET `/api/web/requests/approvals`. Empty-guard. Split: left queue Card (head "Pending Approval · {n}" + Bulk Approve (n); select-all; rows clickable/keyboard `aria-selected`; cols Asset details name+SN mono, Transfer type chip, Requested by name+role, Value NBV mono). Right detail Card (head + StatusPill from `resolved`; DetailRows Request No./Fixed Asset/JNJT mono/Customer/Effective date/NBV mono; threshold alert callout; Revised JNJT Select; Comments textarea *mandatory on rejection; REJECT danger / ACCEPT REVISED soft / APPROVE TRANSFER primary; disabled once resolved; "Prototype only; not persisted"). State resets when active row changes. **UI-only, no server write.**
- **ProcessRequest `/web/process`** — GET `/api/web/requests/process-queue`. PageHead "Approved Requests" + "Pending Process" pill + Execute Batch (n) inert. Queue Card (navy header "Asset Validation Queue" + AUTO-CHECKED badge; rows pre-checked; cols Request No. mono, Type/Reason, Fixed Asset No. mono, FA Prefix, Company Group chip). 3 TemplateCards (transfer/tag/alert; tones standard/standard/override) each with **real client-side CSV export** (RFC-4180 escaping) of selected queue rows → `{template.id}-export.csv`.
- **Reports `/web/reports`** — GET `/api/web/reports` + `/api/web/requests/meta`. Breadcrumb Operations›Reports + Export Report. Title "Operational Insight Dashboard". Filter Card (Date From/To, Type/Status Selects, Run Report — static, doesn't re-query). Split: Card "Verification completion by customer" (BarList Emerson 92/Grundfos 78/Alfa Tech 64/Pacific 85, max 100, `%`, fill `#a5b4fc`) + Card "Requests by status" (StatusBar rows w/ accent dot + total pill; Processed carries green "SUCCESS RATE: 58%"; system-health callout). Recent Activity Log Card (View All + Audit Trail; table Request ID mono/Account/Service/Timestamp/Status pill/Details).
- **AdminSetup `/web/admin`** — GET `/api/web/admin`. Breadcrumb Admin/Setup; PageHead "Configuration Console" + View Logs + Deploy Changes. Approval Matrix Card (Add rule; cols Request Type/Reason/Threshold SGD mono/Tier 1–3 Approver — null→italic "Not required"/edit pencil; 4 rows). Split: Card "Verification Cycle" (banner "FY2024 Q3 Mandatory Audit" + green ACTIVE; Opens Oct 01, 2023 / Closes Dec 31, 2023; 72% bar + "18 days remaining"; dashed Schedule Next Cycle) + Card "Company Groups (FA Prefix)" (add-circle; Asset Class mono/Entity Code mono muted if PENDING/Status pill MAPPED=info PENDING=neutral; lilac callout). Footer "SYSTEM HEALTH: NOMINAL · DB SYNC: 2M AGO · ASSETCONTROL ENTERPRISE V2.4.0".

**API (`/api/web/*`):** `GET /health`→`{ok:true}`; `GET /me`→`currentUser{name:'Jatin Chandok',role:'Asset Manager',initials:'JC',edition:'Enterprise Edition'}`; `GET /dashboard`, `/reports`, `/admin` → respective seed objects; `GET /assets` (case-insensitive includes filter; response `{rows,page,pageSize,pageCount,total,showing,from,to}`, page clamped, `from=start+1` (0 if empty), `to=start+rows.length`); `GET /requests` (merge `[...submitted,...requests]`, filter id-substring + exact type/status ignoring "All …", same paged shape); `POST /requests` (require requestType+fixedAssetNo else 400; create `{id:'REQ-2024-'+(900+n+1),type,assetNo,description||'No description provided',status:'Pending Approval',approver:'Jonathan Wright',approverInitials:'JW',remark||null,effectiveDate||null,job||null}`, unshift to submitted, 201); `GET /requests/meta`→`{types,statuses}`; `GET /requests/new/defaults`→newRequestDefaults; `GET /requests/approvals`→`{pending,jnjtOptions}`; `GET /requests/process-queue`→`{items,templates}`.

**Seed (`lib/web/data.js`)** — port verbatim, deterministic (no `Math.random`): `assets` (142 = 12 handwritten + 130 generated `{id,description,serial,job,customer,nbv,category}`); `requests` (28 = 8 + 20 generated `{id,type,assetNo,description,status,approver,approverInitials,system?}`); `dashboard`, `newRequestDefaults`, `approvals`, `processQueue`, `reports`, `admin`, `requestTypes`, `requestStatuses`, `currentUser`. `store.js`: `submitted[]`.

---

## 8. Shared utilities (`lib/format.js`)

`money`, `formatFix(lat,lon)`, `formatStamp(ts)` (Asia/Singapore), `isValidFix`, `pageWindow(page,pageCount,size)`, `csvEscape` (RFC-4180). Two `useApi` hooks (mobile: `{data,error,loading}`; web: `{data,error,loading,refreshing}` with cancel guard + refresh dimming).

---

## 9. Fidelity checklist (must preserve)

- Mobile: phone frame + notch + full-bleed <520px; 4-tab bottom nav; write-once verify (409, server timestamp, frozen record); optimistic approve/reject + rollback; intentional `/verify`→asset 404 mismatch; Singapore-time stamps; Ring/spinner/toast animations.
- Web: 142/28 real totals (no empty pages); windowed pager; identity-based page-scoped selection; approvals/reports empty-guards; RFC-4180 CSV export; unified paged response shape; in-memory `submitted[]`; static reports/filters.
- Both: exact seed numbers, exact copy text, navy palette; only fonts (→Nunito Sans) and radii (→6/10/full) change.

---

## 10. Caveats & deployment (accepted)

- Tailwind CDN: brief FOUC + non-production console note.
- In-memory writes may not survive a Vercel cold start (matches "prototype, not persisted").
- Assets copied to `/public`: `ISS_LOGO.png`, `iss-mark.png`, `iss-logo.png`, `iss-logo-reversed.png`.
- Deploy target: Vercel (Next.js default; API routes = serverless functions). `npm run build` / `next start` locally.

## 11. Out of scope

Real auth, database/persistence, functional QR scan, real GPS hardware, functional inert buttons (Delegate/Save as Draft/Export/View Details/Sign out/kebabs) — remain inert exactly as in the originals.
