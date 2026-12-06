# Buildwell: construction company website (demo)

A multi-page marketing site for **Buildwell**, a fictional construction contractor based in Pune. It has working lead forms, a cost estimator and a small admin dashboard for enquiries.

> **Demo content.** Buildwell, its projects, clients, people, testimonials and figures are invented. Phone numbers and emails are placeholders. Photos are from Unsplash (see `public/images/CREDITS.md`).

## Tech

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, Server Actions)
- [Tailwind CSS 4](https://tailwindcss.com) with design tokens in `app/globals.css`
- [Framer Motion](https://motion.dev) for scroll reveals, count-ups, page transitions and UI motion
- [Zod](https://zod.dev) for form validation, shared by the browser and the server
- [Lucide](https://lucide.dev) icons, Vercel Analytics
- Optional [Supabase](https://supabase.com) for storing enquiries

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
cp .env.example .env.local   # optional for local development
npm run dev
```

Open <http://localhost:3000>.

| Command         | What it does                       |
| --------------- | ---------------------------------- |
| `npm run dev`   | Start the development server       |
| `npm run build` | Create a production build          |
| `npm start`     | Serve the production build         |
| `npm run lint`  | Run ESLint                         |

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, stats, sectors, featured projects, process, estimator teaser, testimonials |
| `/about` | Story, timeline, values, leadership, commitments |
| `/services`, `/services/[sector]` | Services overview and the commercial, industrial and residential pages |
| `/projects`, `/projects/[slug]` | Filterable portfolio (sector, status, city) and case studies with a gallery lightbox |
| `/process-quality` | Eight-step process, quality, safety, sustainability, warranty |
| `/estimator` | Indicative cost and timeline calculator that hands its values to the booking form |
| `/book-a-visit` | Two-step site-visit booking and a quote request (tabs; `?tab=quote` opens the quote) |
| `/contact` | Contact details, map, offices, short contact form |
| `/vendors` | Vendor and subcontractor registration |
| `/brochure` | Short lead form that opens a printable company profile (save as PDF) |
| `/privacy`, `/terms` | Legal pages, including the estimator disclaimer |
| `/admin` | Password-protected enquiries dashboard with status updates and CSV export |

## Forms and enquiries

All five forms (site visit, quote, contact, vendor, brochure) post to Server Actions in `app/actions.ts`:

1. Fields are validated in the browser with the same Zod schemas the server uses (`lib/validation.ts`).
2. The server validates again, checks a hidden honeypot field and applies a simple per-IP rate limit.
3. The enquiry is saved and the visitor sees a success panel with a reference such as `BW-2026-1001`.

**Storage** (`lib/enquiries.ts`):

- If `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, enquiries go to a Supabase table.
- Otherwise they are written to `.data/enquiries.json`. This is fine for local development. On Vercel, the file store uses a temporary folder that is **not persistent**, so use Supabase there.

### Setting up Supabase

1. Create a Supabase project.
2. Open the SQL editor and run `supabase/schema.sql`. It creates the `enquiries` table with Row Level Security on and no public policies.
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` (and to your Vercel project). The service key is used only on the server.

## Admin dashboard

Go to `/admin` and sign in with `ADMIN_PASSWORD`. In development the password defaults to `buildwell` when the variable is not set. In production the dashboard stays locked until you set it.

From the dashboard you can:

- filter enquiries by type and status
- open all the fields for an enquiry
- change its status
- export the current view as CSV

## Environment variables

See `.env.example`.

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public URL, used in metadata and the sitemap |
| `SITE_NOINDEX` | No | Defaults to noindex. Set to `false` only for a real launch |
| `ADMIN_PASSWORD` | In production | Password for `/admin` |
| `ADMIN_SECRET` | No | Separate secret for signing the admin cookie |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | For persistent storage | See above |
| `CRON_SECRET` | No | When set, `/api/keepalive` requires it (Vercel sends it automatically) |

## Deploying to Vercel

1. Import the repository into Vercel.
2. Add the environment variables above.
3. Deploy. `vercel.json` schedules a daily call to `/api/keepalive` so a free Supabase project is not paused.

The site stays out of search engines (robots `noindex`) until `SITE_NOINDEX=false`.

## Project structure

```
app/
  (site)/            Public pages, sharing the header, footer and page transition
  admin/             Enquiries dashboard and CSV export
  api/keepalive/     Cron endpoint
  actions.ts         Server Actions for forms and admin
components/
  layout/            Header, Footer, CTA band, mobile CTA bar
  sections/          Page hero, project card, stats, testimonials, FAQ, legal layout
  forms/             Form kit (fields, validation hook, success panel) and the forms
  projects/          Portfolio filters and gallery lightbox
  estimator/         Cost estimator
  motion/            Reveal, counter and parallax helpers
  ui/                Logo, buttons, icons
content/             Typed demo content: site, sectors, projects, company
lib/                 Validation, estimator, storage, auth, rate limit, formatting
public/images/       Photography (Unsplash, see CREDITS.md)
supabase/schema.sql  Database table for enquiries
```

To edit copy, numbers, projects or people, change the files in `content/`. The pages update automatically.

## Accessibility and motion

- The site is keyboard navigable, has a skip link and visible focus styles.
- Form fields have labels and their errors are announced to screen readers.
- All animation respects the visitor's reduced-motion setting.
- Stats render their real values on the server and only count up in the browser.
