# One Stop Garments

Marketing site for a Kenyan garment and branding shop: apparel, vehicle wraps and street poles.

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
| `/products` | Catalogue, filterable by category |
| `/products/[slug]` | One product, with photo, price range and quote form |
| `/work` | Portfolio gallery, filterable by sector |
| `/quote` | Quote form plus instant estimate |
| `/campaign` | Campaign profile, with the PDF download |

## Where to edit

- `data/site.ts` — phone numbers, email, address, minimum order.
- `data/products.ts` — products, prices, minimums, photos.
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
