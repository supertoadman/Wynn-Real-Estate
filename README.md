# Wynn Real Estate

Luxury real-estate platform built with **Next.js 16 (App Router)**, **TypeScript** and **Tailwind CSS 4**, with an interactive WebGL homepage.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Other scripts: `npm run build`, `npm start`, `npm run lint`.

Copy `.env.example` to `.env.local` to set the public site URL and the CRM webhook.

## Stack

| Concern | Library |
| --- | --- |
| Framework | Next.js 16 with Cache Components (`use cache`), React 19 |
| Styling | Tailwind CSS 4 — tokens live in `src/app/globals.css` |
| Smooth scroll | Lenis, stepped from GSAP's ticker |
| Scroll choreography | GSAP + ScrollTrigger |
| Component motion | Motion (Framer Motion) |
| 3D | Three.js via `@react-three/fiber` |

## Structure

```text
src/
├── app/                  Routes, root layout, global CSS
│   ├── demo/             The full layout with sample listings (/demo)
│   └── api/leads/        POST endpoint for the consultation form
├── components/
│   ├── canvas/           WebGL scenes (client-only, dynamically imported)
│   ├── layout/           Navbar, mobile drawer, phone contact dock, footer, providers
│   ├── sections/         Homepage sections, each self-contained
│   ├── listings/         Property card, filter bar, quick view, shared state
│   └── ui/               Primitives: MagneticButton, RevealText, GlassCard…
├── data/                 Sample listings / neighborhoods (RESO-shaped)
├── hooks/                useMousePosition, useMediaQuery, useScrollProgress…
├── lib/
│   ├── api/              Listing + lead adapters (swap mock data for MLS/CRM here)
│   ├── animations.ts     Shared easing, durations and motion variants
│   ├── handoff.ts        Writes the consultation form out as a text / email
│   ├── filters.ts        Pure listing-search logic
│   ├── formatters.ts     Currency, area, address and status formatting
│   ├── site.ts           Brokerage name, contact details, licence
│   └── validation.ts     Lead-form validation (shared client + server)
└── types/                Property, Neighborhood, LeadForm, NavItem…
```

## Extending

- **MLS / IDX feed** — replace the function bodies in `src/lib/api/listings.ts` and map the response onto the `Property` type (field names already follow the RESO Data Dictionary). Add the feed's image host to `images.remotePatterns` in `next.config.ts`. Nothing above the adapter changes.
- **Listing pages** — add `src/app/listings/[slug]/page.tsx` and call `getPropertyBySlug`. `PropertyCard`, `PropertySpecs` and the formatters are reusable as-is.
- **Search results page** — `filterProperties` in `src/lib/filters.ts` is pure and works on the server or the client.
- **CRM** — set `CRM_WEBHOOK_URL`; `src/lib/api/leads.ts` forwards every validated lead as JSON.
- **New homepage section** — add a component under `components/sections/` and place it in `src/app/page.tsx`.
- **Client portal / saved homes** — add providers in `components/layout/Providers.tsx`.

## Deploying

### GitHub Pages (preview)

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which publishes the site to <https://supertoadman.github.io/Wynn-Real-Estate/>. One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

GitHub Pages only serves files, so that workflow builds a static export (`NEXT_PUBLIC_STATIC_EXPORT=true`), which differs from the normal build:

- **No lead endpoint.** `src/app/api` is removed before the build. The consultation form still works: it writes the visitor's answers into a message and opens it in their own Messages or Mail app, addressed to the broker's direct line or the office email (`src/lib/handoff.ts`). Nothing is stored or sent through a third party.
- **No Cache Components.** Next can't combine them with a static export, so `next.config.ts` enables only the `"use cache"` directive through the deprecated `experimental.useCache` flag. Re-check this when upgrading Next.
- **Photos are sized by the photo CDN** through `src/lib/image-loader.ts`, because Next's image optimizer needs a server.
- **Hidden from search engines** (`noindex`, set in `src/app/layout.tsx`) while the content is placeholder.

### A Node host

For the full site, including `POST /api/leads`, deploy the normal build (`npm run build`, then `npm start`) to any host that runs Next.js, and set the variables from `.env.example`.

## Client intake form

`public/intake/index.html` is a self-contained questionnaire for the agent, served at <https://supertoadman.github.io/Wynn-Real-Estate/intake/>. It collects everything listed under "Before launch" plus what Pennsylvania's advertising rules (49 Pa. Code §§ 35.301–35.307, the Commission's team-advertising guideline) and NAR Article 12 require the site to show. Typing is limited to facts only the agent knows; everything else is a tap.

Answers stay in the visitor's browser until the last screen, where "Send my answers" posts them to [FormSubmit](https://formsubmit.co), a third-party relay that emails them to `SEND_TO_EMAIL` (set, with `SEND_TO_PHONE`, at the top of the page's script). FormSubmit emails that address an activation link the first time a site submits; nothing is delivered until it is clicked. If a send fails, the screen offers a ready-written text or email instead.

