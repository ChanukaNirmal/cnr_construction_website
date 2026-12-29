/* Static site generator for CNR Construction.
   Zero dependencies. Node 18+. Output: dist/ (or build/). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  COMPANY, NAV, HOME, ABOUT, SERVICES, SUPPLY_OVERVIEW, WORKS, CONTACT, FOOTER_SERVICES,
} from './data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const SOURCE_IMAGES = path.join(ROOT, 'image');
const TARGET_NAME = process.argv[2];

if (!['dist', 'build'].includes(TARGET_NAME)) {
  console.error('Usage: node site/build.mjs [dist|build]');
  process.exit(1);
}
const OUT = path.join(ROOT, TARGET_NAME);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 6 6l1.27-1.23a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  arrowRight: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
  credit: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v5M12 16h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
};

const icon = (name, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const usedImages = new Set(['/image/construction-hero.webp']);
const img = (src, alt, extra = '') => {
  usedImages.add(src);
  return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"${extra ? ` ${extra}` : ''}>`;
};

const breadcrumb = (trail) => `<nav class="breadcrumb" aria-label="Breadcrumb">${trail.map((item, i) => {
  const sep = i ? '<span class="sep" aria-hidden="true">/</span>' : '';
  return i < trail.length - 1
    ? `${sep}<a href="${item.href}">${esc(item.label)}</a>`
    : `${sep}<span aria-current="page">${esc(item.label)}</span>`;
}).join('')}</nav>`;

const pageHero = ({ trail, title, lead, compact = false }) => `
<section class="page-hero${compact ? ' page-hero--compact' : ''}">
  <div class="container">
    <div class="page-hero__inner">
      ${breadcrumb(trail)}
      <h1>${esc(title)}</h1>
      ${lead ? `<p>${esc(lead)}</p>` : ''}
    </div>
  </div>
</section>`;

const ctaBand = () => `
<section class="cta-band" data-reveal>
  <div class="container cta-band__inner">
    <div>
      <span class="eyebrow eyebrow--light">Let's Build Together</span>
      <h2>${esc(HOME.ctaTitle)}</h2>
      <p>${esc(HOME.ctaText)}</p>
    </div>
    <div class="cta-band__actions">
      <a class="btn btn--primary" href="/contact/">Contact Us Now ${icon('arrow')}</a>
      <a class="btn btn--ghost-light" href="/services/">Explore Services</a>
    </div>
  </div>
</section>`;

const footer = () => `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        <a class="footer-brand" href="/" aria-label="CNR Construction home">
          ${img('/image/logo.jpg', '', 'width="54" height="54"')}
          <span><span class="footer-brand__name">CNR</span><br><span class="footer-brand__sub">CONSTRUCTION</span></span>
        </a>
        <p>${esc(HOME.lead)}. Trusted partner for residential and commercial projects across Sri Lanka.</p>
      </div>
      <div class="footer-col">
        <h3>Explore</h3>
        <ul>${NAV.map((item) => `<li><a href="${item.href}">${esc(item.label)}</a></li>`).join('')}</ul>
      </div>
      <div class="footer-col footer-contact">
        <h3>Contact</h3>
        <div class="footer-contact__line">${icon('phone')}<div>
          ${COMPANY.phones[0]}<br>${COMPANY.phones[1]}
        </div></div>
        <div class="footer-contact__line">${icon('mail')}<div>
          <a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a>
        </div></div>
        <div class="footer-contact__line">${icon('pin')}<div>
          <strong>Head office</strong> | ${esc(COMPANY.headOffice)}<br>
          <strong>Branch</strong> | ${esc(COMPANY.branch)}
        </div></div>
      </div>
      <div class="footer-col">
        <h3>Services</h3>
        <ul>${FOOTER_SERVICES.map((s) => `<li><a href="${s.href}">${esc(s.label)}</a></li>`).join('')}</ul>
        <h3 style="margin-top:26px">Follow Us</h3>
        <div class="footer-social">
          <a href="${esc(COMPANY.facebook)}" target="_blank" rel="noopener noreferrer" aria-label="CNR Construction on Facebook">${icon('facebook')}</a>
          <span role="img" aria-label="Instagram profile link unavailable" title="Instagram profile link unavailable">${icon('instagram')}</span>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span data-year>2026</span> ${esc(COMPANY.name)}. All rights reserved.</span>
      <span>Kegalle, Sri Lanka · Built on quality &amp; trust</span>
    </div>
  </div>
</footer>`;

const header = (slug) => `
<a class="skip-link" href="#main">Skip to content</a>
<div class="utility-bar">
  <div class="container utility-bar__inner">
    <div class="utility-bar__left"><span class="utility-bar__dot" aria-hidden="true"></span> 20+ Years of Experience · Kegalle, Sri Lanka</div>
    <div class="utility-bar__right">
      <span>${icon('phone')}<a href="tel:+94353121166">${esc(COMPANY.phones[0])}</a></span>
      <span>${icon('mail')}<a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a></span>
    </div>
  </div>
</div>
<header class="site-header">
  <div class="container site-header__inner">
    <a class="brand" href="/" aria-label="CNR Construction home">
      ${img('/image/logo.jpg', '', 'class="brand__mark" width="48" height="48"')}
      <span class="brand__text"><span class="brand__name">CNR</span><span class="brand__sub">CONSTRUCTION</span></span>
    </a>
    <button class="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open navigation menu">${icon('menu')}</button>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      ${NAV.map((item) => {
        const active = item.slug === slug ? ' aria-current="page"' : '';
        if (item.slug === 'contact') {
          return `<a class="site-nav__cta" href="${item.href}"${active}>${esc(item.label)} <span aria-hidden="true">↗</span></a>`;
        }
        return `<a class="site-nav__link" href="${item.href}"${active}>${esc(item.label)}</a>`;
      }).join('')}
    </nav>
  </div>
</header>`;

const featureCard = (card, i) => `
<a class="card card--link" href="${card.href}" data-reveal>
  <div class="card__media">${img(card.image, card.alt)}<span class="card__index">0${i + 1}</span></div>
  <div class="card__body">
    <h3 class="card__title">${esc(card.title)}</h3>
    <p class="card__text">${esc(card.text)}</p>
    <div class="card__footer"><span class="link-arrow">Explore ${icon('arrow')}</span></div>
  </div>
</a>`;

const home = () => `
<main id="main">
  <section class="hero" aria-label="CNR Construction">
    <div class="hero__media" aria-hidden="true"></div>
    <div class="container hero__inner">
      <div class="hero__titlemark"><span aria-hidden="true"></span>${esc(HOME.titleMark)}</div>
      <h1>${HOME.headline}</h1>
      <p class="hero__lead">${esc(HOME.lead)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="/services/">View Our Services <span class="arrow" aria-hidden="true">↗</span></a>
        <a class="btn btn--ghost-light" href="/supply-items/">View Supply Items</a>
        <a class="btn btn--text" href="/works/">View Our Work <span class="arrow" aria-hidden="true">↗</span></a>
      </div>
    </div>
    <div class="hero__stats">
      <div class="container hero__stats-inner">
        <div class="hero__stat"><strong>20+</strong><span>Years of Experience</span></div>
        <div class="hero__stat"><strong>09</strong><span>Construction Service Sectors</span></div>
        <div class="hero__stat"><strong>${SERVICES.reduce((n, s) => n + s.items.length, 0)}</strong><span>Quality Supply Items</span></div>
      </div>
    </div>
  </section>

  <section class="excellence" data-reveal>
    <div class="container excellence__inner">
      <div class="excellence__rule" aria-hidden="true"></div>
      <h2>${esc(HOME.excellenceTitle)}</h2>
      <p>${esc(HOME.excellenceText)}</p>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container">
      <div class="split" data-reveal>
        <div class="split__media">
          ${img('/image/expert.jpg', 'Construction Worker')}
          <div class="split__badge"><strong>20+</strong><span>Years building with integrity</span></div>
        </div>
        <div class="split__content">
          <span class="eyebrow">What We Do</span>
          <h2>${esc(HOME.expertiseTitle)}</h2>
          <p class="split__subtitle">${esc(HOME.expertiseSubtitle)}</p>
          ${HOME.expertiseParagraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>
      </div>
      <div class="grid grid--3 grid--mt">
        ${HOME.featured.map(featureCard).join('')}
      </div>
      <div class="section-actions" data-reveal>
        <a class="btn btn--dark" href="/services/">View More ${icon('arrowRight')}</a>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="section-head section-head--center" data-reveal>
        <span class="eyebrow">Our Commitment</span>
        <h2 class="section-title">${esc(HOME.benefitsTitle)}</h2>
        <p class="section-lead">${esc(HOME.benefitsText)}</p>
      </div>
      <div class="grid grid--3">
        ${HOME.benefits.map((b) => `
        <article class="benefit" data-reveal>
          <div class="benefit__icon">${icon(b.icon)}</div>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.text)}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>

  ${ctaBand()}
</main>`;

const about = () => `
<main id="main">
  ${pageHero({
    trail: [{ label: 'Home', href: '/' }, { label: 'About' }],
    title: ABOUT.title,
    lead: ABOUT.lead,
  })}
  <section class="section section--white">
    <div class="container">
      <div class="split" data-reveal>
        <div class="split__media">${img('/image/about.jpg', 'CNR Construction team at work')}</div>
        <div class="split__content">
          <span class="eyebrow">Who We Are</span>
          <h2>Built on Trust, Delivered with Craft</h2>
          ${ABOUT.paragraphs.slice(0, 2).map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>
      </div>
      <div class="about-paragraphs" data-reveal>
        ${ABOUT.paragraphs.slice(2).map((p) => `<p>${esc(p)}</p>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container">
      <div class="section-head section-head--center" data-reveal>
        <span class="eyebrow">How We Work</span>
        <h2 class="section-title">${esc(ABOUT.processTitle)}</h2>
        <p class="section-lead">${esc(ABOUT.processText)}</p>
      </div>
      <div class="process">
        ${ABOUT.process.map((step, i) => `
        <article class="process__step" data-reveal>
          <div class="process__figure">${img(step.image, step.alt)}<span class="process__num">0${i + 1}</span></div>
          <h3>${esc(step.title)}</h3>
        </article>`).join('')}
      </div>
    </div>
  </section>

  ${ctaBand()}
</main>`;

const services = () => `
<main id="main">
  ${pageHero({
    trail: [{ label: 'Home', href: '/' }, { label: 'Services' }],
    title: 'Our Services',
    lead: 'We provide comprehensive construction services with expertise in various sectors, delivering quality projects that stand the test of time.',
  })}
  <section class="section section--white">
    <div class="container">
      <div class="grid grid--3">
        ${SERVICES.map((s, i) => featureCard({
          image: s.image, alt: s.title, title: s.title, text: s.description,
          href: `/${s.slug}/`,
        }, i)).join('')}
      </div>
      <div class="section-actions" data-reveal>
        <a class="btn btn--outline" href="/supply-items/">Browse Supply Items ${icon('arrowRight')}</a>
      </div>
    </div>
  </section>
  ${ctaBand()}
</main>`;

const supplyItems = () => `
<main id="main">
  ${pageHero({
    trail: [{ label: 'Home', href: '/' }, { label: 'Supply Items' }],
    title: SUPPLY_OVERVIEW.title,
    lead: SUPPLY_OVERVIEW.lead,
  })}
  <section class="section section--white">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Explore by Category</span>
        <h2 class="section-title">Supply Items by Service</h2>
        <p class="section-lead">Choose a construction sector to view the materials and products we supply.</p>
      </div>
      <div class="grid grid--3">
        ${SERVICES.map((s, i) => `
        <a class="card card--link" href="/${s.slug}/" data-reveal>
          <div class="card__media">${img(s.image, s.title)}<span class="card__index">0${i + 1}</span></div>
          <div class="card__body">
            <h3 class="card__title">${esc(s.title)}</h3>
            <p class="card__text">${esc(s.description)}</p>
            <div class="card__footer"><span class="link-arrow">Supply Items ${icon('arrow')}</span></div>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Materials That Last</span>
        <h2 class="section-title">Core Construction Materials</h2>
        <p class="section-lead">${esc(SUPPLY_OVERVIEW.materialsText)}</p>
      </div>
      <div class="grid grid--3">
        ${SUPPLY_OVERVIEW.highlights.map((item) => `
        <article class="card" data-reveal>
          <div class="card__media">${img(item.image, item.title)}</div>
          <div class="card__body">
            <h3 class="card__title">${esc(item.title)}</h3>
            <p class="card__text">${esc(item.text)}</p>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>
  ${ctaBand()}
</main>`;

const category = (service, index) => {
  const prev = SERVICES[(index - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(index + 1) % SERVICES.length];
  return `
<main id="main">
  ${pageHero({
    trail: [{ label: 'Home', href: '/' }, { label: 'Supply Items', href: '/supply-items/' }, { label: service.title }],
    title: service.supplyTitle,
    lead: service.supplyIntro,
  })}
  <section class="section section--white">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">${esc(service.title)} · ${String(service.items.length).padStart(2, '0')} Items</span>
        <h2 class="section-title">Products &amp; Materials</h2>
      </div>
      <div class="grid grid--3">
        ${service.items.map((item) => `
        <article class="card" data-reveal>
          <div class="card__media">${img(item.image, item.title)}</div>
          <div class="card__body">
            <h3 class="card__title">${esc(item.title)}</h3>
            <p class="card__text">${esc(item.text)}</p>
          </div>
        </article>`).join('')}
      </div>
      <div class="section-actions" data-reveal>
        <a class="btn btn--primary" href="/contact/?subject=${encodeURIComponent(`Inquiry: ${service.supplyTitle}`)}">
          Request a Quote ${icon('arrow')}
        </a>
      </div>
      <nav class="category-nav" aria-label="Browse supply categories" style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:56px;padding-top:28px;border-top:1px solid var(--line)">
        <a class="link-arrow" href="/${prev.slug}/">← ${esc(prev.title)}</a>
        <a class="link-arrow" href="/supply-items/">All Supply Items</a>
        <a class="link-arrow" href="/${next.slug}/">${esc(next.title)} →</a>
      </nav>
    </div>
  </section>
  ${ctaBand()}
</main>`;
};

const works = () => `
<main id="main">
  ${pageHero({
    trail: [{ label: 'Home', href: '/' }, { label: 'Our Works' }],
    title: WORKS.title,
    lead: WORKS.lead,
  })}
  <section class="section section--white">
    <div class="container">
      <div class="works-grid">
        ${WORKS.gallery.map((work, i) => `
        <button class="work-tile" type="button" data-work-index="${i}" aria-label="View ${esc(work.alt)}" data-reveal>
          ${img(work.image, work.alt)}
          <span class="work-tile__caption">${esc(work.alt)}<span class="work-tile__zoom">${icon('zoom')}</span></span>
        </button>`).join('')}
      </div>
    </div>
  </section>
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Project image viewer" aria-hidden="true">
    <button class="lightbox__close" type="button" aria-label="Close image viewer">${icon('close')}</button>
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous image">${icon('chevronLeft')}</button>
    <figure class="lightbox__figure" style="margin:0">
      <img src="" alt="">
      <figcaption class="lightbox__caption"><span class="lightbox__label"></span><span class="lightbox__counter"></span></figcaption>
    </figure>
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next image">${icon('chevronRight')}</button>
  </div>
  ${ctaBand()}
</main>`;

const contactForm = () => `
<form id="contactForm" method="post" action="https://formsubmit.co/${esc(COMPANY.email)}" novalidate aria-describedby="form-delivery">
  <input type="hidden" name="_subject" value="New CNR Construction website inquiry">
  <input type="hidden" name="_template" value="table">
  <input type="hidden" name="_next" value="">
  <div class="alert alert--success" id="contact-success" role="status" hidden>
    ${icon('check')}<span>Your message has been submitted successfully! We will get back to you soon.</span>
  </div>
  <div class="form-grid">
    <div class="form-field">
      <label for="contact-name">Name <span class="req" aria-hidden="true">*</span></label>
      <input id="contact-name" name="name" type="text" autocomplete="name" maxlength="${CONTACT.limits.name}" placeholder="Your full name" required>
      <span class="form-field__error" aria-live="polite"></span>
    </div>
    <div class="form-field">
      <label for="contact-email">Email <span class="req" aria-hidden="true">*</span></label>
      <input id="contact-email" name="email" type="email" autocomplete="email" maxlength="${CONTACT.limits.email}" placeholder="you@example.com" required>
      <span class="form-field__error" aria-live="polite"></span>
    </div>
    <div class="form-field">
      <label for="contact-phone">Phone</label>
      <input id="contact-phone" name="phone" type="tel" autocomplete="tel" maxlength="${CONTACT.limits.phone}" placeholder="07X XXX XXXX">
      <span class="form-field__error" aria-live="polite"></span>
    </div>
    <div class="form-field">
      <label for="contact-address">Address</label>
      <input id="contact-address" name="address" type="text" autocomplete="street-address" maxlength="${CONTACT.limits.address}" placeholder="City, address">
      <span class="form-field__error" aria-live="polite"></span>
    </div>
    <div class="form-field form-field--full">
      <label for="contact-subject">Subject</label>
      <input id="contact-subject" name="subject" type="text" maxlength="${CONTACT.limits.subject}" placeholder="How can we help?">
      <span class="form-field__error" aria-live="polite"></span>
    </div>
    <div class="form-field form-field--full">
      <label for="contact-message">Message <span class="req" aria-hidden="true">*</span></label>
      <textarea id="contact-message" name="message" maxlength="${CONTACT.limits.message}" placeholder="Tell us about your project or inquiry…" required></textarea>
      <span class="form-field__error" aria-live="polite"></span>
    </div>
  </div>
  <button type="submit" class="btn btn--primary btn--full" style="margin-top:24px"><span class="btn-label">Send Message</span> ${icon('arrow')}</button>
  <p class="form-note" id="form-delivery">${icon('info')}<span>Your inquiry is delivered directly to our team by email. On first submission you may be asked to complete a one-time verification by email.</span></p>
  <p class="form-fallback">Having trouble submitting? <a href="mailto:${esc(COMPANY.email)}">Email us directly</a>.</p>
</form>`;

const contact = () => `
<main id="main">
  ${pageHero({
    trail: [{ label: 'Home', href: '/' }, { label: 'Contact' }],
    title: CONTACT.title,
    lead: CONTACT.lead,
  })}
  <section class="section section--tint">
    <div class="container contact-layout">
      <div class="contact-info" data-reveal>
        <div class="info-card">
          <div class="info-card__head"><span class="info-card__icon">${icon('phone')}</span><h3>Call Us</h3></div>
          <ul>
            <li>${esc(COMPANY.phones[0])}</li>
            <li>${esc(COMPANY.phones[1])}</li>
          </ul>
        </div>
        <div class="info-card">
          <div class="info-card__head"><span class="info-card__icon">${icon('mail')}</span><h3>Email Us</h3></div>
          <p><a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a></p>
        </div>
        <div class="info-card">
          <div class="info-card__head"><span class="info-card__icon">${icon('pin')}</span><h3>Visit Us</h3></div>
          <p><strong>Head office</strong> | ${esc(COMPANY.headOffice)}</p>
          <p style="margin-top:10px"><strong>Branch</strong> | ${esc(COMPANY.branch)}</p>
        </div>
        <div class="info-card">
          <div class="info-card__head"><span class="info-card__icon">${icon('facebook')}</span><h3>Follow Us</h3></div>
          <div class="social-row">
            <a class="social-btn" href="${esc(COMPANY.facebook)}" target="_blank" rel="noopener noreferrer">${icon('facebook')} Facebook</a>
            <span class="social-btn social-btn--disabled" title="Instagram profile link unavailable">${icon('instagram')} Instagram</span>
          </div>
        </div>
      </div>
      <div class="form-card" data-reveal>
        <div class="form-card__head">
          <span class="eyebrow">Send an Inquiry</span>
          <h2>Start the Conversation</h2>
          <p>Fill in the details below and our team will get in touch with you.</p>
        </div>
        ${contactForm()}
      </div>
    </div>
  </section>
</main>`;

const notFound = () => `
<main id="main">
  <div class="not-found container">
    <div>
      <div class="not-found__code">404</div>
      <h1>We couldn't find that page</h1>
      <p>The page you're looking for may have moved. Let's get you back on track.</p>
      <a class="btn btn--primary" href="/">Back to Home ${icon('arrowRight')}</a>
    </div>
  </div>
</main>`;

const JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: COMPANY.name,
  email: COMPANY.email,
  telephone: COMPANY.phones,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No.02, Kandy Road, Karadupana',
    addressLocality: 'Kegalle',
    addressCountry: 'LK',
  },
  sameAs: [COMPANY.facebook],
  description: HOME.lead,
}, null, 2);

const layout = ({ slug, title, description, body }) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#101d1a">
  <link rel="icon" href="/image/logo.jpg" type="image/jpeg">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(COMPANY.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="/image/construction-hero.webp">
  <link rel="preload" as="image" href="/image/construction-hero.webp">
  <link rel="stylesheet" href="/assets/styles.css">
  <script>document.documentElement.classList.add('js')</script>
  <script type="application/ld+json">${JSON_LD}</script>
</head>
<body${slug === 'home' ? ' class="homepage"' : ''}>
${header(slug)}
${body}
${footer()}
<script src="/assets/main.js" defer></script>
</body>
</html>
`;

const pages = [
  { slug: 'home', dir: '', title: 'CNR Construction | Building Your Dreams Into Reality', description: `${HOME.lead}. Services include buildings, roads, bridges, water supply, electrical works, landscaping, sports facilities, solar and roofing.`, body: home() },
  { slug: 'about', dir: 'about', title: 'About Us | CNR Construction', description: ABOUT.paragraphs[0], body: about() },
  { slug: 'services', dir: 'services', title: 'Our Services | CNR Construction', description: 'We provide comprehensive construction services with expertise in various sectors, delivering quality projects that stand the test of time.', body: services() },
  { slug: 'supply-items', dir: 'supply-items', title: 'Supply Items | CNR Construction', description: SUPPLY_OVERVIEW.lead, body: supplyItems() },
  { slug: 'works', dir: 'works', title: 'Our Works | CNR Construction', description: WORKS.lead, body: works() },
  { slug: 'contact', dir: 'contact', title: 'Contact Us | CNR Construction', description: CONTACT.lead, body: contact() },
  ...SERVICES.map((s, i) => ({
    slug: s.slug,
    dir: s.slug,
    title: `${s.supplyTitle} | CNR Construction`,
    description: s.supplyIntro,
    body: category(s, i),
  })),
];

/* Build */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.copyFileSync(path.join(SITE, 'assets', 'styles.css'), path.join(OUT, 'assets', 'styles.css'));
fs.copyFileSync(path.join(SITE, 'assets', 'main.js'), path.join(OUT, 'assets', 'main.js'));

