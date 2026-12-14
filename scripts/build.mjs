import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../site.config.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const item of ['index.html', 'about.html', 'services.html', 'contact.html', 'assets', 'robots.txt', 'llms.txt', 'favicon.svg', 'site.config.js']) {
  await cp(path.join(root, item), path.join(out, item), { recursive: true });
}
const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '');
if (origin) {
  const urls = ['', '/about', '/services', '/contact'];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${origin.replace(/\/$/, '')}${u || '/'}</loc><changefreq>monthly</changefreq></url>`).join('\n')}\n</urlset>\n`;
  await writeFile(path.join(out, 'sitemap.xml'), xml);
  const robots = `User-agent: *\nAllow: /\nSitemap: ${origin.replace(/\/$/, '')}/sitemap.xml\n`;
  await writeFile(path.join(out, 'robots.txt'), robots);
} else {
  console.warn('SITE_URL is not set. Sitemap will be generated after Vercel provides its deployment URL.');
}
console.log(`Built ${siteConfig.businessName} into dist/`);
