# Oak & Themis LLP website

Next.js (App Router) and Tailwind CSS. All firm text comes from the firm profile and lives in `lib/content.ts`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production, run `npm run build` and then `npm start`.

## Enquiry form

The contact form posts to `/api/enquiry`, which emails the enquiry to the firm. Set these environment variables on the server (never commit them):

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | Mail server host |
| `SMTP_PORT` | Port, default `587` (`465` uses TLS) |
| `SMTP_USER`, `SMTP_PASS` | Mail account login |
| `SMTP_FROM` | Optional sender address, defaults to `SMTP_USER` |
| `ENQUIRY_TO` | Optional recipient, defaults to info@oakandthemis.com |

Without them, the form opens the visitor's email app with the enquiry filled in.

## Structure

- `app/`: pages (`/`, `/firm`, `/practice`, `/people`, `/contact`) and the enquiry route
- `components/`: header with search and mobile menu, disclaimer, footer, practice filter, enquiry form, shared UI
- `lib/content.ts`: all firm content
- `app/globals.css`: colour palette, fonts and base styles
- `research/`: notes on the reference law firm sites
