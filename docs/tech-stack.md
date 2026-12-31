# Tech stack

What the Action Renovations website is built with, and which outside services it relies on. For how the pieces
connect, see [How it works](how-it-works.md).

Versions are the ones installed on 2026-12-31; `package-lock.json` is always the authority.

## Built with

| Tool | Version | What it does here | Where |
| --- | --- | --- | --- |
| [Astro](https://astro.build) | 7.5 | Turns the page files into finished HTML | `src/pages/`, `astro.config.mjs` |
| [Tailwind CSS](https://tailwindcss.com) | 3.4 | Styling, including the brand colors and fonts | `tailwind.config.mjs`, `postcss.config.mjs` |
| [TypeScript](https://www.typescriptlang.org) | 6.0 | Checks the code for mistakes with `npm run check` | `tsconfig.json` |
| [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | 4 | Local preview of the built site, and manual deploys (run with `npx`, not installed) | `wrangler.toml` |

`overrides` in `package.json` holds two packages at patched versions (`domutils`, `css-what`). Remove them once
`npm audit` is clean without them.

There is no database, CMS or JavaScript framework. Interactive parts are small scripts inside the component that
needs them.

## Hosting

| Service | What it does |
| --- | --- |
| [GitHub](https://github.com/bstef/action-renovations) | Holds the code. A push to `main` publishes the site. |
| [Cloudflare Pages](https://pages.cloudflare.com) | Builds the site and serves it on both domains |
| Cloudflare DNS | Points `actionrenovations.net` at the site and redirects `actionrenos.com` to it |

## Connected services

| Service | What visitors see | Where in the code |
| --- | --- | --- |
| Housecall Pro Lead Form | Quote form on Contact and every service page | `src/components/LeadForm.astro` |
| Housecall Pro online booking | "Book Online" window | `src/layouts/Layout.astro`, `src/components/BookOnlineButton.astro` |
| Housecall Pro chat | Chat bubble on every page | `src/layouts/Layout.astro`, `src/components/ChatExtras.astro` |
| Housecall Pro reviews | Reviews page | `src/pages/reviews.astro` |
| Housecall Pro customer portal | "Customer Login" link | `companyInfo.customerPortalUrl` |
| Google Analytics 4 | Nothing | `src/components/Analytics.astro` |
| Cloudflare Web Analytics | Nothing | Managed in Cloudflare; no code here |
| Google Fonts | Inter and Poppins, downloaded when the site is built and served from our own domain | `astro.config.mjs` |
| Google reCAPTCHA | Badge on the quote form (part of Housecall Pro's form) | Not in this repo |
| Leaflet 1.9.4 and CARTO | Service area map | `src/components/ServiceAreaMap.astro` |
| Facebook and Instagram embeds | Follow Us page | `src/pages/social.astro` |
| HFS Financial | Link on the Financing page | `src/pages/financing.astro` |

Adding, removing or changing one of these can affect the
[Privacy Policy](../src/pages/privacy-policy.astro). Check it at the same time.

## Keys and IDs

The Housecall Pro tokens, Analytics ID and CARTO key in the code are public by design: browsers need them, so any
visitor can already see them in the page. Passwords, private API keys and webhook addresses must never be committed,
because this repository is public.
