# Design system

The look of the Action Renovations website: black, white and gold, bold headings, large photos, and one clear next
step on every page. Colors and fonts are defined in [`tailwind.config.mjs`](../tailwind.config.mjs).

## Colors

| Name | Hex | Used for |
| --- | --- | --- |
| `ink` | `#141414` | Text, top bar, footer, dark sections and buttons |
| `ink-light` | `#1f1f1f` | Hover on dark buttons |
| `gold-50` | `#fdf8ec` | Soft background sections |
| `gold-300` | `#eec25c` | Gold text on dark, hover on gold buttons |
| `gold-400` | `#e8ac37` | **Brand gold.** Main buttons, map pins, chat bubble |
| `gold-500` | `#d99a1f` | Icons on white |
| `gold-700` | `#935816` | Gold text on white: small headings, links, menu highlight |
| `gold-800` | `#794718` | Hover on gold text |
| white | `#ffffff` | Page background, cards |

The full gold scale runs from 50 to 900. Softer text uses ink at 60–70% (`text-ink/60`, `text-ink/70`), or white at 60% or
more on dark. Anything fainter is too hard to read.

### Readable combinations

Small text should reach a contrast of 4.5 or more; large bold text needs 3.

| Text on background | Contrast | Use for |
| --- | --- | --- |
| Ink on `gold-400` | 9.1 | Anything |
| White on ink | 18.4 | Anything |
| `gold-300` on ink | 11.0 | Anything |
| `gold-700` on white | 5.8 | Anything |
| `gold-600` on white | 3.7 | Large bold text only |
| `gold-400` on white | 2.0 | Never for text |

## Type

| Font | Weights | Used for |
| --- | --- | --- |
| **Poppins** (`font-display`) | 600, 700, 800 | Headings |
| **Inter** (`font-sans`) | 400, 500, 600, 700 | Everything else |

| Style | Classes |
| --- | --- |
| Home page title | `font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold` |
| Page title | `font-display text-4xl sm:text-5xl font-extrabold` |
| Section heading | `font-display text-3xl sm:text-4xl font-bold` |
| Card heading | `font-display text-xl font-bold` |
| Small heading above a title | `text-sm font-semibold uppercase tracking-widest text-gold-700` (`text-gold-300` on dark) |
| Body | `text-ink/70 leading-relaxed` |

## Building blocks

| Piece | Look | Where |
| --- | --- | --- |
| Main button | Gold, ink text, `rounded-md`, bold capitals | "Get a Free Quote" |
| Dark button | Ink, white text, `rounded-md`, bold capitals | 404 and thank-you pages |
| Text link | Bold, underlined with `underline-offset-4` | Beside a main button |
| Card | White, `rounded-xl`, `shadow-md`, larger shadow on hover | `ServiceCard.astro` |
| Form card | White, `rounded-2xl`, `shadow-xl` | `LeadForm.astro` |
| Photo header | Full-width photo under a dark overlay, white title | Most pages |
| Contact strip | `gold-50` band with four ways to get in touch | `ContactStrip.astro` |

One main button per section. "Get a Free Quote" is the main action; "Book Online" and calling are the alternatives.

## Layout

- Content is at most `max-w-7xl` (1280px) wide, with side padding `px-4 sm:px-6 lg:px-8`.
- Sections usually have `py-20` and alternate between white, `gold-50` and ink.
- The full menu appears from 1280px (`xl`). Below that it is a menu button, because the links don't fit.
- Keep the bottom-right corner clear for the chat bubble and the message beside it.

## Wording

- Name the area as **Morris & Northern Somerset County, NJ**.
- Say **NJ HIC Registration** or **Registered**, never "licensed".
- Say electrical and plumbing work is done by **licensed NJ subcontractors**.
- Action Renovations is **not a lender**. Don't change the financing disclaimer without checking with HFS.
- Don't present stock photos as completed projects.

## Outside our control

The quote form, booking window, chat and reviews are drawn by Housecall Pro. Their blue buttons and fonts can't be
restyled from this site.
