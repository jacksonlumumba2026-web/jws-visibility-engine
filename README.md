# Jackson Web Solutions — Visibility Engine v2

A responsive, static website starter for Jackson Web Solutions. It includes a premium navy-and-gold visual system, mobile navigation, service and about pages, a WhatsApp enquiry flow, basic technical SEO, business structured data, `robots.txt`, and an `llms.txt` information file.

## Important capability note

This system improves the clarity and technical accessibility of business information. It does **not** guarantee Google rankings, indexing, rich results, or recommendations by ChatGPT or other AI systems. Those platforms make their own decisions.

## Business configuration

Edit `site.config.js` before publishing. Verify the business name, email, telephone and WhatsApp number. `siteUrl` may remain empty until the production Vercel URL is known. Do not add a physical address unless it is accurate and the business wants it published.

## Build

Requirements: Node.js 18 or newer. No third-party npm packages are required.

```bash
npm run build
```

The build creates the `dist/` folder. If Vercel provides `VERCEL_URL` or `VERCEL_PROJECT_PRODUCTION_URL`, the build creates an absolute `sitemap.xml` and updates `robots.txt`. For a custom build environment, set `SITE_URL` to the canonical production origin, for example `https://www.example.co.ke`.

## Vercel settings

- Framework preset: Other
- Build command: `npm run build`
- Output directory: `dist`
- Install command: leave default / no dependencies are required
- Production branch: `main`

The included `vercel.json` also declares the build and output settings.

## Pages

- `/` — home
- `/services` — service descriptions
- `/about` — business approach
- `/contact` — enquiry form that prepares a WhatsApp message

## Before launch checklist

1. Verify the phone and WhatsApp number in `site.config.js`.
2. Verify the email address and service area.
3. Set the actual production URL in Vercel's `SITE_URL` environment variable after the first deployment, then redeploy to generate the sitemap with the canonical domain.
4. Check every page on a phone and desktop.
5. Connect the verified website to Google Search Console and submit `/sitemap.xml` once it exists.
6. If the business has a Google Business Profile, verify its details and link to the website. Do not create a duplicate profile.
7. Add only genuine portfolio examples, testimonials, prices, opening hours and location details.

## Privacy and forms

The enquiry form does not store or transmit form data to a JWS server. It builds a WhatsApp URL and opens it so the visitor can review and send the message. There is no admin dashboard, CRM, payment system or analytics backend in this static version.
