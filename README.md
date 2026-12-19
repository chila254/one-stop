# One Stop Garments

Marketing site for a Kenyan garment maker: corporate, safety, uniform and political apparel.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Pages

| Path | What it does |
| --- | --- |
| `/` | Home: sectors, featured products, recent work, process |
| `/products` | Catalogue with search and name sorting |
| `/products/[slug]` | One product, with photo, details and quote form |
| `/work` | Portfolio gallery, filterable by sector; each job can be added to the quote basket as a kit |
| `/quote` | Quote form (WhatsApp) |
| `/campaign` | Campaign kit list, profile PDF download, production timeline and quote |
| `/careers` | Open roles from the database, or the no-openings message when none are published |
| `/admin` | Admin only: add, edit, hide and delete roles, change page text and upload artwork |

The catalogue has 19 lines across Corporate, Safety, Uniforms and Political. Design and branding are available on request; signage, vehicle wraps and street poles are not offered.

## Quote basket

- **Quote basket** — “+ Quote” on any product card or campaign row adds a line; the header basket button opens a drawer with per-line quantities. The basket persists in `localStorage` (`components/quote-basket.tsx`, state helpers in `lib/quote-options.ts`).
- **Structured quote fields** — each line asks for quantity, size breakdown (apparel), garment colours, and print placement/coverage; the quote as a whole asks for delivery county (all 47, or workshop collection) and a needed-by date. Everything lands in the WhatsApp message (`components/quote-line-fields.tsx`, `components/quote-form.tsx`).

## Careers database and admin

The careers page reads from a Postgres database through Prisma. Only the admin can change it.

### Set it up locally

1. Copy `.env.example` to `.env` and fill in the values.
2. Start a local Prisma Postgres server: `npx prisma dev -d`. It prints a `DATABASE_URL`; paste that into `.env` (the port can change, so check the output).
3. Apply the schema and add the first roles: `npm run db:migrate` then `npm run db:seed`.
4. Run `npm run dev` and open `/admin/login`. Sign in with `ADMIN_USERNAME` and `ADMIN_PASSWORD`.

### Admin area

- `/admin` lists every role with a **Published** / **Hidden** label. Add, edit or delete roles, and edit the page introduction, the no-openings title and message, and the header artwork.
- Published roles appear on `/careers` straight away. Unpublished roles stay in the admin list only.
- When no role is published, `/careers` shows the no-openings title and message from the database (default: “No open roles right now.”).
- Changes apply on save; the public careers cache is cleared for you.
- Artwork uploads go to Vercel Blob under `careers/` (PNG, JPG or WebP, up to 8 MB). You can also paste an image link.
- Access is guarded in two places: `proxy.ts` checks the signed session cookie before `/admin` and `/api/admin` requests, and every admin page, server action and upload route checks again. `/admin` and `/api/` are also blocked in `robots.txt`.

Environment variables:

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string (local Prisma dev server, Prisma Postgres, Neon, etc.) |
| `ADMIN_USERNAME` | Admin login name |
| `ADMIN_PASSWORD` | Admin login password (use a strong one) |
| `AUTH_SECRET` | Long random string that signs the admin session cookie |
| `BLOB_READ_WRITE_TOKEN` | Needed only for artwork uploads (Vercel adds it when a Blob store is connected) |

Database commands: `npm run db:migrate` (`prisma migrate deploy`), `npm run db:seed`, `npm run db:studio`. After changing `prisma/schema.prisma`, run `npx prisma migrate dev --name <change>` locally.

## Where to edit

- `data/site.ts` — phone numbers, email, address, location and map links, campaign profile PDF.
- `data/products.ts` — products, descriptions, photos.
- `data/services.ts` — services and sectors.
- `data/work.ts` — portfolio items.
- `prisma/schema.prisma` — careers models; `prisma/seed.ts` — first roles and page text.
- `app/globals.css` — colour tokens for light and dark, type and motion.
- `components/` — header, footer, forms, theme toggle, gallery, analytics.

Photos live in `public/products/`, `public/work/` and `public/downloads/`.

## Artwork uploads

The quote form sends the file to Vercel Blob, then puts the link in the WhatsApp message.

- `app/api/artwork-upload/route.ts` — checks the file type and the 25 MB limit before it allows an upload.
- `lib/artwork-upload.ts` — browser side.

## Deploy on Vercel

1. Create a Postgres database (for example Prisma Postgres or Neon) and copy its connection string.
2. Push the repository to GitHub.
3. On vercel.com: **Add New → Project**, pick the repo, press **Deploy**.
4. In **Settings → Environment Variables**, add `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `AUTH_SECRET`. Use a strong password and a long random secret.
5. Open **Storage → Create → Blob** and connect the store. Vercel adds `BLOB_READ_WRITE_TOKEN`.
6. From your machine, with the production `DATABASE_URL` in `.env`, run `npm run db:migrate` and then `npm run db:seed` once.
7. **Deployments → Redeploy**, so the site can read the new environment variables.

Optional: set `NEXT_PUBLIC_GA_ID` in **Settings → Environment Variables** to turn on Google Analytics.
