# Buildwell website: project plan

**Status:** APPROVED and locked on 2026-12-07.
Next: the user shares reference sites, then types `START BUILD`. No code is written before that.

> Everything about Buildwell (company, stats, projects, testimonials, people, rates, contact details) is **DEMO CONTENT**.
> Buildwell is a fictional brand.

## Context
Buildwell is a fictional construction brand. This site is a live, working demo used to pitch a real builder client.
Discovery (Phase 1) and the summary (Phase 2, APPROVED) are done, and all of Phase 3 (steps 3.1 to 3.12) is decided.
Late change: the build happens **today in one day**. Heavier work waits for future real projects.
Code starts only when the user types `START BUILD`.
Repo: `lunarloop-in/buildwell` (`main`). It is a stock Next.js 16.5 / React 19.3 / Tailwind 4.3 / TypeScript starter in `app/`.

## 1. Project summary
Buildwell, DEMO profile:
- HQ in Pune
- Founded 2001 (25 yrs)
- 200+ projects, 20M+ sq ft built
- 700+ staff
- 5 cities: Pune, Mumbai, Bengaluru, Hyderabad, Ahmedabad
- Sectors: commercial (lead), industrial, residential

The site:
- Look: premium architectural, light theme ("Stone & Ink"), with rich but restrained motion.
- Main action: **Book a site visit**.
- Language and locale: English only, India (₹, sq ft, +91).
- Hosting: Vercel free subdomain, `noindex`.

## 2. Goals and success metrics
- **Pitch-first.** Primary: a working site-visit booking. Secondary: quote, estimator, brochure, vendor registration.
- **Success means:**
  - live end-to-end demo: a booking appears in /admin within a minute
  - all forms work
  - Lighthouse ≥90 on mobile
  - no broken links or placeholder text

## 3. Audience and journeys
- **Corporate client (main):** Home → Commercial → project → Book a visit (or Estimator → Book a visit, prefilled).
- **Industrial client or developer:** Projects (Industrial filter) → detail → Process & Quality → Quote or brochure.
- **Vendor or subcontractor:** Vendors link (header or footer) → registration → confirmation.

## 4. Sitemap and page sections
- **Header:** Logo · About · Services ▾ · Projects · Process & Quality · Estimator · [Book a site visit]
- **Footer:** links, Vendors, contact block, legal
- **Mobile:** full-screen menu + sticky "Book a site visit" bar

| Route | Sections |
|---|---|
| `/` | Hero + CTA → stats (rendered on the server, then counted up) → 3 sectors → 3 featured projects → why Buildwell (4) → process → estimator teaser → testimonials → commitments → final CTA |
| `/about` | Hero → timeline 2001→today → numbers → mission and values → leadership (4, monogram cards) → commitments → CTA |
| `/services` | Hero → 3 sectors → 8 capabilities → process snippet → CTA |
| `/services/[sector]` ×3 | Hero → overview → what we build → capabilities → related projects → testimonial → CTA |
| `/projects` | Filters (sector, status, city) → grid → CTA |
| `/projects/[slug]` ×6 | Hero + key facts → challenge, solution, scope → gallery and lightbox → testimonial → related → CTA |
| `/process-quality` | 8-step timeline → quality → safety → green → warranty → CTA |
| `/estimator` | Inputs (sector, type, area, spec, city) → ₹ range + disclaimer → Book (prefilled) |
| `/book-a-visit` | Tabs: Site visit (2 steps) / Quote → what happens next → contact side panel |
| `/contact` | HQ details + map embed (area level) → 5 office cards → short form |
| `/vendors` | Why partner → categories → registration form → next steps |
| `/privacy`, `/terms` (with estimator disclaimer), 404 | Legal and error pages |
| `/admin` (login, not in navigation) | Enquiries table (filter by type and status) → detail → status update → CSV export |

Brochure: a gated pop-up, opened from the CTAs. It collects details, then downloads a plain PDF.

## 5. Content plan (all DEMO, approved in Phase 2)
- Claude writes all copy during the build, reviewed at each block checkpoint.
- Tone: confident, professional, plain Indian business English. No hype words.
- **Projects:**
  - Skyline One Business Park (Kharadi)
  - Meridian Square (Thane)
  - Aurelia Grand Hotel (Bengaluru, ongoing)
  - Chakan Logistics Hub
  - Vertex Precision Plant (Sanand)
  - Greenfield Residences (Gachibowli, ongoing)
