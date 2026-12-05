// Mobile menu
const btn = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
if (btn) btn.addEventListener('click', () => links.classList.toggle('open'));

// Bubbles in hero
const isSmall = window.matchMedia('(max-width: 900px), (hover: none)').matches;
document.querySelectorAll('.bubbles').forEach(box => {
  if (isSmall) return;
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('span');
    const size = 6 + Math.random() * 22;
    s.style.width = s.style.height = size + 'px';
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDuration = 8 + Math.random() * 12 + 's';
    s.style.animationDelay = -Math.random() * 18 + 's';
    box.appendChild(s);
  }
});

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Count-up stats
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count, suffix = el.dataset.suffix || '';
  const o = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; o.disconnect();
    const t0 = performance.now();
    const tick = t => { const p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  o.observe(el);
});

// Gallery filter + lightbox
const filters = document.querySelectorAll('.filters button');
filters.forEach(b => b.addEventListener('click', () => {
  filters.forEach(x => x.classList.remove('active')); b.classList.add('active');
  const f = b.dataset.filter;
  document.querySelectorAll('.g-item').forEach(it =>
    it.classList.toggle('hide', f !== 'all' && it.dataset.cat !== f));
}));
const lb = document.querySelector('.lightbox');
if (lb) {
  const stage = lb.querySelector('.lb-stage');
  document.querySelectorAll('.g-item').forEach(it => it.addEventListener('click', () => {
    const im = it.querySelector('img'), vsrc = im && im.dataset.video;
    stage.innerHTML = vsrc
      ? `<video src="${vsrc}" controls autoplay playsinline></video>`
      : `<img src="${im.src}" alt="${im.alt}">`;
    lb.classList.add('open');
  }));
  const close = () => { lb.classList.remove('open'); stage.innerHTML = ''; };
  lb.querySelector('button').addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// WhatsApp order form
const form = document.querySelector('#orderForm');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const msg = `Hello Silver Oxy! I want to place an order.\n\n` +
    `Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nSize: ${d.get('size')}\n` +
    `Quantity: ${d.get('qty')}\nDelivery area: ${d.get('area')}` +
    (d.get('note') ? `\nNote: ${d.get('note')}` : '');
  window.open(`https://wa.me/918793990786?text=${encodeURIComponent(msg)}`, '_blank');
});

document.querySelectorAll('.year').forEach(y => y.textContent = new Date().getFullYear());

// ===== v2 =====
// Header turns solid after scrolling
const nav = document.querySelector('.nav');
const onScroll = () => nav && nav.classList.toggle('solid', window.scrollY > 40);
onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

// Close mobile menu after choosing a link
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => links && links.classList.remove('open')));

// Water splash on every tap / click
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function splash(x, y) {
  if (reduce) return;
  // Clean water ripple: three soft rings spreading out
  [0, 140].forEach((delay, k) => {
    const r = document.createElement('span');
    r.className = 'ripple';
    r.style.left = x + 'px'; r.style.top = y + 'px';
    document.body.appendChild(r);
    r.animate([
      { transform: 'translate(-50%,-50%) scale(0)', opacity: .75 - k * .15 },
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }
    ], { duration: 700, delay, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'both' }).onfinish = () => r.remove();
  });
}
document.addEventListener('pointerdown', e => splash(e.clientX, e.clientY));

// Page transition (water wipe between pages)
const wave = document.querySelector('.page-wave');
const openWave = () => { if (!wave) return;
  wave.classList.remove('open'); wave.classList.add('closing');
  requestAnimationFrame(() => requestAnimationFrame(() => { wave.classList.remove('closing'); wave.classList.add('open'); }));
};
openWave();
// Back / forward: play the same opening animation again
window.addEventListener('pageshow', e => { if (e.persisted) openWave(); });
window.addEventListener('popstate', openWave);
document.querySelectorAll('a[href*=".html"]').forEach(a => a.addEventListener('click', e => {
  if (!wave || reduce || e.metaKey || e.ctrlKey || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.pathname === location.pathname && url.hash) return;
  e.preventDefault();
  wave.classList.remove('open'); wave.classList.add('closing');
  setTimeout(() => { location.href = a.href; }, 420);
}));


// Videos play only while on screen (saves battery and keeps scrolling smooth)
const vids = document.querySelectorAll('video.lazyvid');
if (vids.length) {
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) { v.src = v.dataset.src; }
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    } else if (!v.paused) v.pause();
  }), { threshold: 0.25 });
  vids.forEach(v => vio.observe(v));
}
// Stop animations when the tab is hidden
document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('paused', document.hidden);
  if (document.hidden) vids.forEach(v => v.pause());
});
