/* CNR Construction — progressive enhancement (no dependencies) */
(() => {
  'use strict';

  /* Header elevation on scroll */
  const header = document.querySelector('.site-header');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile navigation */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) setOpen(false); });
  }

  /* Scroll reveal */
  const revealables = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealables.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.06 });
    revealables.forEach((el) => observer.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-visible'));
  }

  /* Works gallery lightbox */
  const tiles = Array.from(document.querySelectorAll('.work-tile'));
  const lightbox = document.getElementById('lightbox');
  if (tiles.length && lightbox) {
    const img = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox__label');
    const counter = lightbox.querySelector('.lightbox__counter');
    let index = 0;
    let lastFocused = null;

    const render = () => {
      const tile = tiles[index];
      const source = tile.querySelector('img');
      img.src = source.src;
      img.alt = source.alt;
      caption.textContent = source.alt;
      counter.textContent = `${index + 1} / ${tiles.length}`;
    };
    const open = (i) => {
      lastFocused = document.activeElement;
      index = i;
      render();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightbox.querySelector('.lightbox__close').focus();
    };
    const close = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lastFocused?.focus();
    };
    const step = (delta) => { index = (index + delta + tiles.length) % tiles.length; render(); };

    tiles.forEach((tile, i) => tile.addEventListener('click', () => open(i)));
    lightbox.querySelector('.lightbox__close').addEventListener('click', close);
    lightbox.querySelector('.lightbox__nav--prev').addEventListener('click', () => step(-1));
    lightbox.querySelector('.lightbox__nav--next').addEventListener('click', () => step(1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* Contact form: validation + FormSubmit delivery */
  const form = document.getElementById('contactForm');
  if (form) {
    const limits = {
      name: 100, email: 150, phone: 20, address: 255, subject: 150, message: 10000,
    };
    const nextField = form.querySelector('input[name="_next"]');
    if (nextField && /^https?:$/.test(location.protocol) && !/localhost|127\.0\.0\.1/.test(location.host)) {
      nextField.value = `${location.origin}/contact/?sent=1`;
    }

    /* Pre-fill subject from ?subject= (used by category "Request a Quote" links) */
    const params = new URLSearchParams(location.search);
    const presetSubject = params.get('subject');
    const subjectInput = form.elements.namedItem('subject');
    if (presetSubject && subjectInput && !subjectInput.value) {
      subjectInput.value = presetSubject.slice(0, limits.subject);
    }

    const setError = (field, message) => {
      const wrapper = field.closest('.form-field');
      const errorEl = wrapper?.querySelector('.form-field__error');
      if (errorEl) errorEl.textContent = message || '';
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    Object.entries(limits).forEach(([name, max]) => {
      const field = form.elements.namedItem(name);
      if (!field) return;
      field.addEventListener('input', () => {
        if (field.value.length > max) field.value = field.value.slice(0, max);
        if (field.getAttribute('aria-invalid') === 'true') setError(field, '');
      });
    });

    form.addEventListener('submit', (e) => {
      let firstInvalid = null;
      Object.entries(limits).forEach(([name, max]) => {
        const field = form.elements.namedItem(name);
        if (!field) return;
        const value = field.value.trim();
        let error = '';
        if (value.length > max) error = `Please keep this under ${max} characters.`;
        else if (name === 'name' && !value) error = 'Please enter your name.';
        else if (name === 'email' && (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
          error = 'Please enter a valid email address.';
        } else if (name === 'message' && !value) error = 'Please enter your message.';
        setError(field, error);
        if (error && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        e.preventDefault();
        firstInvalid.focus();
        return;
      }
      const button = form.querySelector('button[type="submit"]');
      button?.classList.add('is-loading');
      const label = button?.querySelector('.btn-label');
      if (label) label.textContent = 'Sending…';
    });
  }

  /* Confirmation notice after FormSubmit redirects back */
  if (new URLSearchParams(location.search).get('sent') === '1') {
    const alert = document.getElementById('contact-success');
    if (alert) {
      alert.hidden = false;
      alert.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* Current year in footer */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