for (const page of pages) {
  const html = layout(page);
  const folder = path.join(OUT, page.dir);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'index.html'), html, 'utf8');
}
fs.writeFileSync(path.join(OUT, '404.html'), layout({
  slug: '404', title: 'Page Not Found | CNR Construction',
  description: 'The requested page could not be found on the CNR Construction website.',
  body: notFound(),
}), 'utf8');

/* Copy only referenced images, fail loudly on missing or Git LFS pointer assets */
for (const url of usedImages) {
  const name = url.replace(/^\/image\//, '');
  const from = path.join(SOURCE_IMAGES, name);
  if (!fs.existsSync(from)) throw new Error(`Missing image asset: ${from}`);
  const head = Buffer.alloc(43);
  const fd = fs.openSync(from, 'r');
  fs.readSync(fd, head, 0, 43, 0);
  fs.closeSync(fd);
  if (head.toString('utf8', 0, 43).startsWith('version https://git-lfs.github.com/spec/v1')) {
    throw new Error(
      `Git LFS pointer detected for image/${name}. ` +
      'Remove .gitattributes LFS rules and commit the real image binaries to Git, then redeploy.'
    );
  }
  const dest = path.join(OUT, 'image', name);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(from, dest);
}

console.log(`Built ${pages.length} pages + 404.html into ${OUT} (${usedImages.size} images)`);
