import { siteConfig } from "../site.config.js";
import "./styles.css";

const nav = `
<header class="site-header"><div class="container nav-wrap">
<a class="brand" href="/"><span class="brand-mark">J</span><span>JACKSON WEB <b>SOLUTIONS</b></span></a>
<button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
<nav class="main-nav"><a href="/">Home</a><a href="/services.html">Services</a><a href="/about.html">About</a><a href="/contact.html">Contact</a></nav>
</div></header>`;
const footer = `
<footer class="site-footer"><div class="container footer-grid"><div><a class="brand brand-light" href="/"><span class="brand-mark">J</span><span>JACKSON WEB <b>SOLUTIONS</b></span></a><p>Professional websites, Google visibility and AI discovery readiness for Kenyan small businesses.</p></div><div><strong>Explore</strong><a href="/services.html">Services</a><a href="/about.html">About</a><a href="/contact.html">Contact</a></div><div><strong>Service area</strong><span>${siteConfig.serviceArea}</span><span>Website development</span><span>Digital visibility</span></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} ${siteConfig.businessName}</span><span>Be found. Be trusted. Get chosen.</span></div></footer>`;

document.querySelector("#site-header")?.insertAdjacentHTML("afterbegin", nav);
document.querySelector("#site-footer")?.insertAdjacentHTML("afterbegin", footer);

const menuButton = document.querySelector(".menu-toggle");
menuButton?.addEventListener("click", () => {
  const navEl = document.querySelector(".main-nav");
  const open = navEl.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  if (siteConfig.whatsappNumber && /^254\d{9}$/.test(siteConfig.whatsappNumber)) {
    link.href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello Jackson Web Solutions, I would like to discuss a website and online visibility for my business.")}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "/contact.html";
    link.removeAttribute("target");
  }
});

const emailLine = document.querySelector("#email-line");
if (emailLine && siteConfig.email) emailLine.innerHTML = `Email: <a href="mailto:${siteConfig.email}">${siteConfig.email}</a>`;
const phoneLine = document.querySelector("#phone-line");
if (phoneLine && siteConfig.phoneDisplay) phoneLine.textContent = `Phone: ${siteConfig.phoneDisplay}`;

const canonical = document.querySelector('link[rel="canonical"]');
if (canonical && siteConfig.siteUrl && !siteConfig.siteUrl.includes("YOUR-DOMAIN")) {
  const path = location.pathname === "/" ? "/" : location.pathname;
  canonical.href = `${siteConfig.siteUrl.replace(/\/+$/, "")}${path}`;
}

const schema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": siteConfig.businessName,
  "url": siteConfig.siteUrl,
  "description": "Professional websites, Google visibility and AI discovery readiness for small businesses in Kenya.",
  "areaServed": { "@type": "Country", "name": "Kenya" },
  "knowsAbout": siteConfig.services
};
if (!siteConfig.siteUrl.includes("YOUR-DOMAIN")) {
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}
