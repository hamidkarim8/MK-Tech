# MK-Tech

Corporate IT services website built with Next.js 15, React 19, and Tailwind CSS 4.

## Services

- Software Development
- Web Application Development
- Mobile Application Development
- System Integration
- Digital Platform Development
- IT Consultancy Services

## Development

Run the local development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Contact Form Setup

The contact form submits through `app/api/contact/route.ts` using SMTP and
Google reCAPTCHA v3.

Create a local `.env.local` file from `.env.example` and set:

- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`
- `RECAPTCHA_SECRET_KEY`
- `RECAPTCHA_MIN_SCORE`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

Create your reCAPTCHA v3 keys in Google reCAPTCHA admin and register your local
and production domains there.

For personal testing, `CONTACT_TO_EMAIL` can be your own email address. With Gmail or Google Workspace, use an app password instead of your normal account password.

## Project Notes

- The main landing page is implemented in `app/(default)/page.tsx`.
- Shared corporate content is centralised in `content/site.ts`.
- The homepage includes anchored navigation, responsive sections, and a validated contact form.
