/* Hormuz Beverages - site script. Plain JavaScript, no libraries.
   Flavors come from the cards in index.html (section "Our drinks"): edit them there. */

(function () {
  'use strict';

  // Contact details. Fill in when the owner confirms them; an empty value hides that button.
  const CONTACT = {
    instagram: 'hormuz.bevoman',
    whatsapp: '', // digits only, with country code, e.g. '968XXXXXXXX'
    email: ''
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function luminance(hex) {
    return hexToRgb(hex).map(v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    }).reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
  }
  // Text color with the better contrast on a given background.
  function inkFor(hex) {
    const L = luminance(hex);
    const onWhite = 1.05 / (L + 0.05);
    const onInk = (L + 0.05) / (luminance('#123B37') + 0.05);
    return onWhite >= onInk ? '#ffffff' : '#123B37';
  }
  function restart(el, cls) {
    el.classList.remove(cls);
    void el.getBoundingClientRect();
    el.classList.add(cls);
  }

  let toastTimer;
  function toast(msg) {
    const t = $('[data-toast]');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 2600);
  }

  /* ---------- Flavors (read from the cards) ---------- */
  const cards = $$('.flavor-card');
  const FLAVORS = cards.map(card => ({
    id: card.dataset.flavor,
    name: $('h3', card).textContent.trim(),
    ar: ($('.ar', card) || { textContent: '' }).textContent.trim(),
    desc: ($('.desc', card) || { textContent: '' }).textContent.trim(),
    color: card.dataset.color,
    soft: card.dataset.soft,
    icon: card.dataset.icon,
    short: card.dataset.short || card.dataset.flavor.toUpperCase(),
    ink: inkFor(card.dataset.color)
  }));

  /* ---------- Bottle drawing ---------- */
  const BOTTLE_PATH = 'M46 26 L74 26 L76 64 C77 100 80 118 88 136 C96 152 98 166 98 188 L98 336 Q98 352 82 352 L38 352 Q22 352 22 336 L22 188 C22 166 24 152 32 136 C40 118 43 100 44 64 Z';
  const WAVE_PATH = (() => {
    let d = 'M-30 66 Q-22.5 62 -15 66';
    for (let x = 0; x <= 180; x += 15) d += ' T' + x + ' 66';
    return d + ' V360 H-30 Z';
  })();
  const ICONS = {
    wave: '<circle cx="69" cy="237" r="3.4" fill="#F3941F"/><path d="M45 248 q3.75 -5 7.5 0 t7.5 0 t7.5 0 t7.5 0" fill="none" style="stroke:var(--liquid)" stroke-width="2.8" stroke-linecap="round"/>',
    pomegranate: '<circle cx="60" cy="247" r="7.5" style="fill:var(--liquid)"/><path d="M56.3 240.6 l1.2 -4.2 l2.5 2.7 l2.5 -2.7 l1.2 4.2 z" style="fill:var(--liquid)"/><circle cx="57.5" cy="245" r="1.6" fill="#fff" opacity=".7"/>',
    leaf: '<path d="M49 251 C49 241 59 236 71 235 C71 246 62 252 49 251 Z" fill="#3DAE5B"/><path d="M51 249 Q60 244 68.5 237.5" stroke="#fff" stroke-width="1.2" fill="none"/><circle cx="51" cy="240" r="3.6" style="fill:var(--liquid)"/>',
    lemon: '<ellipse cx="60" cy="246" rx="10" ry="7" fill="#F6CF2F"/><path d="M49.5 246 h-2.5 M70.5 246 h2.5" stroke="#F6CF2F" stroke-width="3" stroke-linecap="round"/><path d="M60 239 q4 -5 9 -4" stroke="#3DAE5B" stroke-width="2" fill="none" stroke-linecap="round"/>',
    berries: '<circle cx="55" cy="246" r="4.7" style="fill:var(--liquid)"/><circle cx="64.6" cy="244" r="4.7" style="fill:var(--liquid)"/><circle cx="59.6" cy="252.4" r="4.7" style="fill:var(--liquid)"/><path d="M60 240 q2 -5 7.5 -6" stroke="#3DAE5B" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    mango: '<path d="M52 251 C48 241 56 234 65 236 C73 238 72 251 61 253 C57 254 54 253 52 251 Z" fill="#FFB238"/><path d="M63 236 q4 -5 9 -4 q-3 5 -9 4 z" fill="#3DAE5B"/>',
    bean: '<g transform="rotate(25 60 245)"><ellipse cx="60" cy="245" rx="6.5" ry="9" style="fill:var(--liquid)"/><path d="M58 237 q5 8 0.5 16" stroke="#fff" stroke-width="1.5" fill="none"/></g>',
    bubbles: '<circle cx="55" cy="248" r="5" fill="none" stroke="#4FB0C6" stroke-width="1.8"/><circle cx="66" cy="243" r="3.6" fill="none" stroke="#4FB0C6" stroke-width="1.8"/><circle cx="60.5" cy="235.5" r="2.4" fill="none" stroke="#4FB0C6" stroke-width="1.6"/>'
  };

  let uid = 0;
  function bottleSVG(f, opts = {}) {
    const id = 'bt' + (++uid);
    const mini = !!opts.mini;
    const bubbles = mini ? '' : [
      [36, 330, 2.2, 2.9, 0], [50, 338, 1.6, 3.4, 0.6], [62, 326, 2.6, 2.6, 1.2], [74, 336, 1.8, 3.1, 0.3],
      [84, 328, 2.1, 3.6, 1.6], [44, 300, 1.5, 2.8, 2.0], [68, 310, 1.9, 3.2, 0.9], [56, 344, 1.4, 2.5, 1.9]
    ].map(b => '<circle class="bub" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" style="--dur:' + b[3] + 's;--delay:' + b[4] + 's"/>').join('');
    const labelText = mini ? '' :
      '<text x="60" y="227" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="13" letter-spacing="1.5" fill="#0F7468">HORMUZ</text>' +
      '<g class="label-icon">' + (ICONS[f.icon] || '') + '</g>' +
      '<text class="label-text" x="60" y="284.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="8.6" letter-spacing=".6"' +
      (f.short.length > 11 ? ' textLength="66" lengthAdjust="spacingAndGlyphs"' : '') + '>' + esc(f.short) + '</text>';
    const sticker = mini ? '<circle cx="60" cy="84" r="11" fill="#fff"/>' :
      '<circle cx="60" cy="84" r="13.5" fill="#fff" stroke="#E7ECEB" stroke-width="1"/>' +
      '<text x="60" y="88" text-anchor="middle" font-family="\'Baloo Bhaijaan 2\', sans-serif" font-weight="700" font-size="10" fill="#0F7468">هرمز</text>';
    return '' +
      '<svg class="bottle-svg" viewBox="0 0 120 360" aria-hidden="true" focusable="false" style="--liquid:' + f.color + ';--label-ink:' + f.ink + '">' +
      '<defs>' +
      '<clipPath id="' + id + 'c"><path d="' + BOTTLE_PATH + '"/></clipPath>' +
      '<linearGradient id="' + id + 'g" x1="0" x2="1" y1="0" y2="0">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".22" stop-color="#fff" stop-opacity=".06"/>' +
      '<stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<g clip-path="url(#' + id + 'c)">' +
      '<rect width="120" height="360" fill="#E9F5F4" opacity=".75"/>' +
      '<g class="liquid"' + (mini ? ' style="animation:none"' : '') + '><g class="wave"><path class="liquid-fill" d="' + WAVE_PATH + '"/></g>' + bubbles + '</g>' +
      '<rect width="120" height="360" fill="url(#' + id + 'g)"/>' +
      '<path d="M30 150 Q27 172 28 196 M28 306 Q28 322 31 336 M49.5 32 L48.5 62" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '</g>' +
      '<path d="' + BOTTLE_PATH + '" fill="none" stroke="rgba(18,59,55,.28)" stroke-width="1.4"/>' +
      '<path d="M22 204 Q60 210 98 204 L98 298 Q60 304 22 298 Z" fill="#fff"/>' +
      '<path class="label-band" d="M22 262 Q60 268 98 262 L98 298 Q60 304 22 298 Z"/>' +
      labelText + sticker +
      '<rect x="43" y="10" width="34" height="18" rx="3" fill="#D5DCE1"/>' +
      '<rect x="43" y="10" width="34" height="5" rx="2.5" fill="#EEF2F4"/>' +
      '<path d="M46 23 v5 M50.5 23 v5 M55 23 v5 M59.5 23 v5 M64 23 v5 M68.5 23 v5 M73 23 v5" stroke="#AAB4BC" stroke-width="1.2"/>' +
      '</svg>';
  }

  /* ---------- Bubbles in the hero ---------- */
  function createBubbles(canvas, host) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, list = [], pops = [], rgb = '31,169,225', running = false, onScreen = true;
    const pointer = { x: -1e4, y: -1e4 };
    const rand = (a, b) => a + Math.random() * (b - a);
    const make = fromBottom => {
      const r = rand(2, 5) + (Math.random() < 0.25 ? rand(4, 12) : 0);
      return { x: rand(0, w), y: fromBottom ? h + r + rand(0, h * 0.3) : rand(0, h), r, vy: rand(0.25, 0.7) + r * 0.025, ph: rand(0, 6.28), amp: rand(0.2, 0.8), a: rand(0.4, 0.85) };
    };
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(70, (w * h) / 16000));
      list = list.filter(b => !b.temp).slice(0, target);
      while (list.length < target) list.push(make(false));
      if (!running) paint();
    }
    function drawBubble(b) {
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + rgb + ',' + (0.13 * b.a) + ')'; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(' + rgb + ',' + (0.6 * b.a) + ')'; ctx.stroke();
      if (b.r > 4) {
        ctx.beginPath(); ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + (0.9 * b.a) + ')'; ctx.fill();
      }
    }
    function paint() {
      ctx.clearRect(0, 0, w, h);
      list.forEach(drawBubble);
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (let i = list.length - 1; i >= 0; i--) {
        const b = list[i];
        b.y -= b.vy;
        b.x += Math.sin(b.y * 0.02 + b.ph) * b.amp * 0.6;
        const dx = b.x - pointer.x, dy = b.y - pointer.y;
        const hit = dx * dx + dy * dy < (b.r + 16) * (b.r + 16);
        if (hit) pops.push({ x: b.x, y: b.y, r: b.r, t: 0 });
        if (hit || b.y < -b.r - 10) {
          if (b.temp) list.splice(i, 1); else Object.assign(b, make(true));
          continue;
        }
        drawBubble(b);
      }
      for (let i = pops.length - 1; i >= 0; i--) {
        const p = pops[i];
        const k = ++p.t / 14;
        if (k >= 1) { pops.splice(i, 1); continue; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + k * 10, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + rgb + ',' + (0.7 * (1 - k)) + ')'; ctx.lineWidth = 2; ctx.stroke();
        for (let s = 0; s < 5; s++) {
          const ang = s * (Math.PI * 2 / 5) + 0.4, d = p.r + 4 + k * 16;
          ctx.beginPath(); ctx.arc(p.x + Math.cos(ang) * d, p.y + Math.sin(ang) * d, 1.8 * (1 - k), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + rgb + ',' + (1 - k) + ')'; ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    function update() {
      const should = onScreen && !document.hidden && !reduceMotion;
      if (should && !running) { running = true; requestAnimationFrame(frame); }
      if (!should) running = false;
    }
    host.addEventListener('pointermove', e => {
      const r = host.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
    });
    host.addEventListener('pointerleave', () => { pointer.x = pointer.y = -1e4; });
    new IntersectionObserver(entries => { onScreen = entries[0].isIntersecting; update(); }).observe(host);
    document.addEventListener('visibilitychange', update);
    window.addEventListener('resize', resize);
    resize();
    update();
    return {
      setColor(hex) { rgb = hexToRgb(hex).join(','); if (!running) paint(); },
      burst(clientX, clientY, n = 26) {
        if (reduceMotion) return;
        const r = host.getBoundingClientRect();
        const x = clientX - r.left, y = clientY - r.top;
        for (let i = 0; i < n; i++) {
          list.push({ x: x + rand(-16, 16), y: y + rand(-6, 10), r: rand(2, 8), vy: rand(1.6, 4.2), ph: rand(0, 6.28), amp: rand(0.6, 1.8), a: 0.95, temp: true });
        }
      }
    };
  }

  /* ---------- Hero: flavor switcher ---------- */
  const hero = $('[data-hero]');
  const stageBottle = $('[data-stage-bottle]');
  const chipsBox = $('[data-chips]');
  let bubbles = null;
  let current = 0;
  let userPicked = false;
  let heroVisible = true;

  function setHeroFlavor(i, fromUser) {
    if (!FLAVORS.length || !hero) return;
    current = (i + FLAVORS.length) % FLAVORS.length;
    const f = FLAVORS[current];
    hero.style.setProperty('--flavor', f.color);
    hero.style.setProperty('--flavor-soft', f.soft);
    const svg = $('svg', stageBottle);
    if (svg) {
      svg.style.setProperty('--liquid', f.color);
      svg.style.setProperty('--label-ink', f.ink);
      const txt = $('.label-text', svg);
      if (txt) {
        txt.textContent = f.short;
        if (f.short.length > 11) { txt.setAttribute('textLength', '66'); txt.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
        else { txt.removeAttribute('textLength'); txt.removeAttribute('lengthAdjust'); }
      }
      const icon = $('.label-icon', svg);
      if (icon) icon.innerHTML = ICONS[f.icon] || '';
      restart(svg, 'is-refill');
    }
    stageBottle.setAttribute('aria-label', 'Shake the ' + f.name + ' bottle');
    const info = $('.stage-info');
    $('[data-stage-name]').textContent = f.name;
    $('[data-stage-desc]').textContent = f.desc;
    restart(info, 'is-changing');
    if (fromUser) restart(stageBottle, 'is-popping');
    $$('.chip', chipsBox).forEach((c, k) => c.setAttribute('aria-pressed', k === current ? 'true' : 'false'));
    if (bubbles) bubbles.setColor(f.color);
  }

  if (hero && stageBottle && FLAVORS.length) {
    stageBottle.innerHTML = bottleSVG(FLAVORS[0]);
    FLAVORS.forEach((f, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.style.setProperty('--c', f.color);
      b.style.setProperty('--ci', f.ink);
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="swatch" aria-hidden="true"></span>' + esc(f.name);
      b.addEventListener('click', () => { userPicked = true; setHeroFlavor(i, true); });
      chipsBox.appendChild(b);
    });
    const canvas = $('[data-bubbles]');
    if (canvas && canvas.getContext) bubbles = createBubbles(canvas, hero);
    setHeroFlavor(0, false);

    stageBottle.addEventListener('click', () => {
      userPicked = true;
      restart(stageBottle, 'is-shaking');
      stageBottle.classList.add('is-fizzing');
      setTimeout(() => stageBottle.classList.remove('is-fizzing', 'is-shaking'), 1400);
      const r = stageBottle.getBoundingClientRect();
      if (bubbles) {
        setTimeout(() => bubbles.burst(r.left + r.width / 2, r.top + r.height * 0.06, 34), 380);
      }
    });

    new IntersectionObserver(e => { heroVisible = e[0].isIntersecting; }).observe(hero);
    if (!reduceMotion) {
      setInterval(() => {
        if (!userPicked && heroVisible && !document.hidden) setHeroFlavor(current + 1, false);
      }, 4200);
    }
  }

  /* ---------- Flavor cards ---------- */
  cards.forEach((card, i) => {
    const f = FLAVORS[i];
    card.style.setProperty('--c', f.color);
    card.style.setProperty('--soft', f.soft);
    card.style.setProperty('--i', i % 4);
    const btn = $('.card-bottle', card);
    btn.innerHTML = bottleSVG(f);
    btn.addEventListener('click', () => {
      restart(card, 'is-fizzing');
      setTimeout(() => card.classList.remove('is-fizzing'), 1300);
    });
    if (finePointer && !reduceMotion) {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', (px * 14).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (-py * 12).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    }
  });

  /* ---------- Marquee: repeat the items so the loop has no gap ---------- */
  const track = $('[data-marquee]');
  if (track && !reduceMotion) {
    Array.from(track.children).forEach(n => {
      const c = n.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
    });
  }

  /* ---------- Header, progress bar, menu ---------- */
  const header = $('[data-header]');
  const progress = $('[data-progress]');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = $('[data-menu-button]');
  const nav = $('[data-nav]');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });

  const navLinks = $$('a[href^="#"]:not(.btn)', nav);
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      // Sections without a menu link (the hero, the photos) clear the highlight.
      navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach(s => sectionObserver.observe(s));

  /* ---------- Reveal on scroll ---------- */
  $$('.why-list .reveal').forEach((el, i) => el.style.setProperty('--i', i));
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      revealObserver.unobserve(en.target);
      // Once shown, drop the stagger delay so hover effects react at once.
      setTimeout(() => en.target.style.setProperty('--i', 0), 1200);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- Photo gallery ---------- */
  const gallery = $('[data-gallery]');
  if (gallery) {
    const step = () => {
      const shot = $('.shot', gallery);
      return shot ? shot.getBoundingClientRect().width + 16 : 300;
    };
    const prev = $('[data-gallery-prev]'), next = $('[data-gallery-next]');
    if (prev) prev.addEventListener('click', () => gallery.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    if (next) next.addEventListener('click', () => gallery.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    let drag = null;
    gallery.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      drag = { x: e.clientX, left: gallery.scrollLeft, moved: false };
      gallery.setPointerCapture(e.pointerId);
    });
    gallery.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) { drag.moved = true; gallery.classList.add('is-dragging'); }
      gallery.scrollLeft = drag.left - dx;
    });
    const endDrag = () => { drag = null; gallery.classList.remove('is-dragging'); };
    gallery.addEventListener('pointerup', endDrag);
    gallery.addEventListener('pointercancel', endDrag);
  }

  /* ---------- Markets ---------- */
  const countryButtons = $$('[data-country]');
  function highlight(id) {
    countryButtons.forEach(b => b.classList.toggle('is-active', b.dataset.country === id));
    $$('.place').forEach(p => p.classList.toggle('is-active', p.dataset.place === id));
    $$('.routes path').forEach(p => p.classList.toggle('is-active', p.dataset.route === id));
  }
  countryButtons.forEach(b => {
    ['pointerenter', 'focus', 'click'].forEach(ev => b.addEventListener(ev, () => highlight(b.dataset.country)));
    b.addEventListener('pointerleave', () => highlight(null));
    b.addEventListener('blur', () => highlight(null));
  });
  $$('.place').forEach(p => {
    p.addEventListener('pointerenter', () => highlight(p.dataset.place));
    p.addEventListener('pointerleave', () => highlight(null));
  });

  /* ---------- Pack builder ---------- */
  const bottlesBox = $('[data-carton-bottles]');
  const packCaption = $('[data-pack-caption]');
  const packFlavorsBox = $('[data-pack-flavors]');
  let packSize = 6, packFlavor = 0;
  function renderPack() {
    if (!bottlesBox || !FLAVORS.length) return;
    const f = FLAVORS[packFlavor];
    const rows = packSize === 6 ? [3, 3] : [4, 4, 4];
    let n = 0;
    bottlesBox.innerHTML = rows.map(count => {
      let row = '<div class="carton-row">';
      for (let k = 0; k < count; k++) row += '<div class="mini" style="--i:' + (n++) + '">' + bottleSVG(f, { mini: true }) + '</div>';
      return row + '</div>';
    }).join('');
    packCaption.textContent = packSize + ' bottles · 275 ml glass · ' + f.name;
    $$('[data-pack]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.pack) === packSize ? 'true' : 'false'));
    $$('.swatch-btn', packFlavorsBox).forEach((b, k) => b.setAttribute('aria-pressed', k === packFlavor ? 'true' : 'false'));
  }
  if (bottlesBox) {
    FLAVORS.forEach((f, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch-btn';
      b.style.setProperty('--c', f.color);
      b.setAttribute('aria-label', f.name);
      b.title = f.name;
      b.addEventListener('click', () => { packFlavor = i; renderPack(); });
      packFlavorsBox.appendChild(b);
    });
    $$('[data-pack]').forEach(b => b.addEventListener('click', () => { packSize = Number(b.dataset.pack); renderPack(); }));
    renderPack();
  }

  /* ---------- Enquiry builder ---------- */
  const form = $('[data-enquiry]');
  if (form) {
    const flavorBox = $('[data-enquiry-flavors]');
    const preview = $('[data-enquiry-preview]');
    const actions = $('[data-enquiry-actions]');
    const picked = new Set();
    FLAVORS.forEach(f => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.style.setProperty('--c', f.color);
      b.style.setProperty('--ci', f.ink);
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="swatch" aria-hidden="true"></span>' + esc(f.name);
      b.addEventListener('click', () => {
        if (picked.has(f.name)) picked.delete(f.name); else picked.add(f.name);
        b.setAttribute('aria-pressed', picked.has(f.name) ? 'true' : 'false');
        update();
      });
      flavorBox.appendChild(b);
    });

    let waLink = null, mailLink = null;
    if (CONTACT.whatsapp) {
      waLink = document.createElement('a');
      waLink.className = 'btn btn-teal';
      waLink.target = '_blank'; waLink.rel = 'noopener';
      waLink.textContent = 'Send on WhatsApp';
      actions.insertBefore(waLink, actions.firstChild);
    }
    if (CONTACT.email) {
      mailLink = document.createElement('a');
      mailLink.className = 'btn btn-ghost';
      mailLink.textContent = 'Send by email';
      actions.appendChild(mailLink);
    }

    const message = () => {
      const v = name => (form.elements[name] && form.elements[name].value || '').trim();
      const pack = (form.querySelector('input[name="pack"]:checked') || {}).value || '';
      const lines = ['Hello Hormuz Beverages,', '', 'I would like to buy your drinks wholesale.'];
      if (v('company')) lines.push('Company: ' + v('company'));
      if (v('country')) lines.push('Country: ' + v('country'));
      if (picked.size) lines.push('Flavors: ' + Array.from(picked).join(', '));
      if (pack) lines.push('Pack: ' + pack);
      if (v('cartons')) lines.push('About ' + v('cartons') + ' cartons per order');
      lines.push('', 'Please send me your prices and terms. Thank you!');
      return lines.join('\n');
    };
    function update() {
      const msg = message();
      preview.textContent = msg;
      if (waLink) waLink.href = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(msg);
      if (mailLink) mailLink.href = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Wholesale enquiry') + '&body=' + encodeURIComponent(msg);
    }
    async function copy(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        ta.remove();
        return ok;
      }
    }
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', e => e.preventDefault());
    $('[data-copy]', form).addEventListener('click', async () => {
      toast((await copy(message())) ? 'Message copied' : 'Select the message and copy it');
    });
    const insta = $('[data-send-instagram]', form);
    if (insta) {
      insta.href = 'https://ig.me/m/' + CONTACT.instagram;
      insta.addEventListener('click', () => {
        copy(message()).then(ok => toast(ok ? 'Copied: paste it in the Instagram chat' : 'Select the message and copy it'));
      });
    }
    update();
  }

  /* ---------- Footer year ---------- */
  const year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