- 3 testimonials from fictional companies (name-checked against real firms).
- Leadership: 4 name, role and monogram cards (no faces).
- Estimator rates, DEMO and indicative, in ₹ per sq ft:
  - base: Commercial 3,200–5,500, Industrial 1,800–3,200, Residential 2,600–4,500
  - spec multiplier: Standard 1.0 / Premium 1.25 / Luxury 1.6
  - city multiplier: Mumbai 1.15, Bengaluru 1.05, Pune 1.0, Hyderabad 0.98, Ahmedabad 0.95
- Contact details: placeholders such as `+91 00000 00000`. No real phone, email or address.
- **Images:** stock + AI.
  - Stock (Unsplash/Pexels, sources logged): site, people and machinery.
  - AI: hero render and consistent per-project exterior sets.
  - One colour treatment across all images.

## 6. Design direction: "Stone & Ink"
- **Colours:** stone white, ink navy, brass or bronze accent (contrast checked for AA).
- **Type:** Fraunces (display serif) + Manrope (body), via `next/font`.
- **Layout:** large architectural imagery, generous whitespace, hairline rules.
- **Motion:** image wipe reveals, scroll reveals, counters, parallax hero, using the Motion library + Lenis.
  `prefers-reduced-motion` is respected. Page transitions are deferred.
- Inspiration links, when shared, may fine-tune it.

## 7. Features (for today)
- **Building today:** everything in the sitemap; estimator → booking prefill; all 5 forms → Supabase;
  /admin (login, table, status, CSV); portfolio filters + lightbox; motion set; gated plain-PDF brochure;
  SEO setup; `noindex`; legal pages; Vercel Analytics; map embed; keep-alive cron.
- **Deferred to real projects:** Google Sheet copy, file uploads, CMS, email alerts, page transitions,
  designed brochure, before/after, video hero, WhatsApp, progress tracker, dark mode.

## 8. Forms and enquiries
| Form | Fields (* = required) |
|---|---|
| Site visit, 2 steps | (1) sector*, type, city*, area, built-up sq ft, budget band*, timeline; (2) date* (≥2 working days ahead), slot*, name*, company*, phone* (+91, 10 digits), email*, message, consent* |
| Quote | Visit fields minus date and slot, + scope (multi). No upload today |
| Contact | Name*, phone or email*, message* |
| Vendor | Company*, contact*, phone*, email*, category*, cities, years, GSTIN (optional, format checked) |
| Brochure | Name*, phone*, company, email → instant PDF |

- **Validation:** shared zod schemas, checked in the browser and in Server Actions.
- **Spam protection:** honeypot + simple per-IP rate limit.
- **Storage:** one Supabase table `enquiries`, with columns `id, ref, type, status, payload jsonb, created_at`.
  - Inserts happen on the server with the service key.
  - Row Level Security (RLS) means the public cannot read or write directly.
  - Admin reads require a Supabase Auth session.
- **Confirmation:** success panel with reference `BW-2026-NNNN`, next steps, "reply within 1 working day".

## 9. Tech stack, hosting and CMS
- Next.js 16.5 App Router, React 19, Tailwind 4, TypeScript.
- **Read `node_modules/next/dist/docs/` first** (AGENTS.md: breaking changes).
- New dependencies: `@supabase/supabase-js`, `@supabase/ssr`, `zod`, `motion`, `lenis`, an icon set.
- Supabase (free): Postgres + Auth (one admin user).
- Vercel Hobby: daily cron hits `/api/keepalive` so Supabase doesn't pause.
- Content lives in typed files under `content/`. No CMS today.
- **Planned structure:**
  - `app/` routes as in section 4, plus `app/sitemap.ts`, `app/robots.ts` and `app/api/keepalive/route.ts`
  - `content/`: `site.ts`, `projects.ts`, `sectors.ts`, `services.ts`, `testimonials.ts`, `leadership.ts`, `process.ts`, `estimator.ts`
  - `components/`: `layout/` (Header, Footer, MobileMenu, StickyCta), `motion/` (Reveal, Counter, Parallax),
    `forms/` (BookingWizard, QuoteForm, ContactForm, VendorForm, BrochureModal), `estimator/`, `projects/` (Filters, Gallery)
  - `lib/`: `supabase/server.ts`, `validation.ts`, `ref.ts`, `estimator.ts`
  - `vercel.json` for the cron
  - `.env.local`: Supabase keys and `SITE_NOINDEX=true`