To send one person's answers somewhere else, add the recipient after a `#` when sharing the link: `…/intake/#2155550123` or `…/intake/#you@example.com`.

## The live homepage and the demo page

The homepage (`/`) shows only what is real: the broker, her credentials, services and contact details. It has **no house photos and no listings**: a short "Homes for sale" section asks visitors to call or text her for the current list.

The stock photos are not just hidden there: none of their addresses reach the page. The service panels carry no photo data (`servicePillars`), and the listing quick view is mounted by the demo page alone.

`/demo` (<https://supertoadman.github.io/Wynn-Real-Estate/demo>) is the full layout as it will look once listings are connected: the listing grid and search, the neighborhood explorer, and photos behind the service panels. A gold strip above the menu, and a label on every card, say it is sample content. It is not linked from the site and is hidden from search engines; share the address directly.

The sample listings are set in real nearby towns (Huntingdon Valley, Abington, Jenkintown, Southampton) so the demo looks like her market, but every street, price, figure and photo is made up; the photos are Unsplash stock images of other houses. There are no sold homes among them, because she asked not to show sold homes.

When real listings are connected, move `FeaturedListings`, `MarketExplorer` and `PropertyQuickViewModal` (and the `photos` prop on `AboutWynn`, if she supplies photos for the service panels) from `app/demo/page.tsx` back into `app/page.tsx`, replace `HomesForSale` (keep its broker card), put Listings and Neighborhoods back in `primaryNav`, set `SAMPLE_DATA` to false, and delete the demo route.

## Phones

The site is built for a phone first, an iPhone in particular.

- **Hero.** On a phone the 3D model sits in the space above the headline rather than behind it. `Hero` measures that space and hands it to the scene as a `HeroStage`, so the model fits whatever the screen height, and it turns slowly by itself because there is no mouse to turn it.
- **Contact dock.** `ActionDock` is a bar at thumb height with Call, Text and Book a consultation. It shows below the hero, and hides over the broker card, the form and the footer, which offer the same things.
- **Broker card.** `HomesForSale` holds Irina's card: direct line, call, text, and "Save to your contacts", which downloads `public/irina-wynn.vcf`. That file repeats the details in `src/lib/site.ts`; change both together.
- **Edge to edge.** The viewport covers the whole screen (`viewportFit: "cover"`), so anything fixed pads itself with `env(safe-area-inset-*)`, and sections use the `gutter` utility instead of `px-5 md:px-10` to clear the notch when the phone is turned sideways.
- **Form fields are 16px** on phones. iOS zooms the page into any field with smaller text.
- **Link previews.** `src/app/opengraph-image.jpg` is the picture shown when the address is texted or posted, and `apple-icon.png` is the home-screen icon. The preview is a 1200 × 630 screenshot of the desktop hero with the buttons hidden; retake it if the hero changes.

Two things to know when editing `src/app/globals.css`:

- Restart `npm run dev` after adding or changing an `@utility`. The dev server does not pick those up on its own.
- In the glass utilities, keep `-webkit-backdrop-filter` above `backdrop-filter`. The other way round, the CSS minifier drops the unprefixed line and only Safari blurs.

## Before launch

**Real, from the broker's intake answers (November 2026):** the brokerage name, broker, license number, phones, email, office address and hours in `src/lib/site.ts`, and the services, credentials and copy in `src/data/content.ts` and the section components. Copy is limited to what she confirmed; claims she did not confirm (off-market sales, film and video marketing, sales figures, awards, testimonials) are left out.

**Still sample content, shown only on `/demo` while `SAMPLE_DATA` in `src/data/sample.ts` is true:**

- Listings in `src/data/properties.ts`. She has 4 to 10 homes for sale on Bright MLS; they need an IDX feed or manual entry, with photos she has the rights to (her listing photos are taken by a hired photographer).
- Neighborhoods and market figures in `src/data/neighborhoods.ts`. The towns are a guess: she left the towns she works in and her main county blank.
- Photography (Unsplash stock), including the service panels (`demoPillarPhotos`).

**To confirm or collect:**

- That the brokerage is licensed as exactly "Wynn Real Estate" (she says it is; 49 Pa. Code § 35.305(a) requires advertising under the licensed name). Check the Commission's license record.
- Her year of first licensure. The site says "20+" years from her "21 to 30 years" answer.
- The towns and county she works in.
- Facebook and Instagram addresses (she has both), her other language besides English and Russian, headshot and logo files (she has both), and whether she owns a domain.
- Client permission before quoting any reviews (her reviews are on Google and Facebook; she was "not sure" clients agreed to be quoted).
- Have the broker review the site, and the demo, before launch.

**Before going public:** remove the `noindex` in `src/app/layout.tsx`. On a static host the consultation form already reaches her as a text or an email written by the visitor (she asked for texts). On a Node host, connect `POST /api/leads` to something that texts her, and add rate limiting and bot protection to it.
