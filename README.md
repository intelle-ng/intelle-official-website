# intelle-official-website

The marketing website for **Intelle Title & Escrow**: title verification, escrow, settlement, property data and rentals in Nigeria. Built with Next.js (App Router), React, TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
cp .env.example .env.local   # then set CONTACT_WEBHOOK_URL
npm run dev                  # http://localhost:3000
```

| Script          | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the development server     |
| `npm run build` | Production build                 |
| `npm start`     | Serve the production build       |
| `npm run lint`  | ESLint                           |
| `npm test`      | Unit tests (Vitest)              |

## Pages

| Route        | Content                                                                   |
| ------------ | ------------------------------------------------------------------------- |
| `/`          | Hero, service lines, how escrow works, audiences, database, roadmap       |
| `/about`     | About Intelle, vision, core goals, regulatory positioning, full roadmap   |
| `/services`  | Escrow, title and settlement services, escrow process, fee types          |
| `/rentals`   | Landlord, tenant and shared rental services                               |
| `/platform`  | Technology platform and the centralized property database                 |
| `/partners`  | Attorneys, banks, developers, surveyors & engineers                       |
| `/book-consultation` | Consultation booking request: topic, video/phone/in-person, date and time |
| `/contact`   | General enquiry form                                                      |

## Editing content

All copy lives in [`src/content/`](src/content), separate from layout, so wording can change without touching components:

- `company.ts`: name, tagline, navigation, about text, vision, core goals, regulatory, roadmap
- `services.ts`: service lines, escrow process steps, audiences, fee types
- `rentals.ts`, `platform.ts`, `partners.ts`

Brand colours and fonts are defined once in [`src/app/globals.css`](src/app/globals.css) (`@theme`). Images are in [`src/assets/images/`](src/assets/images).

## Forms

Both forms validate input with Zod on the server, reject bots via a hidden honeypot field, and forward valid submissions as JSON to a webhook. Shared validation lives in [`src/lib/`](src/lib) (tested with `npm test`).

### Contact form (`/contact`)

The form posts to a server action ([`src/app/contact/actions.ts`](src/app/contact/actions.ts)) that validates input with Zod, rejects bots via a hidden honeypot field, and forwards valid enquiries as JSON to `CONTACT_WEBHOOK_URL`:

```json
{ "name": "…", "email": "…", "phone": "…", "topic": "escrow", "message": "…" }
```

Any webhook works (Zapier, Make, Formspree, a Slack workflow, or your own API). **If `CONTACT_WEBHOOK_URL` is not set, visitors see a "couldn't send" message**, so set it before going live.

### Consultation booking (`/book-consultation`)

A booking *request*: there is no live calendar, so the team confirms the time by email. Requests go to `CONSULTATION_WEBHOOK_URL`, or to `CONTACT_WEBHOOK_URL` if that is not set, tagged with `"type": "consultation"`:

```json
{ "type": "consultation", "name": "…", "email": "…", "phone": "…", "topic": "offPlan", "format": "video", "date": "2026-12-15", "timeWindow": "morning", "location": "…", "notes": "…" }
```

Dates must be between today (Lagos time) and 90 days ahead; time windows are West Africa Time.

### Bot protection (Cloudflare Turnstile)

Both forms include a [Turnstile](https://developers.cloudflare.com/turnstile/) check alongside the hidden honeypot. The server verifies the token with Cloudflare (and that it was issued for that same form) before anything is sent. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`; see `.env.example` for Cloudflare's test keys. In production, a missing secret key makes the forms refuse submissions rather than skip the check.

## Before launch

- [ ] Replace the placeholder **phone number** (`contactDetails.phone`) and **social profile URLs** (`socialLinks`) in [`src/content/company.ts`](src/content/company.ts); both are marked `TODO(before launch)`. Delete any social platform Intelle doesn't use.
- [ ] Set `CONTACT_WEBHOOK_URL` (and optionally `CONSULTATION_WEBHOOK_URL`) so the forms deliver.
- [ ] Create a Turnstile widget in Cloudflare for the live domain and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
- [ ] Confirm `contactDetails.email` (`hello@intelle.ng`) is a working mailbox.
