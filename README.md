# intelle-official-website

The marketing website for **Intelle Title & Escrow**: title verification, escrow, settlement, property data and rentals in Nigeria. Built with Next.js (App Router), React, TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
cp .env.example .env.local   # then set RESEND_API_KEY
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

Both forms validate input with Zod on the server, reject bots via a hidden honeypot field and Cloudflare Turnstile, then **email the submission to hello@intelle.ng and support@intelle.ng** through [Resend](https://resend.com). The email is plain text, and its reply-to is the visitor's address, so the team can answer with a normal "Reply". Shared logic lives in [`src/lib/`](src/lib) (tested with `npm test`); the recipient list is `formRecipients` in [`src/content/company.ts`](src/content/company.ts).

### Setting up Resend

1. Create a Resend account and add the domain **intelle.ng**, then add the DNS records Resend shows you (SPF and DKIM) at your DNS host and wait for it to verify.
2. Create an API key with sending access and set it as `RESEND_API_KEY` on the server.
3. Optionally set `FORM_EMAIL_FROM` (default `Intelle Website <no-reply@intelle.ng>`); its domain must be the one you verified.

**If neither Resend nor a webhook is configured, visitors see a "couldn't send" message**, so set this up before going live.

### Webhook fallback

Without `RESEND_API_KEY`, submissions are posted as JSON to a webhook instead (Zapier, Make, Formspree, your own API…). Contact enquiries go to `CONTACT_WEBHOOK_URL`:

```json
{ "name": "…", "email": "…", "phone": "…", "topic": "escrow", "message": "…" }
```

Consultation bookings go to `CONSULTATION_WEBHOOK_URL`, or to `CONTACT_WEBHOOK_URL` if that is not set, tagged with `"type": "consultation"`:

```json
{ "type": "consultation", "name": "…", "email": "…", "phone": "…", "topic": "offPlan", "format": "video", "date": "2026-12-15", "timeWindow": "morning", "location": "…", "notes": "…" }
```

### Consultation booking (`/book-consultation`)

A booking *request*: there is no live calendar, so the team confirms the time by email. Dates must be between today (Lagos time) and 90 days ahead; time windows are West Africa Time.

### Bot protection (Cloudflare Turnstile)

Both forms include a [Turnstile](https://developers.cloudflare.com/turnstile/) check alongside the hidden honeypot. The server verifies the token with Cloudflare (and that it was issued for that same form) before anything is sent. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`; see `.env.example` for Cloudflare's test keys. In production, a missing secret key makes the forms refuse submissions rather than skip the check.

## Before launch

- [ ] Replace the placeholder **phone number** (`contactDetails.phone`) and **social profile URLs** (`socialLinks`) in [`src/content/company.ts`](src/content/company.ts); both are marked `TODO(before launch)`. Delete any social platform Intelle doesn't use.
- [ ] Verify **intelle.ng** in Resend and set `RESEND_API_KEY` so form submissions reach hello@intelle.ng and support@intelle.ng. Send a test enquiry and booking after deploying.
- [ ] Create a Turnstile widget in Cloudflare for the live domain and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
- [ ] Confirm **hello@intelle.ng** and **support@intelle.ng** are working mailboxes.
