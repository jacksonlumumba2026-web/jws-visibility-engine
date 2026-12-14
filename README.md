# JWS Visibility Engine v1.0

A reusable, static multi-page website starter for Jackson Web Solutions.

## Included
- Home, Services, About and Contact pages
- Responsive navigation and mobile layout
- Editable business configuration (`site.config.js`)
- SEO titles, descriptions, canonical URL placeholders
- Organization JSON-LD structured data
- Generated XML sitemap
- robots.txt with OAI-SearchBot access
- WhatsApp CTA activation after a verified number is configured

## Before launch
1. Edit `site.config.js` with verified business details.
2. Replace `YOUR-DOMAIN.co.ke` in the canonical URLs in the HTML files and `public/robots.txt`, or update the files after choosing the final domain.
3. Add a verified email, phone and WhatsApp number if the business wants them public.
4. Do not publish placeholders.
5. Check that the client owns the domain and has approved the public details.

## Build
Requires Node.js 18+.

```bash
npm install
npm run build
npm run preview
```

The production output is in `dist/`.

## Hosting pipeline
For a Vite static deployment:
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Important
This starter improves technical readiness; it does not guarantee Google rankings, indexing speed, or inclusion/recommendations in AI answers. Validate structured data, mobile usability, links, forms and indexing after deployment.
