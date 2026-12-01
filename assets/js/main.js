// Mobile menu
const btn = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
if (btn) btn.addEventListener('click', () => links.classList.toggle('open'));

// Bubbles in hero
document.querySelectorAll('.bubbles').forEach(box => {
  for (let i = 0; i < 18; i++) {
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
    const v = it.querySelector('video'), im = it.querySelector('img');
    stage.innerHTML = v
      ? `<video src="${v.dataset.src || v.src}" controls autoplay playsinline></video>`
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
  const ring = document.createElement('span');
  ring.className = 'splash-ring'; ring.style.left = x + 'px'; ring.style.top = y + 'px';
  document.body.appendChild(ring); setTimeout(() => ring.remove(), 750);
  for (let i = 0; i < 10; i++) {
    const d = document.createElement('span');
    const s = 4 + Math.random() * 7;
    d.className = 'splash-drop';
    Object.assign(d.style, { width: s + 'px', height: s + 'px', left: x - s / 2 + 'px', top: y - s / 2 + 'px' });
    document.body.appendChild(d);
    const ang = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.3;
    const dist = 30 + Math.random() * 60;
    d.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist}px) scale(.9)`, opacity: 1, offset: .55 },
      { transform: `translate(${Math.cos(ang) * dist * 1.2}px,${Math.sin(ang) * dist + 50}px) scale(.3)`, opacity: 0 }
    ], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => d.remove();
  }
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
document.querySelectorAll('a[href$=".html"], a[href$=".html#order"]').forEach(a => a.addEventListener('click', e => {
  if (!wave || reduce || e.metaKey || e.ctrlKey || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.pathname === location.pathname && url.hash) return;
  e.preventDefault();
  wave.classList.remove('open'); wave.classList.add('closing');
  setTimeout(() => { location.href = a.href; }, 780);
}));

// Gentle parallax on the intro background
const introBg = document.querySelector('.intro .bg');
if (introBg && !reduce) window.addEventListener('scroll', () => {
  introBg.style.translate = `0 ${window.scrollY * 0.25}px`;
}, { passive: true });
