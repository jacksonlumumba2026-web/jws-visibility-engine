import fs from "node:fs";
import { siteConfig } from "../site.config.js";

const base = siteConfig.siteUrl.replace(/\/+$/, "");
if (!base || base.includes("YOUR-DOMAIN")) {
  console.warn("WARNING: Set siteUrl in site.config.js before production launch. Sitemap will use a placeholder domain.");
}
const pages = ["", "services.html", "about.html", "contact.html"];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
pages.map((page) => `  <url><loc>${base}/${page}</loc></url>`).join("\n") +
`\n</urlset>\n`;
fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/sitemap.xml", xml);
console.log("Generated public/sitemap.xml");