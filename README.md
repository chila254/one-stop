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
| `/careers` | Open roles and how to apply |

The catalogue has 19 lines across Corporate, Safety, Uniforms and Political. Design and branding are available on request; signage, vehicle wraps and street poles are not offered.

## Quote basket

- **Quote basket** — “+ Quote” on any product card or campaign row adds a line; the header basket button opens a drawer with per-line quantities. The basket persists in `localStorage` (`components/quote-basket.tsx`, state helpers in `lib/quote-options.ts`).
- **Structured quote fields** — each line asks for quantity, size breakdown (apparel), garment colours, and print placement/coverage; the quote as a whole asks for delivery county (all 47, or workshop collection) and a needed-by date. Everything lands in the WhatsApp message (`components/quote-line-fields.tsx`, `components/quote-form.tsx`).

## Where to edit

- `data/site.ts` — phone numbers, email, address, location and map links, campaign profile PDF.
- `data/products.ts` — products, descriptions, photos.
- `data/services.ts` — services and sectors.
- `data/work.ts` — portfolio items.
- `app/globals.css` — colour tokens for light and dark, type and motion.
- `components/` — header, footer, forms, theme toggle, gallery, analytics.

Photos live in `public/products/`, `public/work/` and `public/downloads/`.

## Artwork uploads

The quote form sends the file to Vercel Blob, then puts the link in the WhatsApp message.

- `app/api/artwork-upload/route.ts` — checks the file type and the 25 MB limit before it allows an upload.
- `lib/artwork-upload.ts` — browser side.

## Deploy on Vercel

1. Push the repository to GitHub.
2. On vercel.com: **Add New → Project**, pick the repo, press **Deploy**.
3. Open **Storage → Create → Blob** and connect the store. Vercel adds `BLOB_READ_WRITE_TOKEN`.
4. **Deployments → Redeploy**, so the site can read the new token.

Optional: set `NEXT_PUBLIC_GA_ID` in **Settings → Environment Variables** to turn on Google Analytics.
