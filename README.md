# Action Renovations LLC — Website

Marketing site for Action Renovations LLC, built with [Astro](https://astro.build) and deployed to
[Cloudflare Pages](https://pages.cloudflare.com/). Quote requests go straight to
Housecall Pro through its embedded Lead Form.

**Live:** [actionrenovations.net](https://actionrenovations.net).
[actionrenos.com](https://actionrenos.com) redirects there. Cloudflare's own address is
[action-renovations.pages.dev](https://action-renovations.pages.dev).

## Documentation

| Read this | For |
| --- | --- |
| [Visual guide](https://bstef.com/action-renovations/) | A one-page overview of the journeys, stack and design. Source: `docs/index.html`, served by GitHub Pages from `docs/` on `main`. |
| [Tech stack](docs/tech-stack.md) | Every tool and outside service, what it does, and where it is set up. |
| [How it works](docs/how-it-works.md) | Diagrams: how pages, quote requests, bookings, analytics and publishing flow. |
| [Design system](docs/design-system.md) | Colors, type, buttons, cards, page layout and wording rules. |
| This README | Setup, page-by-page notes, known gotchas and deploying. |

## Stack

Astro 7 + Tailwind CSS 3, hosted on Cloudflare Pages, with Housecall Pro handling quote requests, booking,
chat, reviews and customer login. Every page is built to static HTML; the site has no server code of its own
and needs no Cloudflare adapter. Versions and the full
list of services are in [docs/tech-stack.md](docs/tech-stack.md).

## Pages

| Route | Notes |
| --- | --- |
| `/` | Home — hero, financing banner, services grid, area/stats, contact strip. |
| `/about` | About Us. |
| `/services` | All 10 services, also reachable via the header's Services dropdown. |
| `/services/[slug]` | One page per service (`src/data/services.ts` → `services` array drives this). |
| `/service-area` | Town list + interactive Leaflet map (see below). |
| `/our-work` | One representative photo per service category — not real job case studies yet. Ends with a "Read Our Reviews" banner linking to `/reviews`. |
| `/reviews` | Embeds the real Housecall Pro reviews widget (iframe) in a card styled to match the site, plus a "Leave Us a Google Review" button (`companyInfo.googleReviewUrl`, the Business Profile's "Ask for reviews" link). |
| `/social` | "Follow Us" — Facebook, Instagram, and Google Business Profile cards, an embedded Facebook Page Plugin timeline, and an embedded Instagram profile with recent posts side by side on wide screens (both plain iframes, no SDK; a short script asks Facebook for the width available so it is not cut off on phones; the Instagram box resizes to the height the embed reports, and the account has to stay public). Accounts live in `socialLinks` in `src/data/services.ts`. |
| `/financing` | HFS Financial partnership page (see below). |
| `/contact` | Contact info, a "prefer to book instantly?" Book Online callout, and the lead form. |
| `/privacy-policy`, `/terms-of-use` | Legal pages. Both use `src/components/LegalPage.astro`, which holds their shared effective date: update it whenever either page's wording changes. |
| `/thank-you` | Shown after a quote request is sent; not indexed or in the sitemap. |

## Navigation

The header has two hover dropdowns (desktop) / `<details>` accordions (mobile), both driving
directly off `src/data/services.ts` so they can't drift out of sync with the actual pages:

- **Services** → all 10 service pages, plus "View All Services".
- **Our Work** → `/our-work` ("Services Gallery"), `/reviews` ("Customer Reviews"), and `/social`
  ("Follow Us"). Reviews and Social were folded in here rather than added as their own top-level nav
  items — see the breakpoint note below.

The dropdowns open on hover and on keyboard focus. The mobile menu scrolls by itself, because the header is sticky
and the open menu can be taller than a phone screen.

Write internal links with a trailing slash (`/about/`); without it, Cloudflare adds a redirect.

Every link in both dropdowns is a real `<a>` in the static HTML of every page, one crawl-hop from
anywhere — deliberate for SEO.

**Desktop nav breakpoint is `xl` (1280px), not `lg` (1024px).** With the full item set (Home,
About Us, Services▾, Service Area, Our Work▾, Financing, Contact Us) plus the logo and CTA button,
1024px is too narrow — the nav visibly wraps onto two lines. Below 1280px it now shows the mobile
hamburger menu instead. If you add another top-level nav item, re-check this at exactly 1024px and
1280px before assuming it fits.

## Local development

```bash
npm install
npm run dev
```

No secrets or environment settings are needed. The quote form on a local copy
is the real one: submitting it creates a real lead in Housecall Pro.

Before pushing, run:

```bash
npm run check
npm run build
npm run preview
```

`check` finds type mistakes, `build` writes the finished pages to `dist/`, and `preview` serves them the way
Cloudflare does. Node 22.23.4 or newer is needed; Cloudflare reads the version from `.node-version`.

## Lead pipeline

### 1. Website → Housecall Pro Lead Form

The quote form on `/contact` and every service page is Housecall Pro's own
[Lead Form](https://help.housecallpro.com/en/articles/10028154-lead-form), embedded by
`src/components/LeadForm.astro` from `companyInfo.leadFormUrl`. Each submission creates a **Lead** in
Housecall Pro. The form's fields, wording and redirect are edited in Housecall Pro under
**Settings → Leads**; changes there show on the site without a deploy.

- **Fields now:** first name, last name, phone, email, address, service details, best time to contact, plus an
  optional checkbox for marketing texts. If the fields change, update "Information you give us" in the Privacy Policy.
- **Redirect now:** `https://actionrenovations.net/thank-you`. Keep it pointing at the live domain: that redirect is
  also what triggers the `generate_lead` analytics event.

Housecall Pro's embed code comes with a second copy of `script.js`. Leave it out: see the comment in
`LeadForm.astro`.

**Why not Zapier or the API:** until 2026-12-31 the form went through Zapier, whose only Housecall Pro action is
**Create Customer**; it can't create Leads. Creating Leads through Housecall Pro's API needs their MAX plan. The old
endpoint is in the Git history (`src/pages/api/lead.ts`).

### 2. Facebook, Instagram and Google lead ads (not built)

Zapier can pass ad leads on ("Facebook Lead Ads" or "Google Ads" trigger), but only as Housecall Pro
**customers**, not Leads. A simpler option that does create Leads is to point the ads at `/contact/`.

## Service area map

`/service-area` embeds a Leaflet map (`src/components/ServiceAreaMap.astro`) using CARTO's
authenticated raster tile service, styled light (`light_all`) to match the site and keep labels
legible, with a gold pin per town. Towns live in `serviceAreaPins` in `src/data/services.ts` — add a
`{ name, lat, lng }` entry there to add a town. `serviceAreas` (the town lists on the home, service
area, and contact pages and in the footer) is derived from it, so pins and lists can't drift apart.

The region itself is described as **"Morris & Northern Somerset County, NJ"** everywhere
(`companyInfo.serviceRegion` plus a few headings). Page `<title>`s deliberately still end in
"Morris County, NJ" for search.

The CARTO API key is hardcoded in `ServiceAreaMap.astro`. This is intentional, not an oversight:
it's a **client-side tile key** used directly in browser tile requests (like a domain-restricted
Google Maps JS key), not a server secret, so there's no confidentiality benefit to hiding it behind
an env var — it's visible in the network tab either way.

## Financing page (`/financing`)

Covers the HFS Financial partnership: soft-credit-check inquiry, no equity/appraisal required, a
how-it-works walkthrough, and HFS's required legal disclaimer (displayed verbatim — don't edit that
text without checking with HFS/legal first). The site deliberately makes no "up to 120%" claim and
states that Action Renovations is not a lender. Also linked from a banner on the homepage (right
under the hero, above the services grid) and from a financing badge in the footer, to the right of
the payment-method icons.

- **Apply link** → your personalized HFS promo URL (hardcoded in `src/pages/financing.astro` and
  `src/pages/index.astro` as `applyUrl` / the banner's href).
- **HFS logo** → `public/images/financing/hfs-logo.webp`, pulled from HFS's own site
  (`hfsfinancial.net`), legitimate to use for a co-marketing/partner page.
- The HFS flyer download was removed because it advertised "up to 120%"; its old URL redirects here.

## Online booking (Housecall Pro widget)

The Housecall Pro online-booking script is loaded site-wide in `src/layouts/Layout.astro`, and
`src/components/BookOnlineButton.astro` is the reusable trigger — it renders a plain `<button>`
whose `onclick` calls `window.HCPWidget.openModal()`, matching HCP's own recommended snippet
exactly. It's placed in: the header top bar, the homepage hero (secondary link under Get a Free Quote), the `ContactStrip`
component (shown on most pages), each service page (above the quote form), and the contact page.
Booking config (token, org name, and the fallback booking-page URL) lives in `companyInfo` in
`src/data/services.ts`.

**Three gotchas:**

1. **Don't put `class="hcp-button"` on the trigger element.** The HCP script scans the page for
   that exact class name and force-overrides its CSS (to HCP's own blue), clobbering whatever
   styling you gave it. `BookOnlineButton.astro` deliberately omits that class — only your own
   `class` prop is applied.
2. **The booking window can be blank on `localhost` and `*.pages.dev`.** It opens but shows nothing there, probably
   because Housecall Pro limits it to the business's own domain. It works on `actionrenovations.net` (checked
   2026-12-31), so test booking there.

3. **Load the script with `defer`, not `async`** (Housecall Pro's snippet uses `async`). The script adds to `<body>`
   right away, so if it ran early it crashed, Book Online did nothing, and the quote form couldn't redirect to
   `/thank-you/`.

## Search listings (SEO)

- **Titles and descriptions** are the `title` and `description` on each page's `<Layout>`. Keep titles near 60
  characters and descriptions under about 155, with the service and "Morris County, NJ" first.
- **Service pages** take theirs from `searchName` and `metaDescription` in `src/data/services.ts`. `searchName` is the
  phrase people type ("Kitchen Remodeling"). Electrical and plumbing descriptions must keep the licensed-subcontractor
  wording.
- **Business details for Google** (schema.org) are built in `src/layouts/Layout.astro`; service pages add `Service` and
  breadcrumb entries. Don't add ratings there: Google doesn't allow a business to mark up its own reviews.
- **New pages** must be added to `src/pages/sitemap.xml.ts`.
- The site is verified in Google Search Console through a DNS record; leave the `google-site-verification` record alone.

## Analytics (Google Analytics 4)

`src/components/Analytics.astro` loads the tag on the real domains only (actionrenovations.net and
actionrenos.com), so previews and local copies are not counted. The measurement ID is `gaMeasurementId`
in `src/data/services.ts`; the account belongs to the Action Renovations Google Workspace.

| Event | When |
|---|---|
| `generate_lead` | A quote request is sent and Housecall Pro redirects to `/thank-you/` |
| `phone_click` | A phone number link is tapped |
| `book_online_click` | A "Book Online" button is clicked (not whether the booking was finished) |
| `chat_open` | The chat panel is opened, once per page (not whether a chat was started) |

Ad blockers and some home networks (such as eero's ad blocking) stop Analytics loading, so visits from those aren't
counted. Check Realtime from a phone on mobile data.

Never send names, contact details or form text to Google; the Privacy Policy says we don't.

## Chat bubble (Housecall Pro)

The panel's "Hello, How can we help?" and its form are fixed by Housecall Pro; only the bubble color can be changed.
`src/components/ChatExtras.astro` adds two things around it:

- **An invitation beside the bubble** ("Planning a renovation?"), 4 seconds after the chat loads. Clicking it opens the
  chat. Once closed or used, it stays away for the rest of the visit. It isn't shown on the contact, service and
  thank-you pages, where it would cover the quote form or have nothing to add.
- **Terms and Privacy Policy links** in a strip under the open panel.

Both rely on `toggleChat` messages that Housecall Pro doesn't document. If those change, the invitation and the strip
stop appearing, and the bubble itself keeps working.

The same Housecall Pro chat widget the old actionrenovations.net site used is loaded on every page,
from the end of `<body>` in `src/layouts/Layout.astro`: a single `proChat.js` script tag that renders
a fixed bottom-right bubble, opening a "Hello, how can we help?" form (name + phone). Conversations
land in Housecall Pro's messaging inbox. Its `data-color` is the site gold (`#e8ac37`), and
`data-organization` is `companyInfo.hcpOrganizationUuid` (also used by the `/reviews` widget).

The tag is added once the page has finished loading, because the chat downloads about 400 KB. Keep its
`id="housecall-pro-chat-bubble"`:
`proChat.js` looks itself up by that id to read its settings and appends its iframe to `<body>` as
soon as it runs.

## Customer Login (Housecall Pro portal)

The header's "Customer Login" link (`companyInfo.customerPortalUrl` in `src/data/services.ts`)
points at the Housecall Pro customer portal, carried over from the previous actionrenovations.net
site. The `token` query param is a **stable, per-account API key** (Housecall Pro calls it
`customer_portal_api_key`), not a per-session/per-customer token — the previous site
had the same value in its page markup for every visitor. Safe to keep hardcoded as a permanent link.

## Common questions

Each service page shows the questions in `src/data/faqs.ts`, listed by service slug. The permit answers follow New
Jersey's construction code, and the sections used are noted at the top of that file.

## Images

Every photo in `public/images/` (hero, about, and all 10 service categories) is a free-license
stock photo from [Pexels](https://www.pexels.com) (Pexels License — free for commercial use, no
attribution required). These are **not** photos of Action Renovations' actual completed work.

The first version of this site pulled photos from the previous actionrenovations.net site,
but those turned out to be stock images bundled with the Housecall Pro / Duda website template —
licensed to that platform, not to Action Renovations, so reusing them on an independent site
wasn't safe. They were replaced with the Pexels photos here instead.

Sources, each checked on 2026-12-30 as marked "License: Free" on its Pexels page
([licence terms](https://www.pexels.com/license/)). Add a row here whenever a photo changes.

| File in `public/images/` | Pexels photo | Photographer |
|---|---|---|
| `hero-banner.jpg` | [7166645](https://www.pexels.com/photo/7166645/) | Max Vakhtbovych |
| `about-hero.jpg` | [18285887](https://www.pexels.com/photo/18285887/) | edithub pro |
| `services/kitchen.jpg` | [4030055](https://www.pexels.com/photo/4030055/) | Curtis Adams |
| `services/bathroom.jpg` | [7045908](https://www.pexels.com/photo/7045908/) | Max Vakhtbovych |
| `services/tile.jpg` | [22589689](https://www.pexels.com/photo/22589689/) | Jan van der Wolf |
| `services/carpeting.jpg` | [18285958](https://www.pexels.com/photo/18285958/) | edithub pro |
| `services/painting.jpg` | [1669754](https://www.pexels.com/photo/1669754/) | Malte Luk |
| `services/electrical.jpg` | [4800175](https://www.pexels.com/photo/4800175/) | Curtis Adams |
| `services/plumbing.jpg` | [13726337](https://www.pexels.com/photo/13726337/) | Markus Winkler |
| `services/driveways.jpg` | [24524484](https://www.pexels.com/photo/24524484/) | Thomas P |
| `services/decks.jpg` | [10847167](https://www.pexels.com/photo/10847167/) | Đỗ Huy Hoàng (checked 2026-12-31) |
| `services/roofing.jpg` | [29114658](https://www.pexels.com/photo/29114658/) | Jan van der Wolf |

To add or replace a photo, save it as a JPEG about 1600px wide, then run `npm run photos`. That makes the smaller WebP
copies visitors actually download (`x-800.webp`, `x-1600.webp`, and an upright `hero-banner-phone.webp` for the home
banner on phones); `photoSrcset` in `src/data/services.ts` points to them. The JPEG is the fallback for old browsers and
the picture shown when a page is shared. Browsers keep photos for a day, so a replaced photo can take that long to show.

Each stock photo's `<img>` tag carries `data-photo-source="Pexels stock photo"`, which visitors don't see; remove it
when you swap in your own photo. The visible notice that photos are stock images is on `/our-work` and in the Terms of Use.

**Action item:** swap these for real photos of Action Renovations' own completed jobs as they
become available — both the per-service images (`public/images/services/`) and the `/our-work`
gallery (`src/pages/our-work.astro`), which currently shows one stock photo per category rather
than real project case studies.

## NJ HIC registration

Displayed in the footer, set in bold display type (`src/data/services.ts` →
`companyInfo.njHicLicense`, currently `13VH14111800`). Update that one value if the registration number
ever changes.

Call it an HIC **registration** ("NJ HIC Registration #…", "NJ HIC Registered"), never a license.
Electrical and plumbing work is done by licensed NJ subcontractors, and site copy says so rather than
implying Action Renovations holds those licenses (`src/data/services.ts`, homepage description).

## Footer (`src/components/Footer.astro`)

Four columns (company info + license, all 10 services, the full service-area town list, and
company/site links including Customer Reviews and Follow Us), then two full-width rows below:

- **Payment methods** (left) — Visa, Mastercard, Amex, Discover, Apple Pay, Google Pay, as
  full-color inline SVGs on white chips (the one-color white versions were too hard to see on the
  dark footer). Wordmark shapes come from [Simple Icons](https://simpleicons.org) (CC0) recolored in
  each brand's colors; Mastercard's circles and Google's four-color G are drawn directly. Each
  entry's `viewBox` is cropped to the mark's real bounds so wide wordmarks fill the chip. Standard
  "we accept" brand-mark usage, not licensed assets. **Financing by HFS** badge (right) — same
  white pill/logo treatment as the homepage banner and `/financing` hero.
- Copyright + service-region line stacked on the left, Facebook/Instagram/Google icons on the right,
  set in the display font. The row has extra right padding (lg+) / bottom padding (below lg) so the
  icons never sit under the Housecall Pro chat bubble fixed in the bottom-right corner. The icons come from `socialLinks` in `src/data/services.ts`.

If you add a 10th service or another town, both list columns pull straight from `services` /
`serviceAreas` in `src/data/services.ts` — no template changes needed. (There was a bug where the
Services column was hardcoded to `.slice(0, 6)` and silently dropped 3 services; that's fixed, but
worth remembering if columns ever look short again after adding new items.)

## Deploying to Cloudflare Pages

**Current setup:** the Pages project is connected to this GitHub repo — **pushing to `main`
deploys to production automatically**, and pushes to other branches get preview deployments
(`<hash>.action-renovations.pages.dev`). Build settings (Workers & Pages → action-renovations →
Settings → Builds):

- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

> The build command was blank for a while, so every Git build failed with `Output directory "dist"
> not found` and pushes silently didn't deploy (production kept serving the last good build). If
> pushes stop showing up live, check the deployment list for failures first:
> `npx wrangler@4 pages deployment list --project-name=action-renovations`.

The build needs no secrets. The CARTO key is in source (see "Service area map").

**Manual deploy (fallback):** direct upload with Wrangler still works if you need to ship without
pushing. Run `npm run build` first, then:

```bash
npx wrangler@4 pages deploy ./dist --project-name=action-renovations --branch=main
```

### Domains

- **`actionrenovations.net`** is the main domain. `www.` redirects to it, and `site` in `astro.config.mjs` (so every
  page's canonical URL and the sitemap) uses it.
- **`actionrenos.com`** (with or without `www.`) permanently redirects to the same page on `actionrenovations.net`,
  through a Cloudflare redirect rule on that domain (Rules → Redirect Rules), not code in this project.
- The previous site's `/about-us` and `/contact-us` URLs redirect to `/about/` and `/contact/` through
  `public/_redirects`, which Pages applies itself.
