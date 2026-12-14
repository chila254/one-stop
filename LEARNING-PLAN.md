# Onestop Promo Garments — 2 Week Build & Learn Plan

Each session = one focused chunk of the real website + the theory behind it.
Nothing here is busywork: every day ends with a page you can open in the browser.

## Ground rules

- One small piece per session. If a day feels rushed, we split it.
- After each session you get: what we built, what the code does line by line,
  and one small exercise to try on your own.
- Run `npm run dev` and open http://localhost:3000 to see the result live.

---

## Week 1 — The language and the frame

### Day 1 — Foundations ✅ (done)
- Project set up: Next.js 16 + TypeScript + Tailwind CSS v4.
- Design tokens (colours, font) in `app/globals.css`.
- `app/layout.tsx`, `components/site-header.tsx`, `components/site-footer.tsx`.
- Typed product catalogue in `data/products.ts`.
- Home page: hero, stats, services, product grid, why-us, contact.
- **Learn:** what a component is, JSX, `type` vs `interface`, optional fields,
  arrays and `map`, Tailwind utility classes, how `@theme` tokens create utilities.

### Day 2 — TypeScript, properly ✅ (done)
- Split data into `data/services.ts` and add company info in `data/site.ts`.
- Write helpers: `formatPrice`, `filterByCategory`, `getProductById`.
- **Learn:** primitives, `string | number | undefined`, union types, `Record<>`,
  function parameter and return types, `type` narrowing, `as const`, arrays of objects,
  and reading TypeScript errors instead of fearing them.

### Day 3 — Routing and pages
- Create a real `/services` page (`app/services/page.tsx`) with the corporate
  and political sections expanded.
- Replace header anchors with Next `<Link>` and a shared nav config.
- **Learn:** App Router file conventions, route segments, `layout.tsx` nesting,
  `metadata`, server components by default, `<Link>` vs `<a>`.

### Day 4 — Dynamic routes
- `/services/[slug]` for each service, `/products` listing page.
- **Learn:** dynamic segments, `params` typing, `generateStaticParams`,
  `notFound()`, generating pages from data.

### Day 5 — CSS layout, for real
- Rebuild the product grid and hero layout, understanding every class.
- **Learn:** box model, Flexbox vs Grid, `gap`, alignment, `minmax`/`auto-fit`,
  responsive breakpoints (`sm: md: lg:`), mobile-first thinking, `clamp()`.

### Day 6 — Design systems in CSS
- Refine spacing scale, headings, section rhythm, buttons.
- **Learn:** CSS custom properties, `@layer base/components/utilities`,
  specificity, when to use a CSS Module instead of Tailwind,
  accessibility basics (contrast, focus states, `sr-only`).

### Day 7 — Components and props
- Extract `Button`, `SectionHeading`, `Badge`, `StatCard`.
- **Learn:** props typing with `type`, `children: React.ReactNode`,
  optional props with defaults, composition, keeping components small and dumb.

---

## Week 2 — Interaction, data and shipping

### Day 8 — Interactivity
- Mobile menu, scroll-aware header.
- **Learn:** the server/client boundary, `"use client"`, `useState`, event
  handlers, why you cannot use state in a server component.

### Day 9 — Forms
- Contact page with a quote-request form.
- **Learn:** controlled inputs, `onChange`, typing form state, validation,
  error messages, preventing bad submissions.

### Day 10 — Sending the form somewhere
- Wire the form to a server action and a transactional email provider.
- **Learn:** server actions, `async` functions on the server, environment
  variables and `.env.local`, handling success/failure states.
- (We will research and pick an email provider this day.)

### Day 11 — Real content and images
- Build a `/gallery` page with project photos, use the assets in your
  Downloads folder.
- **Learn:** `next/image`, sizing and `sizes`, lazy loading, alt text,
  a simple lightbox client component, image performance.

### Day 12 — Async server components
- Move content into files and load it asynchronously; add loading and error UI.
- **Learn:** `async` components, `await` in server components, `Suspense`,
  `loading.tsx`, `error.tsx`, data shapes and runtime validation.

### Day 13 — SEO, metadata and speed
- Per-page metadata, Open Graph image, sitemap, robots.
- **Learn:** the Metadata API, `sitemap.ts`, `robots.ts`, semantic HTML,
  Core Web Vitals and how to actually measure a Lighthouse score.

### Day 14 — Deploy
- Ship to a host, set environment variables, connect the domain, final QA.
- **Learn:** build vs dev, production env vars, hosting basics, DNS at a high
  level, and a checklist for launching a client site.

---

## After the 14 days (optional)

- Blog / news section (MDX).
- Admin-editable products via a CMS.
- WhatsApp click-to-chat and quote calculator.
- Analytics and a simple lead dashboard.

## Commands you will use

```bash
npm run dev      # start the dev server at localhost:3000
npm run build    # production build (catches real errors)
npm run lint     # ESLint
npx tsc --noEmit # type check only
```
