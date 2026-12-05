# NoChakkar.com

Bilingual (English / اردو) civic guide PWA that helps Pakistanis finish government paperwork themselves: official fees, document checklists, counter-by-counter steps. No agents, no wasted trips.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · MariaDB 10.11 (utf8mb4) · Prisma · Zod · self-hosted admin auth (bcrypt + signed JWT cookies)

**Hosting:** fully self-contained on an aaPanel VPS (Nginx → Node on 127.0.0.1) behind Cloudflare. No Supabase, no Vercel. See **[deploy/README-deploy.md](deploy/README-deploy.md)**.

---

## Build status

| Phase | Scope | Status |
|---|---|---|
| 1 | Directory structure, Prisma schema, `next.config.ts` (security headers + PWA), seed data | ✅ Done |
| 2 | Bilingual UI foundation (layout, Language/City contexts, Navbar, Footer), Home page with instant search + missing-search logger | ✅ Done |
| 3 | Guide page (checklist, fee box, WhatsApp share, votes, report modal) + protected `/admin` | ✅ Done |
| 4 | MariaDB + self-hosted auth + Offices Manager + aaPanel/Cloudflare deploy | ✅ Done |

---

## Directory structure

```
NoChakkar_pk/
├── next.config.ts                  security headers (CSP, HSTS, XFO…), SW/manifest headers
├── package.json · tsconfig.json · eslint.config.mjs · postcss.config.mjs · .env.example
├── ecosystem.config.cjs            PM2 app "nochakkar" (127.0.0.1:PORT)
├── deploy/
│   ├── deploy.sh                   one-shot server deploy (isolation checks, db push, seed, build, PM2)
│   ├── nginx-nochakkar.conf        reverse-proxy snippet for aaPanel
│   └── README-deploy.md
├── prisma/
│   ├── schema.prisma               MariaDB data model (utf8mb4, explicit column sizes)
│   ├── seed.ts                     idempotent seed (incl. bcrypt admin account)
│   └── data/                       cities, categories, offices, 61 bilingual guides
├── public/
│   ├── manifest.json · sw.js       PWA + offline caching (guides, search index)
│   └── icons/
└── src/
    ├── middleware.ts               verifies the signed session cookie on /admin and /api/admin
    ├── app/
    │   ├── layout.tsx              fonts, no-flash RTL boot script, providers, SW register
    │   ├── globals.css             design tokens, bilingual CSS
    │   ├── page.tsx                Home: search, city filter, category grid, request widget
    │   ├── guide/[scope]/[slug]/   Guide page: SSG + ISR, metadata, JSON-LD HowTo/FAQPage/Breadcrumb
    │   ├── offline/                offline fallback listing saved guides
    │   ├── search-index.json/      compact guide index (ISR)
    │   ├── sitemap.ts · robots.ts · not-found.tsx
    │   ├── api/
    │   │   ├── admin/login · logout  session cookie (bcrypt check, 5 failures / 15 min / IP)
    │   │   ├── admin/offices       Offices API (list, create, update, delete-if-unused)
    │   │   ├── missing-search/     zero-result logger
    │   │   ├── guide-request/      "Request a guide"
    │   │   ├── verify/             "Verified accurate by X citizens"
    │   │   └── report/             citizen fee/step corrections
    │   └── admin/
    │       ├── actions.ts          server actions (Zod-validated, audit-logged, revalidate ISR)
    │       ├── login/              email + password sign-in
    │       └── (panel)/            role-checked layout
    │           ├── page.tsx        dashboard (stats, top missing searches, stale guides)
    │           ├── guides/         Guide Manager: list · new · [id] edit, publish, Mark Verified Today
    │           ├── offices/        Offices Manager
    │           ├── reports/        Community Reports Queue
    │           └── demand/         Top Requested Guides (missing searches + requests)
    ├── components/
    │   ├── T.tsx · Icon.tsx
    │   ├── layout/   Navbar, Footer, SiteChrome, LanguageSwitcher, CitySelect
    │   ├── home/     SearchBox, CategoryBrowser, RequestGuideWidget, useSearchIndex
    │   ├── guide/    TrustHeader, VerifyButton, FeeComparison, DocumentChecklist, StepTimeline,
    │   │             GroundTips/FaqList, GuideActions (WhatsApp, report, save offline), ReportModal
    │   └── admin/    AdminNav, GuideForm, guide-form-model, OfficesManager
    ├── context/      LanguageContext, CityContext
    ├── i18n/         strings.ts (UI strings, en + ur)
    └── lib/
        ├── prisma.ts · site.ts · format.ts · constants.ts
        ├── reference.ts            cities/categories shared with the seed
        ├── search-text.ts · search-match.ts · search-types.ts · guides-data.ts
        ├── guide-data.ts           cached guide loader (tag "guides")
        ├── jsonld.ts               escaped JSON-LD builders
        ├── api.ts · validators.ts · admin-schemas.ts
        ├── rate-limit.ts · ip-hash.ts
        ├── session.ts              JWT sign/verify (jose, HS256, AUTH_SECRET) + cookie options
        ├── auth.ts                 getCurrentAdmin / requireAdmin (token + DB check)
        ├── admin-api.ts · offices.ts
        └── json.ts                 JSON-array helpers (MariaDB has no array columns)
```