## 10. SEO, performance, accessibility, analytics
- **SEO:**
  - city + service titles and descriptions per page
  - JSON-LD structured data (GeneralContractor and project schema)
  - sitemap and OG images
  - robots `noindex` while `SITE_NOINDEX=true`
- **Performance:** Lighthouse ≥90 mobile, LCP <2.5s, CLS <0.1, AVIF/WebP via `next/image`, lazy galleries.
- **Accessibility:** WCAG 2.2 AA, keyboard support, labelled fields with clear errors, reduced motion.
- **Analytics:** Vercel Analytics page views. Per-form counts shown in /admin.

## 11. Build roadmap: today, 4 blocks, review after each
1. **Foundation + Home:**
   - read the Next docs; install dependencies
   - colours, fonts and layout tokens; header, footer, mobile menu, sticky CTA; motion building blocks
   - content files; Home page
   - Review: Home look and tone
2. **Inner pages + Projects:**
   - About, Services + 3 sectors, Process & Quality
   - Projects + 6 details, gallery
   - images (stock + AI)
   - Review: pages and images
3. **Forms + estimator + admin:**
   - Supabase table and RLS
   - 5 forms with Server Actions
   - estimator + prefill
   - /admin login, table, CSV
   - Review: submit test enquiries and see them in admin
4. **SEO + testing + deploy:**
   - metadata, JSON-LD, sitemap, robots, legal pages, 404
   - keep-alive cron
   - Lighthouse and accessibility pass
   - Vercel deploy and live smoke test
   - Review: final sign-off

## 12. Risks, dependencies, open items
1. One-day scope. Fallback: switch forms to a Google Sheet via Apps Script if Supabase blocks.
2. Accounts needed at the start: Supabase project + Vercel connected to the GitHub repo.
3. Next 16.5 breaking changes. Read the bundled docs before coding.
4. Supabase pausing. Keep-alive cron, plus open the site before the pitch.
5. Name clashes. No real contact data; name-check the demo companies.
6. Image licences. Only Unsplash/Pexels; sources logged; no real brands visible.
   AI images use the user's image-tool credits.
7. Real data from strangers. `noindex`, link shared only with the client, insert-only access, login-protected admin.
8. The Vercel Hobby plan is for non-commercial use. User to confirm it's fine for a pitch.
9. Inspiration links are pending. They may fine-tune the design.

## 13. Decision log
| Step | Decision |
|---|---|
| 3.1 | A, pitch-first goals and success metrics |
| 3.2 | A, three visitor types and journeys |
| 3.3 | A, focused ~20-page sitemap |
| 3.4 | A, conversion-led Home; other pages per the table |
| 3.5 | A, DEMO copy written during the build, reviewed at checkpoints |
| 3.6 | A, Stone & Ink (page transitions deferred by 3.11) |
| 3.7 | A, forms-first; revised by 3.11 to today's list |
| 3.8 | A, 2-step booking; uploads deferred by 3.11 |
| 3.9 | A, Next.js + Supabase; Sheet copy deferred by 3.11 |
| 3.10 | A, SEO-ready + `noindex`, Lighthouse 90, WCAG 2.2 AA |
| 3.11 | Built today: one-day core + admin, 4 blocks (user changed from 1 week to today) |
| 3.12 | Risk table accepted; images B = stock + AI; leadership = monogram cards |

## 14. Resources still needed from the user
- At the start: a Supabase account and project, Vercel connected to `lunarloop-in/buildwell`.
- Before START BUILD: reference and inspiration sites (the user will share them next).
- The AI image tool to use: Higgsfield, Canva or Adobe Firefly are connected, and each uses your credits.
- Confirmation that the Vercel Hobby plan is fine for this pitch.

## Verification
- `npm run lint` and `npm run build` pass.
- Run `npm run dev` and click through every route in section 4 on desktop and mobile widths; no placeholders or broken links.
- Submit each of the 5 forms:
  - a row appears in Supabase and in /admin
  - the reference number shows
  - CSV export works
  - honeypot and rate limit block spam
- Estimator: results are correct for the sample inputs, and its values carry into the booking form.
- Lighthouse on mobile (Home and one project page): ≥90. Accessibility check passes; keyboard-only run-through; reduced motion respected.
- Robots / `noindex` is present on the deployed site; `/admin` redirects when not logged in.
- Deploy to Vercel, then repeat the smoke test on the live URL; the cron calls `/api/keepalive`.
