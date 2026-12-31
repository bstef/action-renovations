# How it works

How the website, Housecall Pro and Google fit together. The tools themselves are listed in
[Tech stack](tech-stack.md).

## The whole system

```mermaid
flowchart LR
  visitor([Visitor]) --> site[Website<br/>Cloudflare Pages]
  site -->|quote form| lead[Lead]
  site -->|Book Online| booking[Booking]
  site -->|chat bubble| inbox[Message inbox]
  subgraph hcp [Housecall Pro]
    lead
    booking
    inbox
  end
  hcp --> team([Action Renovations team])
  site -.->|visits and clicks, no personal details| ga[Google Analytics]
```

The website stores nothing about customers. Everything they enter goes straight to Housecall Pro.

## A quote request

```mermaid
sequenceDiagram
  actor V as Visitor
  participant S as Website
  participant H as Housecall Pro
  participant G as Google Analytics
  V->>S: Opens Contact or a service page
  S->>H: Loads the Lead Form in a frame
  V->>H: Fills in the form and submits
  H->>H: Checks for spam and creates a Lead
  H-->>S: Sends the thank-you address
  S->>G: Counts "generate_lead"
  S-->>V: Shows the thank-you page
```

- The form tells the page how tall it is, so it never needs its own scrollbar (`src/components/LeadForm.astro`).
- The redirect address is set in Housecall Pro under Settings → Leads. If it is cleared, leads still arrive, but
  visitors see Housecall Pro's own message and Analytics stops counting requests.

## Booking, chat and calls

| Visitor does | What happens | Counted in Analytics as |
| --- | --- | --- |
| Clicks **Book Online** | Housecall Pro's booking window opens over the page | `book_online_click` (the click, not a finished booking) |
| Opens the **chat bubble** | The conversation lands in Housecall Pro's inbox | `chat_open` (opening the panel, not starting a chat) |
| Taps the **phone number** | Their phone starts the call | `phone_click` |
| Clicks **Customer Login** | Housecall Pro's customer portal opens in a new tab | Not counted |

Analytics runs only on the real domains, never on previews or local copies.

## Publishing a change

```mermaid
flowchart LR
  edit[Edit the code] --> branch{Which branch?}
  branch -->|main| build[Cloudflare runs<br/>npm run build]
  branch -->|any other| preview[Preview link<br/>to check first]
  build --> live[Live on both domains]
```

There is no separate approval step: a push to `main` goes live by itself. If a build fails, the last good version
stays up. See "Deploying to Cloudflare Pages" in the [README](../README.md).

## Where the content comes from

Most business details live in one file, [`src/data/services.ts`](../src/data/services.ts), and every page reads from it.

| To change | Edit | Updates |
| --- | --- | --- |
| Phone, email, registration number | `companyInfo` | Header, footer, buttons, legal pages, search data |
| A service | `services` | Its page, the menus, the services grid, the footer, the sitemap |
| A town | `serviceAreaPins` | The map and every town list |
| Social links | `socialLinks` | Follow Us page, footer, search data |
| Quote form fields and wording | Housecall Pro, Settings → Leads | The form, without publishing |
| Privacy Policy or Terms | `src/pages/privacy-policy.astro`, `src/pages/terms-of-use.astro` | Also change the date in `src/components/LegalPage.astro` |
| Search page list | `src/pages/sitemap.xml.ts` | Add new pages here by hand |