## Data model at a glance

- **City / Category / Office**: reference data. Every label has `En` and `Ur` columns.
- **Guide**: one procedure at `/guide/[scopeKey]/[slug]` (`scopeKey` = `national` or a city slug). It holds the headline official fee and agent estimate, trust signals (`lastVerifiedAt`, `verifiedCount`, `verificationCycle`), sources, and an internal `editorNote`. Keyword, payment-method and source lists are JSON arrays.
  - Child tables: **GuideFee**, **GuideDocument**, **GuideStep**, **GuideTip**, **GuideFaq**.
- **VerificationVote**, **CommunityReport**, **MissingSearch**, **GuideRequest**: citizen input.
- **AdminUser** (bcrypt `passwordHash`, `sessionVersion`), **AuditLog**, **RateLimitHit** (rate limiting without Redis).

All text columns have explicit sizes (`VARCHAR(n)` / `TEXT`), and the database uses `utf8mb4_unicode_ci`, so Urdu stores correctly.
Raw IPs are never stored, only `HMAC-SHA256(ip, IP_HASH_SECRET)`. IPs are read from `cf-connecting-ip`, then `x-forwarded-for`.

---

## Local development

```bash
cp .env.example .env     # point DATABASE_URL at a local MariaDB/MySQL database (utf8mb4)
npm install
npx prisma db push
npx prisma db seed       # needs SEED_ADMIN_EMAIL + SEED_ADMIN_PASSWORD (12+ chars)
COOKIE_SECURE=false npm run dev
```

## Production

See **[deploy/README-deploy.md](deploy/README-deploy.md)**. In short: upload to `/www/wwwroot/nochakkar.com`, add `.env`, run `bash deploy/deploy.sh`, then point the aaPanel reverse proxy at the port it prints.

### Admin security

- Passwords: bcrypt (cost 12). Sessions: HS256 JWT in an `HttpOnly; Secure; SameSite=Strict` cookie, valid for 8 hours.
- Every admin page, server action and `/api/admin/*` route re-checks the account in the database, so deactivating an admin or bumping `sessionVersion` signs them out immediately.
- Sign-in is blocked for 15 minutes after 5 failed attempts from one IP. Failed and successful logins are written to the audit log.

---

## Seed data sources (checked 5 Dec 2026)

| Guide | Official fee used | Source |
|---|---|---|
| Passport renewal (national) | Rs. 9,000 normal / Rs. 15,000 urgent (36 pp, 5 yr); full table incl. 10-yr & 72 pp | dgip.gov.pk ordinary e-passport fee page & FAQ |
| Vehicle transfer (Islamabad) | Rs. 2,750 / 5,500 / 11,000 by engine size; EV & motorcycle rates | ICT notification of 11 Apr 2025; ictadministration.gov.pk procedure |
| Police character certificate (Lahore) | Rs. 500 (PKM page lists Rs. 300; flagged in `editorNote`) | pkm.punjab.gov.pk; recent reports |
| Domicile & PRC (Karachi) | Rs. 200 NBP challan | commissionerkarachi.gos.pk; E-Domicile portal launched 17 Nov 2026 |

Agent rates are **community estimates**, labelled as such in each guide's fee note. Seeded guides start with `verifiedCount = 0`. Citizens build that count; it isn't invented.
