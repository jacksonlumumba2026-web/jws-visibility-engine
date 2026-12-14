import { siteConfig } from '../site.config.js';

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
document.querySelectorAll('[data-business-name]').forEach((el) => { el.textContent = siteConfig.businessName; });
document.querySelectorAll('[data-email]').forEach((el) => { el.textContent = siteConfig.email; el.href = `mailto:${siteConfig.email}`; });
document.querySelectorAll('[data-phone]').forEach((el) => { el.textContent = siteConfig.phoneDisplay; el.href = `tel:${siteConfig.phoneE164}`; });
document.querySelectorAll('[data-whatsapp]').forEach((el) => { el.href = `https://wa.me/${siteConfig.whatsappNumber}`; });

const schema = document.getElementById('business-schema');
if (schema) {
  try {
    const data = JSON.parse(schema.textContent);
    data.name = siteConfig.businessName;
    data.description = siteConfig.description;
    data.email = siteConfig.email;
    data.telephone = siteConfig.phoneE164;
    data.areaServed = { '@type': 'Country', name: siteConfig.serviceArea };
    if (siteConfig.siteUrl) data.url = siteConfig.siteUrl;
    else delete data.url;
    schema.textContent = JSON.stringify(data);
  } catch (error) { console.error('Business structured data could not be prepared.', error); }
}

const form = document.querySelector('#enquiry-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const name = String(values.get('name') || '').trim();
    const phone = String(values.get('phone') || '').trim();
    const service = String(values.get('service') || '').trim();
    const message = String(values.get('message') || '').trim();
    if (!name || !phone || !service || !message) return;
    const body = `Hello Jackson Web Solutions,\n\nMy name is ${name}.\nPhone: ${phone}\nService: ${service}\n\nProject details:\n${message}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(body)}`;
    const notice = document.querySelector('#form-notice');
    if (notice) { notice.textContent = 'Your enquiry is ready. WhatsApp will open so you can review and send it.'; notice.classList.add('show'); }
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
